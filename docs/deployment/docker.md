# Arve mit Docker betreiben

Das Dockerfile baut die produktive Next.js-Anwendung. Das Image enthält Portal, Payload CMS, MCP, Autoren-Skills und die shadcn-Referenz. Es läuft als Benutzer `node`; Datenbankzugang und Secret werden erst beim Start übergeben. Der Quellen-Release ist verbindlich; zusätzlich veröffentlicht der Workflow **Publish Arve container** nach jedem GitHub-Release geprüfte Images für AMD64 und ARM64 auf GHCR und Docker Hub. Standardweg bleibt der Build aus dem gewünschten Tag.

## Aus den Quellen bauen

```sh
git checkout arve-vX.Y.Z
mkdir -p bootstrap
cp .env.docker.example .env.docker
printf '\nPAYLOAD_SECRET=%s\nPOSTGRES_PASSWORD=%s\n' "$(openssl rand -hex 32)" "$(openssl rand -hex 24)" >> .env.docker
docker compose --env-file .env.docker -f compose.production.yaml up -d --build --wait
```

Der erste Build lädt die npm-Abhängigkeiten und erstellt die Anwendung; er braucht Netzwerkzugriff und einige Minuten. Spätere Starts verwenden das gebaute oder gepullte Image. `compose.production.yaml` und `arve.env.example` liegen zusätzlich im GitHub-Release. Das leere Verzeichnis `bootstrap` muss existieren, auch ohne eigenen Import.

Portal: `http://127.0.0.1:3010/`. Redaktion: `/admin`. MCP über Streamable HTTP: `/mcp`. Das separate `arve-mcp`-Paket kann diesen Endpunkt als stdio-Bridge nutzen (`--remote-url http://localhost:3010/mcp`) oder eine statische Website lesen (`--base-url …`).

Die Compose-Datei startet einen eigenen PostgreSQL-Dienst ohne veröffentlichten Datenbankport. Sie ist unabhängig von `compose.yaml`, das weiterhin die Datenbank für die lokale Entwicklung bereitstellt.

Beim ersten Start wird eine **leere** Datenbank eingerichtet. `ARVE_REFERENCE_SYSTEMS` bestimmt, welche Referenzsysteme angelegt werden: `none`, `shadcn`, `bootstrap` oder `both`. Ohne Wert bleibt das bisherige Verhalten (shadcn) erhalten. Vorhandene Systeme bleiben unverändert; fehlende ausgewählte Systeme werden ergänzt, absichtlich gelöschte bleiben gelöscht. Bestehende Datenbankschemata werden beim Start nicht automatisch migriert. Bei Fehlern bricht der Start ab; die Anwendung startet erst nach erfolgreicher Einrichtung.

Das erste unter `/admin` angelegte Konto wird Administrator. Für einen öffentlichen Betrieb zuerst den Administrator einrichten und Arve über einen HTTPS-Reverse-Proxy bereitstellen. Standardmässig ist der veröffentlichte Port nur auf dem Docker-Host erreichbar.

## Vorgebaute Images verwenden

Nach einem Release stehen `ghcr.io/benjamindamm/arve:X.Y.Z` und `docker.io/bndamm/arve:X.Y.Z` für AMD64 und ARM64 bereit. Sie sind aus demselben Tag gebaut und wurden vor der Veröffentlichung mit dem Erststart-Smoke-Test geprüft. Für verbindliche Installationen die feste Version verwenden; `latest` ist beweglich.

```sh
docker pull ghcr.io/benjamindamm/arve:X.Y.Z
ARVE_IMAGE=ghcr.io/benjamindamm/arve:X.Y.Z \
  docker compose --env-file .env.docker -f compose.production.yaml up -d --no-build --wait
```

Für einen einzelnen Container genügt `docker run` mit dem gepullten Image. Ohne Registry-Zugriff bleibt der Build aus den Quellen der Standardweg.

## Konfiguration

Die Werte stehen in `.env.docker`. Diese Datei gehört nicht ins Repository oder ins Image.

| Variable | Bedeutung | Vorgabe |
| --- | --- | --- |
| `ARVE_IMAGE` | Lokaler Name des gebauten Images | `arve:local` |
| `ARVE_VERSION` | Versionskennzeichnung im Image-Build | `dev` |
| `PAYLOAD_SECRET` | Privates, dauerhaftes Secret, mindestens 32 Zeichen | Erforderlich |
| `POSTGRES_HOST` | Adresse des Datenbankservers aus Sicht des Containers | `postgres` |
| `POSTGRES_PORT` | Datenbankport | `5432` |
| `POSTGRES_DB` | Datenbankname | `arve` |
| `POSTGRES_USER` | Datenbankbenutzer | `arve` |
| `POSTGRES_PASSWORD` | Passwort | Erforderlich, sofern keine `DATABASE_URI` verwendet wird |
| `DATABASE_URI` | Vollständige Verbindungsadresse; hat Vorrang vor Einzelwerten | Optional |
| `ARVE_PORT` | Veröffentlichter Port der Compose-Anwendung | `3010` |
| `ARVE_BIND_ADDRESS` | Veröffentlichte Host-Adresse | `127.0.0.1` |
| `ARVE_REFERENCE_SYSTEMS` | Referenzsysteme beim Erststart: `none`, `shadcn`, `bootstrap`, `both` oder kommagetrennte Kennungen | `both` im Beispiel; ohne Wert gilt die historische Umschaltung |
| `ARVE_BOOTSTRAP_REFERENCE` | Historische Umschaltung, nur wenn `ARVE_REFERENCE_SYSTEMS` leer ist: `0` deaktiviert die Referenz | `1` |
| `ARVE_EXTENSION_PACKAGES` | Doppelpunktgetrennte, read-only gemountete Verzeichnisse für externe Beispielpakete | leer |
| `ARVE_EXAMPLE_PUBLIC_BASE` | Absolute HTTPS-Basis vorab gebauter Beispiele auf einer getrennten Origin; lokal z. B. `http://127.0.0.1:3024/examples` | leer |
| `ARVE_STATIC_EXAMPLES_DIRECTORY` | Host-Verzeichnis mit `.runtime/examples`; wird im getrennten Static-Host gemountet | `./.runtime/examples` |
| `ARVE_EXTENSION_PACKAGES_DIRECTORY` | Host-Verzeichnis mit den Paketmanifesten | `./extension-packages` |

Einzelwerte werden für die Verbindungsadresse korrekt kodiert, auch wenn das Passwort Sonderzeichen enthält. Eine selbst gesetzte `DATABASE_URI` muss bereits korrekt URL-kodiert sein und kann beispielsweise `?sslmode=require` enthalten. Ohne automatischen Erstaufbau muss die Datenbank vorher eingerichtet sein.

Die gemeinsame Compose-Variante benötigt auch dann ein `POSTGRES_PASSWORD`, wenn Arve eine andere `DATABASE_URI` verwendet, da sie ihren PostgreSQL-Dienst mitstartet. Für eine externe Datenbank deshalb die folgende Variante mit einem einzelnen Arve-Container verwenden.

Die PostgreSQL-Umgebungswerte richten den mitgelieferten Datenbankcontainer nur bei einem **neuen** Volume ein. Eine spätere Änderung in `.env.docker` benennt keine vorhandene Datenbank um und ändert kein bestehendes Datenbankpasswort.

## Bestehende oder verwaltete Datenbank verwenden

Für eine externe Datenbank reicht ein einzelner Arve-Container. Zuerst das Image aus den Quellen bauen, dann starten:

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

## shadcn lokal mit allen Beispielen starten

Für eine neue lokale Installation mit der Produktionskonfiguration, einer leeren Datenbank und freien Ports 3010, 3022 und 3031 kombinierst du die beiden Compose-Dateien. Verwende eine eigene Projektkennung und die oben beschriebene Umgebung ohne eigenen Erstimport.

```bash
docker compose -p arve-shadcn --env-file .env.docker -f compose.production.yaml -f compose.shadcn.yaml up -d --build --wait
```

Öffne [shadcn](http://127.0.0.1:3010/systems/shadcn). Der Stand vom 13. Dezember 2026 enthält 119 veröffentlichte Seiten, 87 Paketbeispiele und fünf direkte Einbettungen. Die Installation liest die Manifeste aus `./extension-packages`. Das [Beispiel-Image](../../examples/shadcn-examples/Reference.Dockerfile) baut die versionierten Beispiele für Port 3022 und liefert die eigenständigen Proben auf Port 3031 aus. Beide Ports gehören zum selben Container.

Beim Anlegen der mitgelieferten shadcn-Referenz registriert Arve den lokalen Ursprung `http://127.0.0.1:3031` für die fünf Einbettungen von «Form und Ebenen». Ein deaktivierter Eintrag bleibt deaktiviert. Der Seed überschreibt keine bestehenden Seiten. Für einen extern erreichbaren Betrieb müssen die im Browser verwendeten URLs, die erlaubten Ursprünge und die Einbettungsrichtlinie zur eigenen HTTPS-Umgebung passen.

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

Die älteren Einzelpakete `dev.arve.shadcn-examples@1.0.0` (69 shadcn-Beispiele, Port 3022) und `dev.arve.bootstrap-examples@1.0.0` (30 Bootstrap-Beispiele, Port 3023) laufen als separate Container. Der Release-Workflow veröffentlicht sie zusätzlich als `ghcr.io/benjamindamm/arve-shadcn-examples` und `-bootstrap-examples` (sowie auf Docker Hub). Lokal bauen:

```sh
docker compose -f compose.examples.yaml up --build
```

Er dient unter `http://127.0.0.1:3022` und ist **nicht** Teil des Arve-Produktionsdeployments. Im Zielumfeld hostet der Betreiber seine eigene Beispiel-Origin per HTTPS; Manifest-URLs und `frame-ancestors` werden entsprechend ersetzt.

Für die Redaktion und die lokale Referenz ist der Container-Weg praktisch. Für eine Produktionsinstallation ist der statische Weg der Default: Die Beispiele werden einmal gebaut und vom Arve-Container oder einem Static-Host ausgeliefert. Siehe den nächsten Abschnitt.

URL-Embeds brauchen **keinen** Paket-Mount. Die erlaubten Origins werden im CMS unter **Erweiterungen → Erlaubte Beispiel-Origins** gepflegt; die Sperrliste bleibt separat.

## Statische Beispiele im CMS-Betrieb

Die Beispiel-Container sind für den laufenden CMS-Betrieb **nicht zwingend**. Die
shadcn- und Bootstrap-Artefakte können vorab gebaut und vom Arve-Container selbst
ausgeliefert werden:

```sh
# Arve läuft an der Wurzel; Beispiele unter /examples/...
ARVE_BASE_PATH='' npm run build:examples

docker compose --env-file .env.docker \
  -f compose.production.yaml \
  -f compose.static-examples.yaml \
  up -d --build --wait
```

Der Override `compose.static-examples.yaml` ergänzt:

- `ARVE_EXTENSION_PACKAGES=/extension-packages` mit Mount
  `./extension-packages:/extension-packages:ro`
- `ARVE_EXAMPLE_PUBLIC_BASE=http://127.0.0.1:3024/examples` (Produktion: eigene HTTPS-Origin)
- `./.runtime/examples:/usr/share/nginx/html/examples:ro` im getrennten Static-Host

Damit schreibt Arve die Manifest-URLs für Pakete mit `static` auf
`http://127.0.0.1:3024/examples/<paket-id>/<version>/…` um. Ein separater nginx-Dienst liefert die unveränderten Artefakte aus; die CMS-Origin erhält keinen Beispielcode.

Für einen vorhandenen HTTPS-Static-Host statt des lokalen nginx-Dienstes:

```sh
ARVE_EXAMPLE_PUBLIC_BASE=https://examples.firma.example
```

Dann müssen die Artefakte dort unter `<paket-id>/<version>/…` liegen und die
Arve-Origin als Rahmen erlauben. Details und Fehlersuche:
[Statische Beispiel-Container](../contracts/static-example-artifacts.md).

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

Nach Code-Änderungen neu bauen und starten:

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

## Container prüfen

Der separate Container-Workflow baut aus dem Release-Tag und prüft den Erststart vor dem Push. Für einen eigenen Quellbuild dieselben Schritte lokal ausführen:

```sh
docker build -t arve:test .
node scripts/docker-smoke.mjs arve:test
```

Der Smoke-Test startet eine Wegwerf-Datenbank, prüft den Erstaufbau mit shadcn-Referenz und eigenem JSON-Import, Portal, Admin, MCP, Ausführung ohne Root sowie den Erhalt von Seiten und Dateien beim Neustart. Die Testdatenbanken werden danach entfernt.

Optional die Sicherheitsprüfung ausführen:

```sh
node scripts/docker-security.mjs arve:test .runtime/container-security
```

Trivy prüft das Image auf bekannte Betriebssystem- und Paketlücken sowie verdächtige Secrets. **Behebbare HIGH/CRITICAL-Lücken und HIGH/CRITICAL-Secret-Funde blockieren den eigenen Rollout.** Nicht behebbare Funde bleiben im Bericht sichtbar. Ein fehlgeschlagener Scan ist ebenfalls ein Stoppsignal. Der Scanner ist per Digest festgelegt; seine Schwachstellendatenbank wird beim Lauf aktualisiert.

SBOM und Scanbericht entstehen nur beim eigenen Lauf. Versionierte Images werden separat in Docker Hub und GHCR veröffentlicht. SBOM und Sicherheitsbericht werden nicht automatisch an den GitHub-Release angehängt. Diese Prüfungen ersetzen kein vollständiges Sicherheitsaudit oder die Absicherung der eigenen Infrastruktur. Datenbank, Zugangsdaten und eigene Uploads sind nicht Teil des Images.
