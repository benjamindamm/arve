# Ein Design-System als JSON exportieren

Ein Design-System lässt sich in der Admin-Oberfläche oder per Kommandozeile herunterladen. Beide Wege erzeugen dasselbe geprüfte Format für den [JSON-Erstimport](initial-content-import.md). Der Export verändert weder Inhalte noch Versionen in der Quelldatenbank.

## In der Admin-Oberfläche

Unter **Design-Systeme** das gewünschte System öffnen. Im Abschnitt **Als JSON exportieren** den Stand wählen und **JSON herunterladen** anklicken. Standardmässig sind Entwürfe enthalten; alternativ lassen sich nur veröffentlichte Seiten exportieren. Ungespeicherte Änderungen müssen zuerst gespeichert werden.

Autoren und Herausgeber dürfen ihre zugewiesenen Systeme exportieren, Administratoren alle Systeme. Leser erhalten keinen Export. Die Datei heisst nach der Systemkennung, zum Beispiel `shadcn.json`.

## Aus dem lokalen Repository

```sh
npm run system:export -- --system mein-system --out bootstrap/system.json
npm run bootstrap:validate -- bootstrap/system.json
```

`mein-system` ist die Kennung aus der URL, etwa `shadcn`. Die Ausgabedatei muss neu sein. Für einen weiteren Export einen anderen Dateinamen verwenden oder die alte Datei bewusst archivieren. Die Verbindung stammt aus `DATABASE_URI` oder den PostgreSQL-Einzelwerten.

Standard ist `--state latest`: Alle zuletzt gespeicherten Seiten, einschliesslich Entwürfen, werden übernommen. Für ausschliesslich veröffentlichte Inhalte:

```sh
npm run system:export -- --system mein-system --state published --out bootstrap/system-published.json
```

Startseite, Elternseiten und Ziele der Startseitenvorlage müssen im gewählten Stand enthalten sein. Fehlt beispielsweise eine noch unveröffentlichte Zielseite, bricht der Export ab, statt ihre Verknüpfung zu verlieren.

## Aus einer laufenden Docker-Installation

Nach dem Build eines Images mit dem Exportbefehl:

```sh
docker compose --env-file .env.docker -f compose.production.yaml exec arve \
  npm run system:export -- --system mein-system --out /tmp/system.json
docker compose --env-file .env.docker -f compose.production.yaml cp \
  arve:/tmp/system.json ./bootstrap/system.json
```

Der Export verwendet die Datenbankkonfiguration des Containers. Er führt keinen Erstimport aus. Auch hier einen neuen Dateinamen wählen; die Datei enthält den Arbeitsstand des Systems und wird mit restriktiven Dateirechten geschrieben.

## Beim nächsten Deployment verwenden

Die JSON-Datei in das Importverzeichnis der Zielinstallation kopieren. Die folgenden Werte gehören in deren `.env.docker`.

```dotenv
ARVE_BOOTSTRAP_FILE=/bootstrap/system.json
ARVE_REFERENCE_SYSTEMS=none
```

Dann die Zielinstallation mit einer **leeren Datenbank** starten. Mit `ARVE_REFERENCE_SYSTEMS=shadcn` richtest du bei Bedarf die Referenz zusätzlich ein. Das eigene System muss dafür eine andere Kennung haben. Importierte Seiten beginnen als Entwurf und durchlaufen den normalen Veröffentlichungsprozess.

Eine bereits importierte Datenbank wird durch eine neue JSON-Datei beim Neustart nicht aktualisiert oder überschrieben. Der Export ist eine Inhaltsvorlage für eine neue Installation, kein Datenbankbackup oder Updateverfahren.

## Enthaltene Daten und Grenzen

Enthalten sind Systemangaben, Seitenbaum, Inhalte, Vorlagen, externe Quellenlinks, optionale Contract-Verweise und dokumentierte Implementierungen. Datenbank-IDs werden durch Seitenkennungen ersetzt. Benutzerkonten, Versionshistorie und Importnachweise werden nicht exportiert.

Binäre Uploads sind im JSON-Erstimport nicht unterstützt. Der Export bricht bei solchen Abhängigkeiten ab. Optionale Contract-Dateien werden nicht eingebettet; sie müssen in der Zielinstallation in den referenzierten Revisionen vorhanden sein. Nicht transportierbare interne Dokumentverweise werden ebenfalls vom Validator abgelehnt.

Vor dem Schreiben wird dieselbe Formatprüfung wie beim Import ausgeführt. `check:bootstrap:db` prüft zusätzlich den Export eines redaktionell geänderten Systems, den unveränderten Quellstand und den anschliessenden Import in eine andere leere Datenbank.
