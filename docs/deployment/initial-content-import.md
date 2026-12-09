# Eigene Seiten beim ersten Deployment importieren

Über `ARVE_BOOTSTRAP_FILE` lässt sich eine JSON-Datei beim Start in PostgreSQL übernehmen. Arve prüft das Format **vor dem ersten Datenbankzugriff**. Nach dem Import ist die Datenbank der Arbeitsstand; Neustarts setzen die Inhalte nicht zurück.

## Datei vorbereiten und prüfen

Ein vorhandenes Design-System lässt sich mit [system:export aus der Datenbank exportieren](system-export.md).

Das [Formatbeispiel](examples/system.json) verwendet **Format 3** und enthält ein System mit Startseite, Unterseite, Inhaltsblock und externer Quelle. Es benötigt keine UI Contracts. Format 1 und 2 werden weiterhin gelesen; das [Legacy-Beispiel](examples/system-v1.json) zeigt die ältere Ein-System-Form.

```sh
cp docs/deployment/examples/system.json bootstrap/system.json
npm run bootstrap:validate -- bootstrap/system.json
```

Die Prüfung benötigt keine Datenbank. Sie liefert Format, Systemkennungen, Seitenzahl und SHA256-Hash. Fehler enthalten die Fundstelle, etwa `pages.0.title`. Der Prozess endet bei Fehlern mit einem Fehlercode, sodass eine Pipeline vor dem Deployment abbrechen kann.

## Deployment konfigurieren

In `.env.docker`:

```dotenv
ARVE_BOOTSTRAP_FILE=/bootstrap/system.json
ARVE_BOOTSTRAP_DIRECTORY=./bootstrap
ARVE_BOOTSTRAP_REFERENCE=0
```

Compose bindet das Verzeichnis schreibgeschützt unter `/bootstrap` ein. Der Benutzer `node` im Container muss die Datei lesen können. Dateien unter `bootstrap/*.json` werden weder in Git aufgenommen noch in das Image eingebaut. Bei Bedarf kann `ARVE_BOOTSTRAP_DIRECTORY` auf ein von der Pipeline bereitgestelltes Verzeichnis zeigen.

`ARVE_REFERENCE_SYSTEMS=none` richtet nur das eigene System ein; `shadcn`, `bootstrap` oder `both` ergänzen die gewählten Referenzen. Die historische Variable `ARVE_BOOTSTRAP_REFERENCE=0` wirkt nur, solange `ARVE_REFERENCE_SYSTEMS` leer ist. Die Systemkennungen müssen verschieden sein. Wer eine eigene shadcn-Datei importiert, wählt `none` oder eine Liste ohne `shadcn`.

## In der Pipeline

Mit Node.js kann die Prüfung vor dem Image-Build erfolgen. Ist nur Docker verfügbar, das Image aus den Quellen bauen und zur Prüfung verwenden:

```sh
docker build -t arve:local .
docker run --rm --entrypoint node \
  --mount "type=bind,src=$(pwd)/bootstrap,dst=/bootstrap,readonly" \
  arve:local --import tsx scripts/validate-bootstrap.ts /bootstrap/system.json
docker compose --env-file .env.docker -f compose.production.yaml up -d --build --wait
```

Die Validierung braucht weder Datenbankzugang noch `PAYLOAD_SECRET`. Erst der Anwendungsstart benötigt die [Betriebskonfiguration](docker.md). Er prüft die eingebundene Datei erneut und verwendet genau die geprüften Daten im Speicher.

Für einen einzelnen Container ebenfalls die Datei oder ihr Verzeichnis schreibgeschützt einhängen und `ARVE_BOOTSTRAP_FILE` über `--env-file` übergeben. Im lokalen npm-Start kann die Variable direkt auf einen vorhandenen Dateipfad zeigen.

## Was das Format enthält

`format: 1` verwendet Arves vorhandenen Snapshot-Aufbau. `format: 2` ergänzt eine veröffentlichte Modulsektion:

| Feld | Inhalt |
| --- | --- |
| `system` | Name, Slug, Startseiten-Slug und optionale Beschreibung, Theme und Komponentenrelease |
| `pages` | Mindestens eine Seite mit Titel und eindeutigem Slug; Inhalte und Vorlagen entsprechen den CMS-Feldern |
| `implementations` | Optional; Verweise auf Komponentenseiten innerhalb der Datei |
| `media` | Leer oder weggelassen; binäre Uploads sind in diesem Import nicht unterstützt |
| `moduleConfiguration` | Nur `format: 2`: veröffentlichte Modulauswahl mit Revision und Bindungen; der Import legt sie als Entwurf an und veröffentlicht nichts automatisch |

Eltern- und Startseitenbeziehungen verwenden **Slugs statt Datenbank-IDs**. Alle referenzierten Seiten müssen in der Datei stehen; Zyklen und doppelte Kennungen sind ungültig. Die Inhaltsblocktypen, Pflichtfelder und Auswahlwerte werden aus den CMS-Definitionen abgeleitet. Unbekannte Felder, ungültige Rich-Text-Strukturen und unsichere Linkprotokolle werden abgelehnt. Einfache externe Quellenlinks bleiben Links; ihre Inhalte werden nicht heruntergeladen. Modulbindungen, deren Module in der Zielinstallation fehlen, bleiben als nicht ausführbare Bindungen erhalten; bis zur ersten Veröffentlichung der Konfiguration gilt der Legacy-Modus.

Optionale Contracts müssen bereits in der Installation vorhanden sein. Ohne Contract-Verweise ist keine Bibliothek erforderlich. Es werden weder Benutzerkonten noch Sitzungen, Freigaben oder Bearbeitungsverläufe importiert. Höchstgrenzen: 25 MiB pro Datei, 2.000 Seiten und 500 Inhaltsblöcke pro Seite.

## Import und Neustart

1. JSON lesen und vollständig prüfen. Bei ungültigem Format wird noch keine Datenbankverbindung geöffnet und kein Schema angelegt.
2. Einen gemeinsamen Datenbank-Lock belegen. Eine leere Datenbank wird eingerichtet; bestehende Schemata werden nicht automatisch migriert.
3. Die optionale shadcn-Referenz unabhängig einrichten, sofern noch nicht vorhanden.
4. Das eigene System mit seinen Seiten und Beziehungen in einer Transaktion importieren. **Eigene Seiten und Implementierungen beginnen als Entwurf**, auch wenn die Quelldatei einen veröffentlichten Stand enthält.
5. Systemkennung, System-ID, Dateihash, Seitenzahl und Zeitpunkt in derselben Transaktion in `public.arve_bootstrap_imports` speichern. Ein Fehler rollt den gesamten eigenen Import zurück. Vorhandene Systeme bleiben erhalten.
6. Beim nächsten Start den Importnachweis prüfen und vorhandene Inhalte unverändert lassen. Eine andere gültige Datei zur gleichen Systemkennung wird als `sourceChanged: true` gemeldet, nicht angewendet.

Gibt es das Zielsystem bereits ohne passenden Importnachweis oder sind Seitenslugs schon belegt, bricht der Import ab. Ein nachträglich gelöschtes importiertes System wird nicht automatisch neu angelegt. Die Importdatei muss weiterhin lesbar und gültig sein, solange sie in der Umgebung konfiguriert bleibt. Nach erfolgreichem Import kann `ARVE_BOOTSTRAP_FILE` aus der Umgebung entfernt werden.

Aktualisierungen erfolgen anschliessend im CMS oder über einen bewusst ausgeführten Importprozess, nicht durch Austausch der Startdatei. Veröffentlicht wird über den normalen redaktionellen Ablauf. Die Referenz und eigene Systeme werden getrennt importiert: Ein Fehler im eigenen Import verändert keine bereits angelegte Referenz.

## Prüfungen

```sh
npm run check:bootstrap
npm run check:bootstrap:db
npm run check:reference:start
```

Der Datenbanktest benötigt `DATABASE_URI` mit dem Recht zum Anlegen kurzlebiger Testdatenbanken. Er prüft Formatfehler vor Schemaaufbau, Erstimport im Produktionsmodus, Beziehungen, Entwurfsstatus, unveränderte Neustarts nach einer echten redaktionellen Änderung, geänderte Dateien, Kennungskollisionen sowie einen absichtlich ausgelösten Fehler beim Speichern des Importnachweises. Die Testdatenbanken werden anschliessend entfernt. Dieselben Prüfungen sind im GitHub-Workflow für Datenbank- und Freigabechecks eingetragen.

[Docker-Deployment](docker.md) · [Bisheriger Referenzimport](../handbook/reference-template.md)
