# Arve mit Docker betreiben

Das Dockerfile baut die produktive Next.js-Anwendung. Das fertige Image enthält Portal, Payload CMS, MCP, Autoren-Skills und die shadcn-Referenz. Es läuft als Benutzer `node`; Datenbankzugang und Secret werden erst beim Start übergeben.

## Fertiges Image verwenden

Die Release-Images liegen auf [Docker Hub](https://hub.docker.com/r/bndamm/arve): `docker.io/bndamm/arve:0.3.0`, für Linux AMD64 und ARM64. Für Installationen eine feste Version oder den Digest aus dem GitHub-Release verwenden. `latest` folgt dem zuletzt veröffentlichten Release.

`compose.production.yaml` und `arve.env.example` werden auch als Dateien im GitHub-Release angeboten. Damit ist kein Checkout des Quellcodes nötig. Die Beispieldatei als `.env.docker` ablegen. Das leere Verzeichnis `bootstrap` muss existieren, auch ohne eigenen Import.

## Anwendung und PostgreSQL gemeinsam starten

```sh
mkdir -p bootstrap
cp .env.docker.example .env.docker
printf '\nPAYLOAD_SECRET=%s\nPOSTGRES_PASSWORD=%s\n' "$(openssl rand -hex 32)" "$(openssl rand -hex 24)" >> .env.docker
docker compose --env-file .env.docker -f compose.production.yaml up -d --pull always --wait
```

Portal: `http://127.0.0.1:3010/`. Redaktion: `/admin`. MCP über Streamable HTTP: `/mcp`.

Die Compose-Datei startet einen eigenen PostgreSQL-Dienst ohne veröffentlichten Datenbankport. Sie ist unabhängig von `compose.yaml`, das weiterhin die Datenbank für die lokale Entwicklung bereitstellt.

Beim ersten Start wird eine **leere** Datenbank eingerichtet und die Referenz importiert. Vorhandene shadcn-Inhalte bleiben unverändert. Bestehende Datenbankschemata werden beim Start nicht automatisch migriert. Bei Fehlern bricht der Start ab; die Anwendung startet erst nach erfolgreicher Einrichtung.

Das erste unter `/admin` angelegte Konto wird Administrator. Für einen öffentlichen Betrieb zuerst den Administrator einrichten und Arve über einen HTTPS-Reverse-Proxy bereitstellen. Standardmässig ist der veröffentlichte Port nur auf dem Docker-Host erreichbar.

## Konfiguration

Die Werte stehen in `.env.docker`. Diese Datei gehört nicht ins Repository oder ins Image.

| Variable | Bedeutung | Vorgabe |
| --- | --- | --- |
| `ARVE_IMAGE` | Versioniertes Image oder exakter Digest | `docker.io/bndamm/arve:0.3.0` |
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
| `ARVE_EXTENSION_PACKAGES` | Doppelpunktgetrennte, read-only gemountete Verzeichnisse für externe Beispielpakete | leer |

Einzelwerte werden für die Verbindungsadresse korrekt kodiert, auch wenn das Passwort Sonderzeichen enthält. Eine selbst gesetzte `DATABASE_URI` muss bereits korrekt URL-kodiert sein und kann beispielsweise `?sslmode=require` enthalten. Ohne automatischen Erstaufbau muss die Datenbank vorher eingerichtet sein.

Die gemeinsame Compose-Variante benötigt auch dann ein `POSTGRES_PASSWORD`, wenn Arve eine andere `DATABASE_URI` verwendet, da sie ihren PostgreSQL-Dienst mitstartet. Für eine externe Datenbank deshalb die folgende Variante mit einem einzelnen Arve-Container verwenden.

Die PostgreSQL-Umgebungswerte richten den mitgelieferten Datenbankcontainer nur bei einem **neuen** Volume ein. Eine spätere Änderung in `.env.docker` benennt keine vorhandene Datenbank um und ändert kein bestehendes Datenbankpasswort.

## Bestehende oder verwaltete Datenbank verwenden

Für eine externe Datenbank reicht das Arve-Image. Der mitgelieferte PostgreSQL-Dienst wird dabei nicht benötigt:

```sh
docker pull docker.io/bndamm/arve:0.3.0
docker volume create arve_media
docker run -d --name arve --init --restart unless-stopped \
  --env-file .env.docker \
  -p 127.0.0.1:3010:3010 \
  -v arve_media:/app/media \
  docker.io/bndamm/arve:0.3.0
```

In `.env.docker` die passende `DATABASE_URI` oder die fünf PostgreSQL-Einzelwerte setzen. `localhost` bezeichnet innerhalb des Containers den Container selbst. Für eine Datenbank auf dem Docker-Desktop-Host kann `host.docker.internal` verwendet werden; auf einem Server die dort erreichbare Adresse eintragen.

Das Image enthält keine Datenbank und benötigt beim Build keinen Datenbankzugang. Node.js muss nur im Container verfügbar sein.

## Beispielpakete bereitstellen

Externe Beispielpakete sind **nicht** im Standard-Image. Sie werden als read-only Verzeichnis gemountet; das Image bleibt unverändert und benötigt keinen firmenspezifischen Build:

```yaml
services:
  arve:
    environment:
      ARVE_EXTENSION_PACKAGES: /extension-packages
    volumes:
      - ./extension-packages:/extension-packages:ro
```

`ARVE_EXTENSION_PACKAGES` kann mehrere, doppelpunktgetrennte Verzeichnisse nennen. Jedes Verzeichnis enthält `<paket-id>/<version>/manifest.json`. Das Manifestformat und die Header-Regeln für die Beispiel-Origin stehen in [Externe Beispiele](../contracts/external-examples.md). Fehlt ein gepinntes Paket, bleibt die gespeicherte Textalternative sichtbar; es gibt keinen Latest-Fallback.

Die mitgelieferte Referenz `dev.arve.shadcn-examples@1.0.0` (69 shadcn-Beispiele) läuft nur für Entwicklung und Abnahme als separater Container:

```sh
docker compose -f compose.examples.yaml up --build
```

Er dient unter `http://127.0.0.1:3022` und ist **nicht** Teil des Arve-Produktionsdeployments. Im Zielumfeld hostet der Betreiber seine eigene Beispiel-Origin per HTTPS; Manifest-URLs und `frame-ancestors` werden entsprechend ersetzt.

URL-Embeds brauchen **keinen** Paket-Mount. Die erlaubten Origins werden im CMS unter **Erweiterungen → Erlaubte Beispiel-Origins** gepflegt; die Sperrliste bleibt separat.

## Standard-Image prüfen

Die folgende Prüfung wurde mit dem Standard-Image und einer frischen, isolierten Datenbank ausgeführt:

```sh
docker build -t arve:test .
# Compose mit frischem Postgres, frischem Volume, read-only Paket-Mount und
# ARVE_EXTENSION_PACKAGES=/extension-packages starten.
```

Ergebnis:

- Das Image enthält **kein** `/app/extension-packages`; der separate Mount ist vorhanden und read-only.
- Der Container läuft als Benutzer `node` (UID 1000); ein globales npm ist nicht enthalten.
- Die frische Installation seedet die shadcn-Referenz (132 Seiten) und ist healthy.
- `loadPackagesFromEnv()` liest das gemountete Referenzpaket; die Beispielbindung `com.acme.reference-examples@1.4.2/date-picker` wird als `enabled` aufgelöst.

Nicht lokal prüfbar und im Zielumfeld bewusst zu klären: Erreichbarkeit der externen Beispiel-Origin, SSO/Intranet, Einwilligung und Datenschutz der Dritt-Origin. Der Live-Nachweis gegen eine echte HTTPS-Origin bleibt Aufgabe 3.6.

## Daten erhalten und aktualisieren

Compose verwendet zwei dauerhafte Volumes: `postgres_data` für die Datenbank und `media_data` für Uploads unter `/app/media`. Neustarts und neue Images erhalten beide. **`docker compose down -v` löscht diese Volumes.** Die Referenzdatei im Repository ersetzt kein Backup eigener Inhalte, Benutzer oder Uploads.

Vor Updates Datenbank und Uploads sichern. Bei bestehenden Installationen die nötigen [Schema-Erweiterungen](../operations.md) prüfen und bewusst ausführen. Im Runtime-Image ist kein globales npm enthalten. Die dokumentierten Migrationsskripte direkt mit Node.js ausführen, zum Beispiel:

```sh
docker compose --env-file .env.docker -f compose.production.yaml run --rm --no-deps \
  -e ARVE_BOOTSTRAP_REFERENCE=0 arve node --import tsx scripts/migrate-publishing.ts
```

In `.env.docker` die gewünschte Image-Version setzen und anschliessend laden und starten:

```sh
docker compose --env-file .env.docker -f compose.production.yaml up -d --pull always --wait
```

Status und Logs:

```sh
docker compose --env-file .env.docker -f compose.production.yaml ps
docker compose --env-file .env.docker -f compose.production.yaml logs --tail=100 arve
```

Der Healthcheck prüft, ob das Portal antwortet. Er ersetzt keine Prüfung der Benutzerrechte, Backups oder Infrastruktur.

Der Aufbau orientiert sich an den offiziellen Anleitungen für [Payload-Deployment](https://payloadcms.com/docs/production/deployment) und [Next.js-Self-Hosting](https://nextjs.org/docs/app/guides/self-hosting).

Zusätzlich können [eigene Seiten aus JSON beim Erststart importiert](initial-content-import.md) werden. Das Format wird vor dem Datenbankzugriff geprüft; ein Importnachweis verhindert erneutes Überschreiben beim Neustart.

## Selbst bauen

Für Entwicklung oder eigene Änderungen bleibt das Dockerfile verfügbar:

```sh
docker compose --env-file .env.docker -f compose.production.yaml -f compose.build.yaml up -d --build --wait
```

Eigene Images sind von den veröffentlichten, geprüften Releases zu unterscheiden.

## Prüfungen des Release-Images

Der Release-Workflow baut und prüft AMD64 und ARM64 nativ. Er testet Erstaufbau mit shadcn-Referenz und eigenem JSON-Import, Portal, Admin, MCP, Ausführung ohne Root sowie den Erhalt von Seiten und Dateien beim Neustart. Testdatenbanken werden danach entfernt.

Trivy prüft das fertige Image auf bekannte Betriebssystem- und Paketlücken sowie verdächtige Secrets. **Behebbare HIGH/CRITICAL-Lücken und HIGH/CRITICAL-Secret-Funde blockieren die Veröffentlichung.** Nicht behebbare Funde bleiben im Bericht sichtbar. Ein fehlgeschlagener Scan blockiert ebenfalls. Der Scanner ist per Digest festgelegt; seine Schwachstellendatenbank wird beim Lauf aktualisiert.

Der GitHub-Release enthält pro Architektur eine CycloneDX-SBOM, den Scanbericht und das Policy-Ergebnis sowie die Container-Digests. Diese Prüfungen ersetzen kein vollständiges Sicherheitsaudit oder die Absicherung der eigenen Infrastruktur. Datenbank, Zugangsdaten und eigene Uploads sind nicht Teil des Images.
