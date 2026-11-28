"use strict";
// Server ohne Fremdpakete: Node 22 (http, crypto, sqlite sind eingebaut).
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const lib = require("./lib");

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const ALLOW_REG = String(process.env.ALLOW_REGISTRATION || "true").toLowerCase() !== "false";
const INVITE = process.env.INVITE_CODE || "";
const TRUST_PROXY = process.env.TRUST_PROXY === "1";
const MAX_USERS = Number(process.env.MAX_USERS || 50);
const SESSION_MS = 30 * 24 * 3600 * 1000;
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_KEYS = new Set(["train", "nutri"]);
const MAX_BODY = 2 * 1024 * 1024;

const db = lib.openDb();
const q = {
  userByLc: db.prepare("SELECT * FROM users WHERE username_lc = ?"),
  countUsers: db.prepare("SELECT COUNT(*) AS n FROM users"),
  insertUser: db.prepare("INSERT INTO users (username, username_lc, pw_hash, created_at) VALUES (?, ?, ?, ?)"),
  updatePw: db.prepare("UPDATE users SET pw_hash = ? WHERE id = ?"),
  deleteUser: db.prepare("DELETE FROM users WHERE id = ?"),
  userById: db.prepare("SELECT * FROM users WHERE id = ?"),
  insertSession: db.prepare("INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)"),
  sessionByHash: db.prepare("SELECT s.token_hash, s.expires_at, u.id AS user_id, u.username FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?"),
  deleteSession: db.prepare("DELETE FROM sessions WHERE token_hash = ?"),
  deleteOtherSessions: db.prepare("DELETE FROM sessions WHERE user_id = ? AND token_hash != ?"),
  purgeSessions: db.prepare("DELETE FROM sessions WHERE expires_at < ?"),
  getAllData: db.prepare("SELECT key, value, updated FROM user_data WHERE user_id = ?"),
  getData: db.prepare("SELECT updated FROM user_data WHERE user_id = ? AND key = ?"),
  upsertData: db.prepare("INSERT INTO user_data (user_id, key, value, updated) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, key) DO UPDATE SET value = excluded.value, updated = excluded.updated"),
};

const sha256 = s => crypto.createHash("sha256").update(s).digest("hex");
const safeEqual = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const httpErr = (status, message) => Object.assign(new Error(message), { status });

// ---------- Begrenzung von Anmeldeversuchen ----------
const hits = new Map();
function isLimited(key, max) { const e = hits.get(key); return !!e && e.reset > Date.now() && e.n >= max; }
function addHit(key, windowMs) { const now = Date.now(), e = hits.get(key); if (!e || e.reset < now) hits.set(key, { n: 1, reset: now + windowMs }); else e.n++; }
setInterval(() => { const now = Date.now(); for (const [k, e] of hits) if (e.reset < now) hits.delete(k); }, 10 * 60 * 1000).unref();
setInterval(() => { q.purgeSessions.run(Date.now()); }, 3600 * 1000).unref();
q.purgeSessions.run(Date.now());

function clientIp(req) {
  if (TRUST_PROXY) { const f = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim(); if (f) return f; }
  return req.socket.remoteAddress || "unknown";
}
function isSecure(req) { return !!req.socket.encrypted || (TRUST_PROXY && String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim() === "https"); }

// ---------- Sitzungen (zufälliges Token im Cookie, in der Datenbank nur als Hash) ----------
const cookieName = secure => (secure ? "__Host-sid" : "sid");
function parseCookies(h) {
  const out = {};
  String(h || "").split(";").forEach(p => { const i = p.indexOf("="); if (i > 0) out[p.slice(0, i).trim()] = p.slice(i + 1).trim(); });
  return out;
}
function setCookie(res, req, token, maxAgeSec) {
  const secure = isSecure(req);
  const parts = [cookieName(secure) + "=" + token, "Path=/", "HttpOnly", "SameSite=Strict", "Max-Age=" + maxAgeSec];
  if (secure) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}
function createSession(res, req, userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const now = Date.now();
  q.insertSession.run(sha256(token), userId, now, now + SESSION_MS);
  setCookie(res, req, token, Math.floor(SESSION_MS / 1000));
}
function getSession(req) {
  const token = parseCookies(req.headers.cookie)[cookieName(isSecure(req))];
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  const row = q.sessionByHash.get(sha256(token));
  if (!row || row.expires_at < Date.now()) return null;
  return { hash: row.token_hash, userId: row.user_id, username: row.username };
}

// ---------- Hilfsfunktionen ----------
function securityHeaders(res, req) {
  res.setHeader("Content-Security-Policy",
    "default-src 'self'; script-src 'self'; script-src-attr 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  if (isSecure(req)) res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
}
function send(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Content-Length": Buffer.byteLength(body) });
  res.end(body);
}
function readJson(req) {
  return new Promise((resolve, reject) => {
    if (!String(req.headers["content-type"] || "").startsWith("application/json")) return reject(httpErr(415, "JSON erwartet."));
    let size = 0; const chunks = [];
    req.on("data", c => { size += c.length; if (size > MAX_BODY) { reject(httpErr(413, "Daten zu groß.")); req.destroy(); } else chunks.push(c); });
    req.on("end", () => { try { const v = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"); resolve(v && typeof v === "object" ? v : {}); } catch { reject(httpErr(400, "Ungültiges JSON.")); } });
    req.on("error", reject);
  });
}
function csrfCheck(req) {
  if (req.headers["x-requested-with"] !== "fetch") throw httpErr(403, "Anfrage nicht erlaubt.");
  const origin = req.headers.origin;
  if (origin) { try { if (new URL(origin).host !== req.headers.host) throw 0; } catch { throw httpErr(403, "Anfrage nicht erlaubt."); } }
}
function requireSession(req) { const s = getSession(req); if (!s) throw httpErr(401, "Nicht angemeldet."); return s; }

// ---------- API ----------
async function api(req, res, pathname) {
  const method = req.method;
  if (method !== "GET") csrfCheck(req);
  const ip = clientIp(req);

  if (method === "GET" && pathname === "/api/config") return send(res, 200, { registration: ALLOW_REG, inviteRequired: !!INVITE });

  if (method === "GET" && pathname === "/api/me") { const s = requireSession(req); return send(res, 200, { username: s.username }); }

  if (method === "POST" && pathname === "/api/register") {
    if (!ALLOW_REG) throw httpErr(403, "Registrierung ist deaktiviert.");
    if (isLimited("reg:" + ip, 10)) throw httpErr(429, "Zu viele Versuche. Bitte später erneut versuchen.");
    addHit("reg:" + ip, 3600 * 1000);
    const b = await readJson(req);
    if (INVITE && !safeEqual(b.invite || "", INVITE)) throw httpErr(403, "Einladungscode falsch.");
    const err = lib.validateCredentials(b.username, b.password);
    if (err) throw httpErr(400, err);
    if (q.countUsers.get().n >= MAX_USERS) throw httpErr(403, "Maximale Nutzerzahl erreicht.");
    if (q.userByLc.get(b.username.toLowerCase())) throw httpErr(409, "Dieser Name ist bereits vergeben.");
    const hash = await lib.hashPassword(b.password);
    const r = q.insertUser.run(b.username, b.username.toLowerCase(), hash, Date.now());
    createSession(res, req, Number(r.lastInsertRowid));
    return send(res, 201, { username: b.username });
  }

  if (method === "POST" && pathname === "/api/login") {
    const b = await readJson(req);
    const name = typeof b.username === "string" ? b.username.toLowerCase().slice(0, 64) : "";
    const kIpUser = "login:" + ip + "|" + name, kUser = "loginu:" + name, kIp = "logini:" + ip;
    if (isLimited(kIpUser, 5) || isLimited(kUser, 20) || isLimited(kIp, 40)) throw httpErr(429, "Zu viele Versuche. Bitte in 15 Minuten erneut versuchen.");
    const user = q.userByLc.get(name);
    const ok = await lib.verifyPassword(typeof b.password === "string" ? b.password : "", user ? user.pw_hash : DUMMY_HASH);
    if (!user || !ok) { [kIpUser, kUser, kIp].forEach(k => addHit(k, 15 * 60 * 1000)); throw httpErr(401, "Name oder Passwort falsch."); }
    hits.delete(kIpUser);
    createSession(res, req, user.id);
    return send(res, 200, { username: user.username });
  }

  if (method === "POST" && pathname === "/api/logout") {
    const s = getSession(req);
    if (s) q.deleteSession.run(s.hash);
    setCookie(res, req, "", 0);
    return send(res, 200, { ok: true });
  }

  if (method === "GET" && pathname === "/api/data") {
    const s = requireSession(req);
    const out = {};
    for (const row of q.getAllData.all(s.userId)) {
      try { out[row.key] = { value: JSON.parse(lib.decrypt(row.value, s.userId + ":" + row.key)), updated: row.updated }; } catch { /* beschädigter Eintrag wird übersprungen */ }
    }
    return send(res, 200, out);
  }

  const m = /^\/api\/data\/([a-z]+)$/.exec(pathname);
  if (method === "PUT" && m) {
    const s = requireSession(req);
    const key = m[1];
    if (!DATA_KEYS.has(key)) throw httpErr(404, "Unbekannter Bereich.");
    const b = await readJson(req);
    if (!b.value || typeof b.value !== "object") throw httpErr(400, "Ungültige Daten.");
    const updated = Number.isFinite(b.updated) ? Math.floor(b.updated) : Date.now();
    const cur = q.getData.get(s.userId, key);
    if (cur && cur.updated > updated) return send(res, 409, { error: "Auf dem Server liegt ein neuerer Stand.", updated: cur.updated });
    const json = JSON.stringify(b.value);
    if (json.length > 1_500_000) throw httpErr(413, "Daten zu groß.");
    q.upsertData.run(s.userId, key, lib.encrypt(json, s.userId + ":" + key), updated);
    return send(res, 200, { ok: true, updated });
  }

  if (method === "POST" && pathname === "/api/password") {
    const s = requireSession(req);
    if (isLimited("pw:" + s.userId, 5)) throw httpErr(429, "Zu viele Versuche. Bitte später erneut versuchen.");
    const b = await readJson(req);
    const user = q.userById.get(s.userId);
    if (!(await lib.verifyPassword(String(b.old || ""), user.pw_hash))) { addHit("pw:" + s.userId, 15 * 60 * 1000); throw httpErr(403, "Das aktuelle Passwort ist falsch."); }
    const err = lib.validateCredentials(user.username, b.new);
    if (err) throw httpErr(400, err);
    q.updatePw.run(await lib.hashPassword(b.new), s.userId);
    q.deleteOtherSessions.run(s.userId, s.hash);
    return send(res, 200, { ok: true });
  }

  if (method === "POST" && pathname === "/api/delete-account") {
    const s = requireSession(req);
    if (isLimited("pw:" + s.userId, 5)) throw httpErr(429, "Zu viele Versuche. Bitte später erneut versuchen.");
    const b = await readJson(req);
    const user = q.userById.get(s.userId);
    if (!(await lib.verifyPassword(String(b.password || ""), user.pw_hash))) { addHit("pw:" + s.userId, 15 * 60 * 1000); throw httpErr(403, "Passwort falsch."); }
    q.deleteUser.run(s.userId);
    setCookie(res, req, "", 0);
    return send(res, 200, { ok: true });
  }

  throw httpErr(404, "Nicht gefunden.");
}

// ---------- Statische Dateien ----------
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".txt": "text/plain; charset=utf-8" };
function serveStatic(req, res, pathname) {
  if (req.method !== "GET" && req.method !== "HEAD") throw httpErr(405, "Methode nicht erlaubt.");
  let p;
  try { p = decodeURIComponent(pathname); } catch { throw httpErr(400, "Ungültiger Pfad."); }
  if (p.includes("\0")) throw httpErr(400, "Ungültiger Pfad.");
  if (p === "/") p = "/index.html";
  const file = path.normalize(path.join(PUBLIC_DIR, p));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) throw httpErr(404, "Nicht gefunden.");
  let st; try { st = fs.statSync(file); } catch { throw httpErr(404, "Nicht gefunden."); }
  if (!st.isFile()) throw httpErr(404, "Nicht gefunden.");
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Content-Length": st.size,
    "Cache-Control": ext === ".png" ? "public, max-age=86400" : "no-cache",
  });
  if (req.method === "HEAD") return res.end();
  fs.createReadStream(file).pipe(res);
}

const DUMMY_HASH = "scrypt$32768$8$1$AAAAAAAAAAAAAAAAAAAAAA==$" + Buffer.alloc(64).toString("base64");

const server = http.createServer(async (req, res) => {
  securityHeaders(res, req);
  try {
    const pathname = new URL(req.url, "http://localhost").pathname;
    if (pathname === "/healthz") { res.writeHead(200, { "Content-Type": "text/plain" }); return res.end("ok"); }
    if (pathname.startsWith("/api/")) return await api(req, res, pathname);
    return serveStatic(req, res, pathname);
  } catch (e) {
    const status = e.status || 500;
    if (status === 500) console.error(e);
    if (res.headersSent) return res.end();
    if (req.url.startsWith("/api/")) return send(res, status, { error: status === 500 ? "Serverfehler." : e.message });
    res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(status === 404 ? "Nicht gefunden." : e.message);
  }
});
server.requestTimeout = 30000;
server.headersTimeout = 15000;
server.listen(PORT, HOST, () => console.log("Server läuft auf http://" + HOST + ":" + PORT + " (Registrierung: " + (ALLOW_REG ? "an" : "aus") + ")"));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { server.close(() => { try { db.close(); } catch {} process.exit(0); }); setTimeout(() => process.exit(0), 3000).unref(); });
