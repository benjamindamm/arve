# Arve mit Docker betreiben

Das Dockerfile baut die produktive Next.js-Anwendung. Das fertige Image enthält Portal, Payload CMS, MCP, Autoren-Skills und die shadcn-Referenz. Es läuft als Benutzer `node`; Datenbankzugang und Secret werden erst beim Start übergeben.

## Anwendung und PostgreSQL gemeinsam starten

```sh
cp .env.docker.example .env.docker
printf '\nPAYLOAD_SECRET=%s\nPOSTGRES_PASSWORD=%s\n' "$(openssl rand -hex 32)" "$(openssl rand -hex 24)" >> .env.docker
docker compose --env-file .env.docker -f compose.production.yaml up -d --build --wait
```

Portal: `http://127.0.0.1:3010/`. Redaktion: `/admin`. MCP über Streamable HTTP: `/mcp`.

Die Compose-Datei startet einen eigenen PostgreSQL-Dienst ohne veröffentlichten Datenbankport. Sie ist unabhängig von `compose.yaml`, das weiterhin die Datenbank für die lokale Entwicklung bereitstellt.

Beim ersten Start wird eine **leere** Datenbank eingerichtet und die Referenz importiert. Vorhandene shadcn-Inhalte bleiben unverändert. Bestehende Datenbankschemata werden beim Start nicht automatisch migriert. Bei Fehlern bricht der Start ab; die Anwendung startet erst nach erfolgreicher Einrichtung.

Das erste unter `/admin` angelegte Konto wird Administrator. Für einen öffentlichen Betrieb zuerst den Administrator einrichten und Arve über einen HTTPS-Reverse-Proxy bereitstellen. Standardmässig ist der veröffentlichte Port nur auf dem Docker-Host erreichbar.

## Konfiguration

Die Werte stehen in `.env.docker`. Diese Datei gehört nicht ins Repository oder ins Image.

| Variable | Bedeutung | Vorgabe |
| --- | --- | --- |
| `PAYLOAD_SECRET` | Privates, dauerhaftes Secret, mindestens 32 Zeichen | Erforderlich |
| `POSTGRES_HOST` | Adresse des Datenbankservers aus Sicht des Containers | `postgres` |
| `POSTGRES_PORT` | Datenbankport | `5432` |
| `POSTGRES_DB` | Datenbankname | `arve` |
| `POSTGRES_USER` | Datenbankbenutzer | `arve` |
| `POSTGRES_PASSWORD` | Passwort | Erforderlich, sofern keine `DATABASE_URI` verwendet wird |
| `DATABASE_URI` | Vollständige Verbindungsadresse; hat Vorrang vor Einzelwerten | Optional |
| `ARVE_PORT` | Veröffentlichter Port der Compose-Anwendung | `3010` |
| `ARVE_BIND_ADDRESS` | Veröffentlichte Host-Adresse | `127.0.0.1` |
| `ARVE_BOOTSTRAP_REFERENCE` | `0` deaktiviert die automatische Referenzeinrichtung vollständig | `1` |

Einzelwerte werden für die Verbindungsadresse korrekt kodiert, auch wenn das Passwort Sonderzeichen enthält. Eine selbst gesetzte `DATABASE_URI` muss bereits korrekt URL-kodiert sein und kann beispielsweise `?sslmode=require` enthalten. Ohne automatischen Erstaufbau muss die Datenbank vorher eingerichtet sein.

Die gemeinsame Compose-Variante benötigt auch dann ein `POSTGRES_PASSWORD`, wenn Arve eine andere `DATABASE_URI` verwendet, da sie ihren PostgreSQL-Dienst mitstartet. Für eine externe Datenbank deshalb die folgende Variante mit einem einzelnen Arve-Container verwenden.

Die PostgreSQL-Umgebungswerte richten den mitgelieferten Datenbankcontainer nur bei einem **neuen** Volume ein. Eine spätere Änderung in `.env.docker` benennt keine vorhandene Datenbank um und ändert kein bestehendes Datenbankpasswort.

## Bestehende oder verwaltete Datenbank verwenden

Für eine externe Datenbank reicht das Arve-Image. Der mitgelieferte PostgreSQL-Dienst wird dabei nicht benötigt:

```sh
docker build -t arve:local .
docker volume create arve_media
docker run -d --name arve --init --restart unless-stopped \
  --env-file .env.docker \
  -p 127.0.0.1:3010:3010 \
  -v arve_media:/app/media \
  arve:local
```

In `.env.docker` die passende `DATABASE_URI` oder die fünf PostgreSQL-Einzelwerte setzen. `localhost` bezeichnet innerhalb des Containers den Container selbst. Für eine Datenbank auf dem Docker-Desktop-Host kann `host.docker.internal` verwendet werden; auf einem Server die dort erreichbare Adresse eintragen.

Das Image enthält keine Datenbank und benötigt beim Build keinen Datenbankzugang. Node.js muss nur im Container verfügbar sein.

## Daten erhalten und aktualisieren

Compose verwendet zwei dauerhafte Volumes: `postgres_data` für die Datenbank und `media_data` für Uploads unter `/app/media`. Neustarts und neue Images erhalten beide. **`docker compose down -v` löscht diese Volumes.** Die Referenzdatei im Repository ersetzt kein Backup eigener Inhalte, Benutzer oder Uploads.

Vor Updates Datenbank und Uploads sichern. Bei bestehenden Installationen die nötigen [Schema-Erweiterungen](../operations.md) prüfen und bewusst ausführen. Dafür können die dokumentierten npm-Skripte im Container gestartet werden:

```sh
docker compose --env-file .env.docker -f compose.production.yaml run --rm --no-deps \
  -e ARVE_BOOTSTRAP_REFERENCE=0 arve npm run db:publishing
```

Anschliessend das neue Image bauen und starten:

```sh
docker compose --env-file .env.docker -f compose.production.yaml up -d --build --wait
```

Status und Logs:

```sh
docker compose --env-file .env.docker -f compose.production.yaml ps
docker compose --env-file .env.docker -f compose.production.yaml logs --tail=100 arve
```

Der Healthcheck prüft, ob das Portal antwortet. Er ersetzt keine Prüfung der Benutzerrechte, Backups oder Infrastruktur.

Der Aufbau orientiert sich an den offiziellen Anleitungen für [Payload-Deployment](https://payloadcms.com/docs/production/deployment) und [Next.js-Self-Hosting](https://nextjs.org/docs/app/guides/self-hosting).

Zusätzlich können [eigene Seiten aus JSON beim Erststart importiert](initial-content-import.md) werden. Das Format wird vor dem Datenbankzugriff geprüft; ein Importnachweis verhindert erneutes Überschreiben beim Neustart.
