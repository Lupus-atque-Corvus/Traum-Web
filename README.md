# Traum Training - Hosting-Paket

Trainings- und Ernährungs-Tracker mit Nutzerkonten (Name und Passwort). Jeder Nutzer sieht nur seine eigenen Daten. Alles läuft in einem Programm: Webseite, Anmeldung und Datenbank. Es werden keine Fremdpakete installiert.

## Was drin ist

- Anmeldung und neue Konten (Name, Passwort), Abmelden, Passwort ändern, Konto löschen
- Training, Ernährung, Kochen, Verlauf (Training, Gewicht, Essen) wie in der App
- Daten liegen pro Nutzer in einer SQLite-Datenbank und werden auf allen Geräten des Nutzers synchronisiert
- Offline-Nutzung: Eingaben bleiben auf dem Gerät gespeichert und gehen beim nächsten Verbinden zum Server

## Sicherheit

- Passwörter: scrypt mit Salt (N=32768), nie im Klartext gespeichert
- Nutzerdaten: in der Datenbank mit AES-256-GCM verschlüsselt (jeder Eintrag an Nutzer und Bereich gebunden)
- Sitzungen: zufälliges Token im Cookie (HttpOnly, SameSite=Strict, bei HTTPS zusätzlich Secure und `__Host-`), in der Datenbank nur als Hash, 30 Tage gültig
- Schutz gegen Raten von Passwörtern: Sperre nach 5 Fehlversuchen pro Name und Adresse für 15 Minuten
- Schutz gegen fremde Anfragen (CSRF): Pflicht-Header, Herkunftsprüfung, SameSite-Cookie
- Sicherheits-Header: strenge Content-Security-Policy, kein Einbetten in fremde Seiten, HSTS bei HTTPS
- Der Transport wird durch HTTPS geschützt. Ohne HTTPS (nur `http://`) laufen Passwörter unverschlüsselt durchs Netz, daher im Internet immer mit HTTPS betreiben.

Grenzen: Wer Zugriff auf den Server und den Schlüssel hat, kann die Daten lesen (Verschlüsselung auf dem Server, nicht Ende-zu-Ende). Es gibt kein Zurücksetzen per E-Mail. Ein Datenstand pro Bereich gilt zuletzt-geschrieben-gewinnt: Wer dasselbe Konto gleichzeitig auf zwei Geräten offline ändert, behält nur den neueren Stand.

## Variante A: Docker mit automatischem HTTPS (empfohlen)

Voraussetzungen: ein Server mit Docker und Docker Compose, eine Domain, die auf den Server zeigt, offene Ports 80 und 443.

```
cp .env.example .env
# .env bearbeiten: DOMAIN eintragen, DATA_KEY erzeugen mit:  openssl rand -hex 32
docker compose up -d --build
```

Danach ist die Seite unter `https://deine-domain` erreichbar. Das Zertifikat holt Caddy automatisch.

## Variante B: Docker hinter eigenem Reverse-Proxy

Wenn schon nginx, Traefik oder ähnliches mit HTTPS läuft:

```
cp .env.example .env     # DATA_KEY setzen, DOMAIN wird nicht gebraucht
docker compose -f docker-compose.simple.yml up -d --build
```

Die App lauscht dann nur auf `127.0.0.1:3000`. Der Proxy muss `X-Forwarded-For` und `X-Forwarded-Proto` setzen. Beispiel nginx:

```
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-For $remote_addr;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

## Variante C: ohne Docker

Voraussetzung: Node.js 22.13 oder neuer.

```
export DATA_KEY=$(openssl rand -hex 32)    # Wert sichern!
export TRUST_PROXY=1                       # nur wenn ein Reverse-Proxy davor steht
node --disable-warning=ExperimentalWarning server.js
```

Lokal testen: `http://localhost:3000` aufrufen. Ohne HTTPS funktioniert die Anmeldung auf localhost, im Internet nicht sicher.

## Einstellungen (Umgebungsvariablen)

| Variable | Bedeutung | Standard |
|---|---|---|
| `DATA_KEY` | Schlüssel für die Datenverschlüsselung (64 Hex-Zeichen) | wird als `data/secret.key` erzeugt |
| `ALLOW_REGISTRATION` | `false` sperrt neue Konten | `true` |
| `INVITE_CODE` | Wenn gesetzt, braucht jede Registrierung diesen Code | leer |
| `MAX_USERS` | Höchstzahl an Konten | `50` |
| `TRUST_PROXY` | `1`, wenn ein Reverse-Proxy davor steht | `0` |
| `PORT`, `HOST`, `DATA_DIR` | Port, Adresse, Ordner für Datenbank und Schlüssel | `3000`, `0.0.0.0`, `./data` |

Empfehlung: Konten für alle anlegen, dann `ALLOW_REGISTRATION=false` setzen und neu starten, oder mit `INVITE_CODE` arbeiten.

## Wichtig: Schlüssel und Sicherung

- Ohne den `DATA_KEY` (oder die Datei `data/secret.key`) sind die Daten unwiderruflich nicht mehr lesbar. Schlüssel getrennt von der Datenbank aufbewahren.
- Sichern: den Datenordner (`app.db`, `app.db-wal`, `app.db-shm`) kopieren. Bei Docker liegt er im Volume `appdata`:

```
docker run --rm -v traum-training_appdata:/data -v "$PWD":/backup alpine tar czf /backup/backup-$(date +%F).tar.gz -C /data .
```

(Der Volume-Name hängt vom Ordnernamen ab, mit `docker volume ls` prüfen.)

## Verwaltung

Es gibt kein Zurücksetzen per E-Mail. Der Betreiber verwaltet Konten per Kommandozeile:

```
node admin.js list
node admin.js create <name>
node admin.js reset-password <name>
node admin.js delete <name>
```

Bei Docker: `docker compose exec app node --disable-warning=ExperimentalWarning admin.js list`

## Aktualisieren

Neue Dateien über die alten kopieren (den Datenordner nicht löschen), dann `docker compose up -d --build`.

## Auf dem iPhone als App

Seite in Safari öffnen, Teilen, "Zum Home-Bildschirm". Icon und Name kommen vom Server, Anmeldung und Daten bleiben erhalten.

## Dateien

- `server.js`, `lib.js`: Server, Anmeldung, Verschlüsselung, Datenbank
- `admin.js`: Verwaltung per Kommandozeile
- `public/`: Webseite (`index.html`, `app.js`, `style.css`), lokal mitgelieferte Bibliothek Chart.js (MIT-Lizenz, siehe `chartjs-LICENSE.txt`), Icons
- `Dockerfile`, `docker-compose.yml`, `docker-compose.simple.yml`, `Caddyfile`, `.env.example`
