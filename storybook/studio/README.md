# Arve Studio

Studio vergleicht Änderungen an Markdown, Beispielen, Bildern und Navigation. Ein kleiner Node-Dienst liest die zugelassenen Quellen und hält Entscheidungen und persönliche Daten in einer privaten Ablage. Das Portal, der native Storybook-Manager und Studio lassen sich unabhängig voneinander betreiben.

[Anleitung für die Redaktion](../../docs/arve-handbuch/freigabe.md) · [Format und Agenten](format.md) · [Betrieb und Wiederanlauf](betrieb.md) · [Prüfbericht](../../openspec/changes/add-arve-studio/verification.md)

## Vergleich und Freigabe

Die Auswahl gehört zur jeweiligen Vorschau. Unten bleiben die Pfeile, die Liste der Änderungen und höchstens eine Hauptaktion. Die Pfeile behalten ihre Position, wenn die Aktion erscheint. Das Ansichtsmenü öffnet einzelne Fassungen und bei Konflikten die gemeinsame Basis. **Werkzeuge** bündelt Bilder, Fragen und Notizen. Die Freigabe erfolgt erst nach der Prüfung des Ergebnisses.

Die [öffentliche Übung](https://benjamindamm.github.io/arve/studio-demo/) verwendet denselben Arbeitsbereich mit erfundenen Daten. [Browserprüfung](tests/browser.mjs) und [Demotest](../tests/showcase.mjs) prüfen die Positionen und den Ablauf einschliesslich kleiner Bildschirme im Hoch- und Querformat.

## Lokale Demo

Unter Linux mit Node ab 22.18 und npm im Repository starten. Die Demo kopiert das shadcn-Handbuch und legt einen Vorschlag für „Button“ und „Abstände und Grössen“ an. Eingriffe in der Demo gelten nur für die Kopie. Der erste Start baut die lokale Beispielbibliothek, falls sie fehlt.

```sh
cd storybook
npm ci
npm run studio:core
```

[Studio öffnen](http://127.0.0.1:6406/). Für die Variante mit Text- und Bildeditor den Dienst beenden und im selben Ordner die folgenden Befehle ausführen.

```sh
npm ci --prefix studio/editor
npm run studio
```

Das optionale Paket hat eine eigene Sperrdatei. Die Oberfläche ohne Editor importiert es nicht. Beide Varianten teilen die Demo unter `~/.local/share/arve-studio/demo`. Mit `STUDIO_HOME` lässt sich ein anderer **eigener, leerer** absoluter Ordner wählen. `STUDIO_PORT` ändert den Dienstport. Der Folgeport ist für die Beispielbibliothek reserviert. Die Demo meldet lokal automatisch ein Testkonto mit umfassenden Rechten an. Sie ist nur für den eigenen Rechner gedacht. Sie darf keine Kundendaten oder fremden Arbeitsbereiche öffnen.

Für den optionalen Einstieg aus dem Portal vor dem Start der Demo in einem zweiten Terminal unter `storybook/` einmal den Portal-Build mit der Studio-Adresse erstellen. Beim Neubau der Bibliothek laufende Vorschauen anschliessend neu laden.

```sh
ARVE_STUDIO_ORIGIN=http://127.0.0.1:6406 npm run preview:arve
```

Auf der [Button-Seite im Portal](http://127.0.0.1:6206/handbuch/arve/?path=/docs/shadcn_komponenten-button--handbuch) führt **⋯ → Änderungen prüfen** zur passenden Prüfung. **Zum Handbuch** öffnet die bekannte Stelle des Originals. Auf kleinen Bildschirmen ist dafür das Buchsymbol vorgesehen. Das Portal ruft den privaten Seitenstatus nur bei eingeschalteter Redaktionsansicht und bestehender Berechtigung ab. Ohne Studio-Adresse enthält die Portalansicht keinen Studio-Einstieg.

Im Studio-Menü mit den drei Punkten findest du **Aktualisieren**, **Design-Systeme** und **Profil und Zugänge**. Für ein [eigenes Logo und einen eigenen Schriftzug](../README.md#firmenlogo-und-schriftzug-ersetzen) gib beim Bauen von Studio und Portal dieselbe Datei über `ARVE_BRAND_FILE` an.

## Den Piloten prüfen

Der Kern lässt sich mit `npm run test:studio:core` auch ohne Editorpaket prüfen. Für alle technischen Studio-Prüfungen im Ordner `storybook/` beide Pakete wie oben installieren. Zusätzlich werden Git und ein lokales Playwright-Chromium benötigt. Bei abweichendem Browserpfad `CHROMIUM_PATH` setzen. Für den Vergleich mit der bestehenden Redaktion werden deren Quelldateien im selben Repository verwendet.

```sh
npm run build:shadcn
npm run build:fixture
npm run test:studio:all
```

Die Tests verwenden temporäre Arbeitsbereiche und lokale Testserver. Sie erstellen Git-Commits nur in temporären Test-Repositories. Der [Prüfbericht](../../openspec/changes/add-arve-studio/verification.md) beschreibt die Abdeckung und die noch ausstehenden Praxistests.

## Eigener Betrieb

Ein Dienst bedient ein Projekt mit mehreren Systemen. Dateien und Git können pro System unterschiedlich gewählt werden. Voraussetzung für diese Anleitung ist ein lokales Linux-Dateisystem mit exklusivem Schreiber, atomarem Umbenennen, symbolischen Links für `current` und `fsync`. Eine Anwendung mit mehreren gleichzeitigen Dienstinstanzen auf einem Netzwerkvolume wurde nicht geprüft.

| Funktion | Ordner als Quelle | Verwaltete Dateien | Git |
| --- | --- | --- | --- |
| Externe Änderung, Vergleich, Gespräch, private Notiz | Ja | Ja | Ja |
| Auswahl und Freigabe | Mit belegter Basis | Mit belegter Basis | Mit gemeinsamer Basis |
| Ergebnis übernehmen | Gesperrt | Atomarer Wechsel von `current` | Separater Vorschlag oder explizit zugelassene direkte Integration |
| Dauerhafter Verlauf | Nein | Nein | Versionen im Repository |
| Im Team speichern | Arbeitsbereich teilen | Arbeitsbereich teilen | Änderungen des Entwurfs auf dessen Branch sichern |
| Text- und Bildeditor | Optional | Optional | Optional |
| Auslieferung | Gesperrt | Optionaler Dienst | Optionaler Dienst nach Integration |

Ein bestehendes fremdes Storybook kann auch nur als Composition-Referenz im [Portal](../README.md) erscheinen. Ohne lokale Quellzuordnung bietet Studio dafür keine Schreibfunktionen.

### 1. Inhalte und Zugriff einrichten

Beispielpfade unter `/srv/arve` durch eigene Pfade ersetzen. Diese Pfade gehören auf den Dienstrechner. Private Ablage, Inhaltsordner, Sicherungen und Zugangsdaten getrennt halten. Nur das Dienstkonto benötigt Zugriff auf die private Ablage. Für externe Autoren gezielt eine Arbeitskopie freigeben. Ein persönlicher Zugangsschlüssel gehört weder in die Konfiguration der Oberfläche noch in Git.

```sh
npm run build:studio:core
node studio/admin.mjs key
node studio/admin.mjs validate /srv/arve/eingang/handbuch
node studio/admin.mjs init /srv/arve/eingang/handbuch /srv/arve/original
```

`key` läuft im persönlichen Terminal und liefert einmalig `token` und `tokenHash`. Jede Person benötigt ein eigenes Paar. Den Schlüssel sicher aushändigen, nur den Hash in der getrennten Kontendatei ablegen. `init` erzeugt ein **neues** verwaltetes Ziel aus einem vertrauenswürdigen Ausgangsbestand. Für einen gewöhnlichen vorhandenen Ordner `init` auslassen und `managed` auf `false` setzen. Eine als geprüft markierte Fremdquelle benötigt weiterhin passende Nachweise.

Beispiel für `/srv/arve/zugang/konten.json`. Den Platzhalter mit dem erzeugten SHA-256-Hash ersetzen. Die Systemkennung `pilot` muss zum Systemstart in den Inhalten passen.

```json
[
  {
    "id": "lea",
    "name": "Lea",
    "roles": ["author", "publisher"],
    "systems": ["pilot"],
    "tokenHash": "<64 Hex-Zeichen>"
  }
]
```

| Rolle | Befugnisse innerhalb der zugelassenen Systeme |
| --- | --- |
| `reader` | Kein Zugriff auf private Entwürfe |
| `author` | Entwürfe anlegen, eigene oder zugewiesene Vorschläge bearbeiten, auswählen, zur Prüfung geben |
| `reviewer` | Zugewiesene Vorschläge vergleichen, auswählen, kommentieren und zur Klärung zurückgeben |
| `publisher` | Entwürfe im System prüfen, fachlich freigeben, übernehmen und bei Anschluss ausliefern |
| `agent` | Beiträge liefern und kommentieren. Auch bei Rollenkombination keine menschliche Prüfung oder Freigabe |
| `admin` | Mit `systems: ["*"]` neue Design-Systeme im Dateimodus anlegen und als berechtigter Betreiber Übertragungen durchführen. Für fachliche Entscheidungen braucht es eine entsprechende weitere Rolle |

Der Eigentümer und berechtigte Herausgeber können Mitarbeitende hinzufügen oder entfernen. Direkter Zugang zu einem Verzeichnis oder Git-Repository ist separat zu regeln. Die Oberfläche kann solche Zugriffe nicht entziehen. Neue Konten erhalten eine neue ID. IDs ausgeschiedener Personen nicht wiederverwenden.

### 2. Dienst starten

Beispiel für `/srv/arve/studio.json`. Die Pfade sind absolut. `home` liegt ausserhalb des Projektrepositories. Die optionale Liste `inputs` enthält ausschliesslich explizit zugeordnete Vorschläge.

```json
{
  "project": "handbuch",
  "home": "/srv/arve/privat",
  "usersFile": "/srv/arve/zugang/konten.json",
  "origin": "http://127.0.0.1:6406",
  "port": 6406,
  "portalOrigin": "http://127.0.0.1:6206",
  "editor": false,
  "shared": false,
  "retention": 30,
  "sessionSeconds": 3600,
  "systems": [
    {
      "id": "pilot",
      "title": "Pilot",
      "kind": "files",
      "root": "/srv/arve/original",
      "managed": true,
      "inputs": []
    }
  ]
}
```

```sh
node studio/start.mjs /srv/arve/studio.json
```

Mit `systems: []` und einer Projektverwaltung kann das erste System über **Weitere Optionen → Design-Systeme → System anlegen** entstehen. **Leere Kapitel** legt den Systemstart und fünf Kapitel an. **Mit Beispielseiten** ergänzt vier Layout-Unterkapitel und fünf Fachseiten. Beide Varianten verwenden die [sechs Übersichtsvorlagen](../../docs/contracts/overview-templates.md). Prüfe die vorgeschlagene Kennung vor dem Anlegen.

Diese Systeme haben ein verwaltetes Original unter `home/projects/<system>`. `shared` beschreibt die tatsächlich gemeinsam erreichbare Ablage. Das Flag richtet keine Dateifreigabe ein. Für den Editor `npm ci --prefix studio/editor`, `npm run build:studio` und `"editor": true` verwenden.

Der Dienst lauscht auf `127.0.0.1`. Bei externem Betrieb einen kontrollierten HTTPS-Proxy einsetzen, den konfigurierten Host beibehalten und Caching für Studio abschalten. Studio und das Portal brauchen für die Statusanzeige dieselbe Site und dürfen verschiedene Origins verwenden. Das Storybook für eingebettete Beispiele braucht **einen anderen Hostnamen** als Studio, passende Frame-Freigaben und CORS für den Index. Die Demo trennt `127.0.0.1` und `localhost`. Browser-Cookies gelten auch über Portgrenzen. Auf dem Studio-Host nur vertrauenswürdige Dienste betreiben.

### 3. Externe Beiträge und Git

Bei einem neuen Dateientwurf zeigt **Zusammenarbeit und Übergabe** den Ordner `home/work/<id>`. Externe Änderungen erfolgen dort. Studio speichert eigene Ergänzungen getrennt und prüft auf konkurrierende Änderungen. Für bestehende Kopien in `inputs` etwa `{"id":"idee","title":"Neue Idee","root":"/srv/arve/idee","base":"/srv/arve/ausgangslage"}` eintragen. Die Basis muss zur Herkunft des Vorschlags passen. Ohne Basis ist die Kopie nur lesbar. Eine spätere Umbenennung der Quelle nicht unter derselben ID als anderen Vorschlag einsetzen.

Ein Git-System ersetzt genau einen Eintrag in `systems`. Nur diese Variante braucht das Programm `git`. Für lokale Tests ist auch ein absoluter Pfad zu einem kontrollierten Bare-Repository möglich.

```json
{
  "id": "pilot",
  "title": "Pilot",
  "kind": "git",
  "remote": "https://git.example.org/team/projekt.git",
  "prefix": "packages/handbuch/content",
  "target": "main",
  "branches": [{"name":"design/beschriftung","title":"Neue Beschriftung für Speichern"}],
  "mode": "proposal",
  "tokenFile": "/srv/arve/zugang/git-token"
}
```

`prefix` ist der relative Inhaltsordner ohne abschliessenden Schrägstrich. `branches` beschränkt externe Beiträge. Eine Zuordnung mit `name` und `title` zeigt der Redaktion eine verständliche Bezeichnung. Eine leere Liste sperrt externe Zuordnungen, ohne Liste werden geeignete sichtbare Branches angeboten. Neue Entwürfe erhalten einen eigenen Branch. **Im Team speichern** sichert den gemeinsamen Vorschlag dort. **Übernehmen** erzeugt die geprüfte Teilauswahl separat auf dem erwarteten Ziel. Der externe Vorschlag bleibt dabei erhalten.

`proposal` wartet auf die externe Integration. `direct` ist nur für ausdrücklich dafür geeignete Ziele ohne Anbieteradapter vorgesehen. Das Repository muss atomare Pushes zulassen. Schreibrechte, Schutzregeln, Vertraulichkeit von Entwurfsbranches, Verbot externer Umschreibungen und Tokenrotation mit dem Betreiber klären. Der Adapter verwendet keine Kunden-Arbeitskopie. Bei HTTPS wird die Blob-Filterung angefordert. Die tatsächliche Datenübertragung hängt vom Server ab.

## Zurück zu reinem Storybook

Den bestätigten Projektstand mit [check und export](betrieb.md) sichern. Aus diesen Quellen das System und den normalen Host ohne Portal und ohne `ARVE_STUDIO_ORIGIN` bauen. Der [native Einstieg](../README.md) bleibt unabhängig von Studio erreichbar. Persönliche Daten und Prüfnachweise verbleiben im geschützten Arbeitsbereich. Ein Storybook-Build allein kann deren Echtheit nicht prüfen. Den Dienst erst nach der Sicherung offener Arbeiten beenden. Eine Umstellung des bisherigen Redaktionssystems oder der öffentlichen Ausgabe erfolgt durch keinen dieser Demo-Schritte.
