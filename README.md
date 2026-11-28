# Traum Web

Trainings- und Ernährungs-Tracker mit Konten (Name und Passwort) auf Cloudflare: Webseite als statische Dateien, Anmeldung und Datenspeicherung in einem Cloudflare Worker, Daten in einer D1-Datenbank. Läuft im kostenlosen Tarif.

## Einrichtung (einmalig)

Das Repository ist mit dem Worker `mute-dew-593f` verbunden. Jeder Push auf `main` veröffentlicht automatisch neu.

1. **Alte Dateien löschen** (stammen aus der Server-Variante und werden hier nicht gebraucht): `lib.js`, `server.js`, `admin.js`, `Dockerfile`, `docker-compose.yml`, `docker-compose.simple.yml`, `Caddyfile`. Alle neuen Dateien aus diesem Paket hochladen und gleichnamige ersetzen (`public/`, `package.json`, `README.md`).
2. **Datenbank anlegen:** dash.cloudflare.com, Storage und Datenbanken, D1 SQL-Datenbank, Datenbank erstellen, Name `traum-web`. Die angezeigte **Datenbank-ID** kopieren.
3. **ID eintragen:** in `wrangler.jsonc` den Text `HIER-DIE-DATENBANK-ID-EINTRAGEN` durch die ID ersetzen und speichern (committen). Die Tabellen legt der Worker beim ersten Aufruf selbst an.
4. **Schlüssel setzen:** Workers und Pages, `mute-dew-593f`, Einstellungen, Variablen und Secrets, Hinzufügen. Typ **Secret**, Name `DATA_KEY`, Wert: ein langer zufälliger Text mit mindestens 32 Zeichen (zum Beispiel aus dem Passwortmanager). Speichern und bereitstellen.
5. Nach dem Build die Seite öffnen und ein Konto anlegen.

Der Name in `wrangler.jsonc` (`"name": "mute-dew-593f"`) muss genau dem Namen des Workers im Dashboard entsprechen, sonst schlägt der Build fehl.

**Wichtig:** Den `DATA_KEY` gut aufbewahren und nie ändern. Ohne ihn sind die gespeicherten Daten nicht mehr lesbar und Anmeldungen schlagen fehl.

## Kosten

Der kostenlose Cloudflare-Tarif reicht dafür: Die Webseiten-Dateien werden unbegrenzt kostenlos ausgeliefert. Der Worker darf 100.000 Anfragen pro Tag beantworten, die D1-Datenbank hat 5 GB Speicher, 5 Millionen gelesene und 100.000 geschriebene Zeilen pro Tag. Ein paar Nutzer brauchen davon einen winzigen Bruchteil.

Falls im Dashboard der Fehler 1102 (CPU-Limit überschritten) auftaucht, ist der Worker-Tarif "Paid" für 5 US-Dollar pro Monat die Lösung. Das ist bei dieser App nicht zu erwarten, weil nur kleine Rechenschritte anfallen (Hash, Verschlüsselung kleiner Datenmengen).

## Einstellungen

In `wrangler.jsonc` unter `vars`:

- `ALLOW_REGISTRATION`: `"false"` sperrt neue Konten (zuerst alle Konten anlegen, dann sperren)
- `MAX_USERS`: Höchstzahl an Konten

Optional als Secret im Dashboard: `INVITE_CODE`. Wenn gesetzt, braucht die Registrierung diesen Code.

## Sicherheit

- Das Passwort wird im Browser mit PBKDF2 (600.000 Runden, SHA-256) in einen Schlüssel umgerechnet. Der Server bekommt nie das Passwort, nur diesen Schlüssel, und speichert davon einen HMAC mit Salt und geheimem Pepper.
- Nutzerdaten sind in der Datenbank mit AES-256-GCM verschlüsselt, jeder Eintrag ist an Nutzer und Bereich gebunden.
- Sitzungen: zufälliges Token im Cookie (HttpOnly, Secure, SameSite=Strict, Präfix `__Host-`), in der Datenbank nur als Hash, 30 Tage gültig.
- Nach 5 Fehlversuchen pro Name und Adresse ist die Anmeldung 15 Minuten gesperrt.
- Schutz gegen gefälschte Anfragen (Pflicht-Header, Herkunftsprüfung, SameSite) und strenge Sicherheits-Header (`public/_headers`).
- HTTPS ist bei Cloudflare automatisch aktiv.

Grenzen: Die Verschlüsselung liegt serverseitig, wer Zugriff auf dein Cloudflare-Konto und den `DATA_KEY` hat, kann die Daten lesen. Es gibt kein Zurücksetzen per E-Mail. Wer dasselbe Konto gleichzeitig auf zwei Geräten offline ändert, behält nur den neueren Stand.

## Verwaltung

Im Dashboard unter D1, `traum-web`, Konsole:

- Konten anzeigen: `SELECT username, created_at FROM users;`
- Konto löschen (zum Beispiel bei vergessenem Passwort, die Daten sind dann weg):

```
DELETE FROM users WHERE username_lc = 'name';
DELETE FROM user_data WHERE user_id NOT IN (SELECT id FROM users);
DELETE FROM sessions WHERE user_id NOT IN (SELECT id FROM users);
```

D1 stellt den Stand der letzten Tage automatisch wieder her (Time Travel). Ein Export geht am PC mit `npx wrangler d1 export traum-web --remote --output=backup.sql`.

## Lokal testen (optional, am PC)

```
npm install
cp .dev.vars.example .dev.vars     # eigenen DATA_KEY eintragen
npx wrangler dev
```

## Auf dem iPhone als App

Seite in Safari öffnen, Teilen, "Zum Home-Bildschirm".

## Dateien

- `src/worker.js`: Anmeldung, Sitzungen, verschlüsselte Datenspeicherung (`/api/*`)
- `public/`: Webseite (`index.html`, `app.js`, `style.css`), Chart.js lokal (MIT-Lizenz), Icons, `_headers`
- `wrangler.jsonc`: Cloudflare-Konfiguration
