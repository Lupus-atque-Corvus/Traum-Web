"use strict";
// Gemeinsame Funktionen für server.js und admin.js:
// Schlüsselverwaltung, Verschlüsselung der Nutzerdaten, Passwort-Hashing, Datenbank.
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, "data"));
fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });

// --- Schlüssel für die Verschlüsselung der Nutzerdaten (AES-256-GCM) ---
function loadKey() {
  const env = process.env.DATA_KEY;
  if (env) {
    const buf = /^[0-9a-fA-F]{64}$/.test(env) ? Buffer.from(env, "hex") : Buffer.from(env, "base64");
    if (buf.length !== 32) throw new Error("DATA_KEY muss 32 Byte lang sein (64 Hex-Zeichen oder Base64).");
    return buf;
  }
  const file = path.join(DATA_DIR, "secret.key");
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, crypto.randomBytes(32).toString("hex"), { mode: 0o600 });
    console.warn("[Hinweis] Schlüssel in " + file + " erzeugt. Besser: DATA_KEY als Umgebungsvariable setzen und eine Kopie getrennt von der Datenbank sichern.");
  }
  const buf = Buffer.from(fs.readFileSync(file, "utf8").trim(), "hex");
  if (buf.length !== 32) throw new Error("secret.key ist beschädigt.");
  return buf;
}
const KEY = loadKey();

function encrypt(plain, aad) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", KEY, iv);
  c.setAAD(Buffer.from(aad));
  const ct = Buffer.concat([c.update(plain, "utf8"), c.final()]);
  return "v1:" + Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64");
}
function decrypt(stored, aad) {
  if (!stored.startsWith("v1:")) throw new Error("Unbekanntes Format");
  const raw = Buffer.from(stored.slice(3), "base64");
  const d = crypto.createDecipheriv("aes-256-gcm", KEY, raw.subarray(0, 12));
  d.setAAD(Buffer.from(aad));
  d.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([d.update(raw.subarray(28)), d.final()]).toString("utf8");
}

// --- Passwort-Hashing (scrypt, eingebaut in Node, kein Zusatzpaket nötig) ---
const SCRYPT = { N: 32768, r: 8, p: 1, keylen: 64 };
const MAXMEM = 96 * 1024 * 1024;
function scrypt(pw, salt, P) {
  return new Promise((res, rej) =>
    crypto.scrypt(pw.normalize("NFKC"), salt, P.keylen, { N: P.N, r: P.r, p: P.p, maxmem: MAXMEM }, (e, k) => (e ? rej(e) : res(k))));
}
async function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const h = await scrypt(pw, salt, SCRYPT);
  return ["scrypt", SCRYPT.N, SCRYPT.r, SCRYPT.p, salt.toString("base64"), h.toString("base64")].join("$");
}
async function verifyPassword(pw, stored) {
  try {
    const [alg, N, r, p, salt, hash] = stored.split("$");
    if (alg !== "scrypt") return false;
    const expected = Buffer.from(hash, "base64");
    const got = await scrypt(pw, Buffer.from(salt, "base64"), { N: +N, r: +r, p: +p, keylen: expected.length });
    return crypto.timingSafeEqual(got, expected);
  } catch { return false; }
}

// --- Datenbank (SQLite, in Node 22 eingebaut) ---
function openDb() {
  const file = path.join(DATA_DIR, "app.db");
  const db = new DatabaseSync(file);
  db.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY, username TEXT NOT NULL, username_lc TEXT NOT NULL UNIQUE,
      pw_hash TEXT NOT NULL, created_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
    CREATE TABLE IF NOT EXISTS user_data (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, key TEXT NOT NULL,
      value TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY (user_id, key));
  `);
  try { fs.chmodSync(file, 0o600); } catch {}
  return db;
}

const USERNAME_RE = /^[A-Za-z0-9_.-]{3,32}$/;
function validateCredentials(username, password) {
  if (typeof username !== "string" || !USERNAME_RE.test(username)) return "Name: 3 bis 32 Zeichen, erlaubt sind Buchstaben, Zahlen, Punkt, Unterstrich und Bindestrich.";
  if (typeof password !== "string" || password.length < 10) return "Das Passwort braucht mindestens 10 Zeichen.";
  if (password.length > 200) return "Das Passwort ist zu lang (maximal 200 Zeichen).";
  if (password.toLowerCase() === username.toLowerCase()) return "Das Passwort darf nicht dem Namen entsprechen.";
  if (/^(.)\1+$/.test(password)) return "Das Passwort ist zu einfach.";
  return null;
}

module.exports = { DATA_DIR, encrypt, decrypt, hashPassword, verifyPassword, openDb, validateCredentials };
