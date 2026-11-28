"use strict";
// Verwaltung per Kommandozeile (es gibt bewusst kein E-Mail-Zurücksetzen):
//   node admin.js list
//   node admin.js create <name>            (Passwort wird abgefragt)
//   node admin.js reset-password <name>    (neues Passwort wird abgefragt, alle Sitzungen werden beendet)
//   node admin.js delete <name>            (löscht das Konto und alle Daten)
const readline = require("node:readline");
const lib = require("./lib");
const db = lib.openDb();

function ask(question, hidden) {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) { rl._writeToOutput = s => { if (s.includes(question)) rl.output.write(s); else rl.output.write("*"); }; }
    rl.question(question, a => { rl.close(); if (hidden) console.log(""); resolve(a); });
  });
}

(async () => {
  const [cmd, name] = process.argv.slice(2);
  if (cmd === "list") {
    for (const u of db.prepare("SELECT username, created_at FROM users ORDER BY id").all()) console.log(u.username + "  (angelegt " + new Date(u.created_at).toISOString().slice(0, 10) + ")");
  } else if (cmd === "create" && name) {
    const pw = await ask("Passwort (mind. 10 Zeichen): ", true);
    const err = lib.validateCredentials(name, pw);
    if (err) { console.error(err); process.exit(1); }
    if (db.prepare("SELECT 1 FROM users WHERE username_lc = ?").get(name.toLowerCase())) { console.error("Name bereits vergeben."); process.exit(1); }
    db.prepare("INSERT INTO users (username, username_lc, pw_hash, created_at) VALUES (?, ?, ?, ?)").run(name, name.toLowerCase(), await lib.hashPassword(pw), Date.now());
    console.log("Konto angelegt.");
  } else if (cmd === "reset-password" && name) {
    const u = db.prepare("SELECT id, username FROM users WHERE username_lc = ?").get(name.toLowerCase());
    if (!u) { console.error("Nutzer nicht gefunden."); process.exit(1); }
    const pw = await ask("Neues Passwort (mind. 10 Zeichen): ", true);
    const err = lib.validateCredentials(u.username, pw);
    if (err) { console.error(err); process.exit(1); }
    db.prepare("UPDATE users SET pw_hash = ? WHERE id = ?").run(await lib.hashPassword(pw), u.id);
    db.prepare("DELETE FROM sessions WHERE user_id = ?").run(u.id);
    console.log("Passwort gesetzt, alle Sitzungen beendet.");
  } else if (cmd === "delete" && name) {
    const r = db.prepare("DELETE FROM users WHERE username_lc = ?").run(name.toLowerCase());
    console.log(r.changes ? "Konto und Daten gelöscht." : "Nutzer nicht gefunden.");
  } else {
    console.log("Befehle: list | create <name> | reset-password <name> | delete <name>");
  }
  db.close();
})();
