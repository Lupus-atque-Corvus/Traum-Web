// Traum Web: Cloudflare Worker mit Konten, Sitzungen und verschlüsselter Datenspeicherung (D1).
// Die Webseite selbst (public/) liefert Cloudflare direkt aus, dieser Worker bedient nur /api/*.

const enc = new TextEncoder();
const dec = new TextDecoder();
const DAY = 86400000;
const SESSION_MS = 30 * DAY;
const DATA_KEYS = new Set(["train", "nutri"]);
const USERNAME_RE = /^[A-Za-z0-9_.-]{3,32}$/;
const HEX64 = /^[0-9a-f]{64}$/;
const MAX_JSON = 1000000;
const COOKIE = "__Host-sid";

const httpErr = (status, message) => Object.assign(new Error(message), { status });
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
function toB64(u8) { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
function fromB64(s) { const bin = atob(s), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return u8; }
function safeEq(a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
const sha256hex = async s => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));

// ---------- Schlüssel (aus dem Secret DATA_KEY abgeleitet) ----------
let keyCache = null;
async function keys(env) {
  if (keyCache) return keyCache;
  const secret = env.DATA_KEY || "";
  if (secret.length < 32) throw httpErr(503, "Server nicht eingerichtet: Das Secret DATA_KEY fehlt oder ist kürzer als 32 Zeichen.");
  const aesRaw = await crypto.subtle.digest("SHA-256", enc.encode("traum-web/enc/" + secret));
  const pepperRaw = await crypto.subtle.digest("SHA-256", enc.encode("traum-web/pepper/" + secret));
  keyCache = {
    aes: await crypto.subtle.importKey("raw", aesRaw, "AES-GCM", false, ["encrypt", "decrypt"]),
    hmac: await crypto.subtle.importKey("raw", pepperRaw, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]),
  };
  return keyCache;
}
async function encrypt(env, plain, aad) {
  const { aes } = await keys(env);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode(aad) }, aes, enc.encode(plain)));
  const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12);
  return "v1:" + toB64(out);
}
async function decrypt(env, stored, aad) {
  const { aes } = await keys(env);
  const raw = fromB64(stored.slice(3));
  return dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: raw.subarray(0, 12), additionalData: enc.encode(aad) }, aes, raw.subarray(12)));
}
// Das Passwort wird schon im Browser mit PBKDF2 (600000 Runden) in einen Schlüssel umgerechnet.
// Der Server speichert davon nur einen mit Salt und geheimem Pepper gebildeten HMAC.
async function verifier(env, salt, authKey) {
  const { hmac } = await keys(env);
  return hex(await crypto.subtle.sign("HMAC", hmac, enc.encode(salt + ":" + authKey)));
}

// ---------- Datenbank ----------
let ready = null;
function init(env) {
  if (!env.DB) throw httpErr(503, "Server nicht eingerichtet: Die D1-Datenbank (Binding DB) ist nicht verbunden.");
  if (!ready) {
    ready = env.DB.batch([
      env.DB.prepare("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, username TEXT NOT NULL, username_lc TEXT NOT NULL UNIQUE, salt TEXT NOT NULL, pw_hash TEXT NOT NULL, created_at INTEGER NOT NULL)"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL)"),
      env.DB.prepare("CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id)"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS user_data (user_id INTEGER NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY (user_id, key))"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS attempts (k TEXT PRIMARY KEY, n INTEGER NOT NULL, reset INTEGER NOT NULL)"),
    ]).catch(e => { ready = null; throw e; });
  }
  return ready;
}
const one = (env, sql, ...b) => env.DB.prepare(sql).bind(...b).first();
const run = (env, sql, ...b) => env.DB.prepare(sql).bind(...b).run();

async function limited(env, rules) { // rules: [[key, max], ...]
  const rows = (await env.DB.prepare("SELECT k, n, reset FROM attempts WHERE k IN (" + rules.map(() => "?").join(",") + ")").bind(...rules.map(r => r[0])).all()).results || [];
  const now = Date.now();
  return rows.some(r => r.reset > now && r.n >= rules.find(x => x[0] === r.k)[1]);
}
async function addHit(env, key, windowMs) {
  const now = Date.now();
  await run(env, "INSERT INTO attempts (k, n, reset) VALUES (?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN reset < ? THEN 1 ELSE n + 1 END, reset = CASE WHEN reset < ? THEN ? ELSE reset END",
    key, now + windowMs, now, now, now + windowMs);
}

// ---------- Sitzungen ----------
function parseCookies(h) { const o = {}; String(h || "").split(";").forEach(p => { const i = p.indexOf("="); if (i > 0) o[p.slice(0, i).trim()] = p.slice(i + 1).trim(); }); return o; }
function cookieHeader(token, maxAge) { return COOKIE + "=" + token + "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + maxAge; }
async function createSession(env, userId) {
  const bytes = crypto.getRandomValues(new Uint8Array(32)), token = hex(bytes), now = Date.now();
  await run(env, "INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)", await sha256hex(token), userId, now, now + SESSION_MS);
  return cookieHeader(token, Math.floor(SESSION_MS / 1000));
}
async function getSession(env, request) {
  const token = parseCookies(request.headers.get("Cookie"))[COOKIE];
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  const row = await one(env, "SELECT s.token_hash, s.expires_at, u.id AS user_id, u.username FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?", await sha256hex(token));
  if (!row || row.expires_at < Date.now()) return null;
  return { hash: row.token_hash, userId: row.user_id, username: row.username };
}
async function requireSession(env, request) { const s = await getSession(env, request); if (!s) throw httpErr(401, "Nicht angemeldet."); return s; }

// ---------- Antworten ----------
function json(status, obj, extra) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...(extra || {}) } });
}
async function readJson(request) {
  if (!String(request.headers.get("Content-Type") || "").startsWith("application/json")) throw httpErr(415, "JSON erwartet.");
  const text = await request.text();
  if (text.length > 2000000) throw httpErr(413, "Daten zu groß.");
  try { const v = JSON.parse(text || "{}"); return v && typeof v === "object" ? v : {}; } catch { throw httpErr(400, "Ungültiges JSON."); }
}
function csrfCheck(request, url) {
  if (request.headers.get("X-Requested-With") !== "fetch") throw httpErr(403, "Anfrage nicht erlaubt.");
  const origin = request.headers.get("Origin");
  if (origin) { let ok = false; try { ok = new URL(origin).host === url.host; } catch {} if (!ok) throw httpErr(403, "Anfrage nicht erlaubt."); }
}
function checkNameAndKey(username, authKey) {
  if (typeof username !== "string" || !USERNAME_RE.test(username)) return "Name: 3 bis 32 Zeichen, erlaubt sind Buchstaben, Zahlen, Punkt, Unterstrich und Bindestrich.";
  if (typeof authKey !== "string" || !HEX64.test(authKey)) return "Ungültige Anmeldedaten (bitte die Seite neu laden).";
  return null;
}

// ---------- API ----------
async function api(request, env, url) {
  const method = request.method, path = url.pathname;
  if (method !== "GET") csrfCheck(request, url);
  await init(env);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";

  if (method === "GET" && path === "/api/config") return json(200, { registration: String(env.ALLOW_REGISTRATION || "true").toLowerCase() !== "false", inviteRequired: !!env.INVITE_CODE });
  if (method === "GET" && path === "/api/me") { const s = await requireSession(env, request); return json(200, { username: s.username }); }

  if (method === "POST" && path === "/api/register") {
    if (String(env.ALLOW_REGISTRATION || "true").toLowerCase() === "false") throw httpErr(403, "Registrierung ist deaktiviert.");
    if (await limited(env, [["reg:" + ip, 10]])) throw httpErr(429, "Zu viele Versuche. Bitte später erneut versuchen.");
    await addHit(env, "reg:" + ip, 3600000);
    const b = await readJson(request);
    if (env.INVITE_CODE && !safeEq(b.invite || "", env.INVITE_CODE)) throw httpErr(403, "Einladungscode falsch.");
    const err = checkNameAndKey(b.username, b.password);
    if (err) throw httpErr(400, err);
    if ((await one(env, "SELECT COUNT(*) AS n FROM users")).n >= (Number(env.MAX_USERS) || 20)) throw httpErr(403, "Maximale Nutzerzahl erreicht.");
    if (await one(env, "SELECT 1 AS x FROM users WHERE username_lc = ?", b.username.toLowerCase())) throw httpErr(409, "Dieser Name ist bereits vergeben.");
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const r = await run(env, "INSERT INTO users (username, username_lc, salt, pw_hash, created_at) VALUES (?, ?, ?, ?, ?)", b.username, b.username.toLowerCase(), salt, await verifier(env, salt, b.password), Date.now());
    const cookie = await createSession(env, r.meta.last_row_id);
    return json(201, { username: b.username }, { "Set-Cookie": cookie });
  }

  if (method === "POST" && path === "/api/login") {
    const b = await readJson(request);
    const name = typeof b.username === "string" ? b.username.toLowerCase().slice(0, 64) : "";
    const kIpUser = "login:" + ip + "|" + name, kUser = "loginu:" + name, kIp = "logini:" + ip;
    if (await limited(env, [[kIpUser, 5], [kUser, 20], [kIp, 40]])) throw httpErr(429, "Zu viele Versuche. Bitte in 15 Minuten erneut versuchen.");
    const key = typeof b.password === "string" && HEX64.test(b.password) ? b.password : "0".repeat(64);
    const user = await one(env, "SELECT * FROM users WHERE username_lc = ?", name);
    const good = await verifier(env, user ? user.salt : "0".repeat(32), key);
    if (!user || !safeEq(good, user.pw_hash)) {
      for (const k of [kIpUser, kUser, kIp]) await addHit(env, k, 900000);
      throw httpErr(401, "Name oder Passwort falsch.");
    }
    await run(env, "DELETE FROM attempts WHERE k = ?", kIpUser);
    await run(env, "DELETE FROM sessions WHERE expires_at < ?", Date.now());
    return json(200, { username: user.username }, { "Set-Cookie": await createSession(env, user.id) });
  }

  if (method === "POST" && path === "/api/logout") {
    const s = await getSession(env, request);
    if (s) await run(env, "DELETE FROM sessions WHERE token_hash = ?", s.hash);
    return json(200, { ok: true }, { "Set-Cookie": cookieHeader("", 0) });
  }

  if (method === "GET" && path === "/api/data") {
    const s = await requireSession(env, request);
    const out = {};
    const rows = (await env.DB.prepare("SELECT key, value, updated FROM user_data WHERE user_id = ?").bind(s.userId).all()).results || [];
    for (const row of rows) { try { out[row.key] = { value: JSON.parse(await decrypt(env, row.value, s.userId + ":" + row.key)), updated: row.updated }; } catch { /* beschädigten Eintrag überspringen */ } }
    return json(200, out);
  }

  const m = /^\/api\/data\/([a-z]+)$/.exec(path);
  if (method === "PUT" && m) {
    const s = await requireSession(env, request);
    const key = m[1];
    if (!DATA_KEYS.has(key)) throw httpErr(404, "Unbekannter Bereich.");
    const b = await readJson(request);
    if (!b.value || typeof b.value !== "object") throw httpErr(400, "Ungültige Daten.");
    const updated = Number.isFinite(b.updated) ? Math.floor(b.updated) : Date.now();
    const cur = await one(env, "SELECT updated FROM user_data WHERE user_id = ? AND key = ?", s.userId, key);
    if (cur && cur.updated > updated) return json(409, { error: "Auf dem Server liegt ein neuerer Stand.", updated: cur.updated });
    const text = JSON.stringify(b.value);
    if (text.length > MAX_JSON) throw httpErr(413, "Daten zu groß.");
    await run(env, "INSERT INTO user_data (user_id, key, value, updated) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, key) DO UPDATE SET value = excluded.value, updated = excluded.updated",
      s.userId, key, await encrypt(env, text, s.userId + ":" + key), updated);
    return json(200, { ok: true, updated });
  }

  if (method === "POST" && path === "/api/password") {
    const s = await requireSession(env, request);
    if (await limited(env, [["pw:" + s.userId, 5]])) throw httpErr(429, "Zu viele Versuche. Bitte später erneut versuchen.");
    const b = await readJson(request);
    if (!HEX64.test(String(b.old)) || !HEX64.test(String(b.new))) throw httpErr(400, "Ungültige Daten.");
    const user = await one(env, "SELECT * FROM users WHERE id = ?", s.userId);
    if (!safeEq(await verifier(env, user.salt, b.old), user.pw_hash)) { await addHit(env, "pw:" + s.userId, 900000); throw httpErr(403, "Das aktuelle Passwort ist falsch."); }
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    await env.DB.batch([
      env.DB.prepare("UPDATE users SET salt = ?, pw_hash = ? WHERE id = ?").bind(salt, await verifier(env, salt, b.new), s.userId),
      env.DB.prepare("DELETE FROM sessions WHERE user_id = ? AND token_hash != ?").bind(s.userId, s.hash),
    ]);
    return json(200, { ok: true });
  }

  if (method === "POST" && path === "/api/delete-account") {
    const s = await requireSession(env, request);
    if (await limited(env, [["pw:" + s.userId, 5]])) throw httpErr(429, "Zu viele Versuche. Bitte später erneut versuchen.");
    const b = await readJson(request);
    const user = await one(env, "SELECT * FROM users WHERE id = ?", s.userId);
    if (!HEX64.test(String(b.password)) || !safeEq(await verifier(env, user.salt, b.password), user.pw_hash)) { await addHit(env, "pw:" + s.userId, 900000); throw httpErr(403, "Passwort falsch."); }
    await env.DB.batch([
      env.DB.prepare("DELETE FROM user_data WHERE user_id = ?").bind(s.userId),
      env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(s.userId),
      env.DB.prepare("DELETE FROM users WHERE id = ?").bind(s.userId),
    ]);
    return json(200, { ok: true }, { "Set-Cookie": cookieHeader("", 0) });
  }

  throw httpErr(404, "Nicht gefunden.");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS ? env.ASSETS.fetch(request) : new Response("Nicht gefunden.", { status: 404 });
    try { return await api(request, env, url); }
    catch (e) {
      const status = e.status || 500;
      if (status === 500) console.error(e && e.stack || e);
      return json(status, { error: status === 500 ? "Serverfehler." : e.message });
    }
  },
};
