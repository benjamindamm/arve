# Arve im eigenen Projekt

Mit `arve` kannst du ein eigenes Handbuch anlegen und ein oder mehrere Storybooks verbinden. Die CLI bringt Portal, Suche, Storybook-Manager und Studio mit. Für den Einstieg genügen Node.js ab 22.18.0 und ein Projekt mit `package.json`. Die [Arve-Referenz](../storybook/README.md) hat eine separate Entwicklungsumgebung.

[Einrichten](#einrichten) · [Nx und Angular](#nx-und-angular) · [Projektdatei](#projektdatei) · [Studio](#studio-einrichten) · [Statische Website](#statische-website) · [Updates](#version-wechseln-und-arve-entfernen)

## Einrichten

Starte im gewünschten Projekt. In einem leeren Ordner legt `npm init -y` ein Manifest an. Der erste Befehl startet den Assistenten aus dem npm-Paket `arve-cli`. Bestätige die Installation im Assistenten. Der zweite Befehl startet die Vorschau über die lokal installierte CLI `arve`. Ist Arve bereits eingerichtet, gehe direkt zum [Versionswechsel](#version-wechseln-und-arve-entfernen).

```sh
npx arve-cli init
npx arve dev
```

Mit `npx arve-cli@0.10.0 init` wählst du beim Einstieg eine bestimmte Version aus. In einem eindeutigen npm-Projekt kann der Assistent die genaue Version als Entwicklungsabhängigkeit eintragen. Bei mehreren Manifesten wähle das Projekt im Dialog oder mit `--root .`. Arbeite danach mit der lokalen CLI. Ohne Registry kannst du das [Paketarchiv](#paketarchiv) installieren.

Heisst dein Projekt in der `package.json` selbst `arve-cli`, verwende beim ersten Start `npx arve-cli@latest init`. So lädt npm den Assistenten aus der Registry. Für eine feste Version bei gleichem Namen installiere zuerst `npm install -D -E arve-cli@0.10.0` und starte dann `npx arve init --no-install`.

1. **Wähle den Einstieg.** Beginne mit Markdown, einem vorhandenen Storybook oder beidem. Für das Handbuch erhältst du einen Systemstart und fünf Kapitel. `starter` ergänzt neutrale Beispiele, darunter Layout-Unterkapitel.
2. **Benenne die Quellen.** Der Titel erscheint in der Navigation. Kennungen sind dauerhaft in Links enthalten. Das Handbuch verwendet die Systemkennung. Eine zusätzliche Bibliothek braucht ihre eigene Kennung.
3. **Prüfe den Plan.** `z` geht einen Schritt zurück, `q` bricht ab. Vor dem Anwenden kannst du Antworten korrigieren. Bestehende Handbücher werden geprüft. Mit `--skills yes` werden die geprüften Autorenanleitungen angelegt. Bei einem lokalen Konflikt bleibt die ganze betroffene Anleitung erhalten.
4. **Öffne die angezeigte Adresse.** Der Standard ist `http://127.0.0.1:6206/`. `npx arve dev --port 0` wählt einen freien Port. Eine Änderung in Markdown oder YAML aktualisiert die Vorschau und die Suche. Starte die CLI nach Änderungen der Projektdatei neu. Strg+C beendet die eigenen Dienste.

### Ohne Dialog

Die folgenden Befehle setzen die lokal installierte CLI voraus. Für ein neues npm-Projekt kannst du sie mit `npm install -D -E arve-cli@0.10.0` installieren.

Mit `--dry-run` prüfst du die geplanten Dateien ohne Schreibzugriff auf das Projekt. `--yes` bestätigt die angegebenen Werte samt Vorgaben. Ohne Terminal brauchst du eine vollständige Auswahl. `--non-interactive` erzwingt diesen Modus auch im Terminal.

```sh
npx arve init --system atelier --title Atelier --content docs/atelier --no-install --dry-run
npx arve init --system atelier --title Atelier --content docs/atelier --no-install --yes
npx arve studio admin validate docs/atelier
npx arve dev
```

Die gleiche Auswahl kannst du wiederholen. Für ein weiteres System wiederhole `init` mit neuer Kennung und eigenen Quellen. Ändere eine bestehende Zuordnung bewusst in `arve.config.ts`. Ein anderes Profil überschreibt kein bestehendes Handbuch.

### Paketarchiv

Lade mit `npm pack arve-cli@0.10.0 --ignore-scripts` das veröffentlichte Archiv herunter oder verwende ein [lokal geprüftes Paketarchiv](releases.md#paket-lokal-prüfen). Übertrage die Datei bei Bedarf ins Zielprojekt und passe den Pfad an. Verwende den vorhandenen Paketmanager. Bei pnpm, Yarn oder uneindeutiger Paketverwaltung installierst du Arve selbst und startest den Assistenten mit `--no-install`.

| Paketverwaltung | Installieren | Assistent |
| --- | --- | --- |
| npm | `npm install -D ./arve-cli-0.10.0.tgz` | `npx arve init --no-install` |
| pnpm | `pnpm add -D ./arve-cli-0.10.0.tgz` | `pnpm exec arve init --no-install` |
| Yarn Plug’n’Play | `yarn add -D arve-cli@file:./arve-cli-0.10.0.tgz` | `yarn arve init --no-install` |

`--help` funktioniert auch pro Befehl. Erfolg liefert Exitcode `0`, falsche Eingaben oder eine unpassende Konfiguration `2`, ein fehlgeschlagener Betrieb `1` und ein abgebrochener Dialog `130`. Bei unterbrochener Einrichtung zuerst die [Hinweise zum Wiederanlauf](../packages/arve-cli/README.md#nach-einem-abbruch) lesen. Das private Verzeichnis `.arve-init` darf nicht ins Repository.

## Nx und Angular

Arve verwendet die Ausgabe des vorhandenen Storybook-Targets. Prüfe zuerst `npx nx show project ui --json` und ersetze `ui`, Target und Ausgabepfad durch die Werte deines Workspaces. Die folgenden Schritte sind eine Alternative zum leeren Handbuch. Das CLI-Paket ist hier schon lokal installiert.

```sh
npx nx build-storybook ui
npx arve init --root . --system atlas --title Atlas --content docs/atlas \
  --profile starter --ref ui --storybook-dir dist/storybook/ui \
  --studio files --no-install --dry-run
npx arve init --root . --system atlas --title Atlas --content docs/atlas \
  --profile starter --ref ui --storybook-dir dist/storybook/ui \
  --studio files --no-install --yes
npx arve dev
```

Der Ordner muss `index.html`, `iframe.html` und `index.json` enthalten. Bei einem durch das Nx-Plugin erkannten Target lag er im Test unter `libs/ui/storybook-static`. Prüfe, dass Nx erzeugte Ordner wie `dist/` und `storybook-static/` bei der Projekterkennung auslässt. Ein darin erzeugtes `project.json` kann sonst ein zweites Projekt vortäuschen. Die CLI ändert weder die Nx-Targets noch die Storybook-Konfiguration.

Für Änderungen an Komponenten starte den vorhandenen Entwicklungsserver in einem eigenen Terminal. Verwende beim Einrichten statt `--storybook-dir …` die Option `--storybook-url http://localhost:6006` oder trage seine tatsächliche Adresse in `arve.config.ts` ein. Eine zusätzliche reine Bibliothek lässt sich so anbinden.

```sh
npx arve init --root . --system live --title Live --storybook-url http://127.0.0.1:6006 --no-install --yes
```

`arve dev` lässt den fremden Server beim Beenden laufen. Fehlt ein lokaler Build vorübergehend, bleiben unabhängige Referenzen erreichbar. Bei einer fest gebundenen Beispielbibliothek benötigt die Prüfung immer eine lesbare Kopie des vereinbarten Index.

## Projektdatei

Die Befehle lesen `arve.config.ts` an der Projektgrenze. `--config pfad/zur/datei.ts` wählt eine andere Datei. Pfade sind relativ zu dieser Datei und bleiben innerhalb des Projekts. Die CLI liest nur `export default` mit statischen Werten. Imports, Funktionen und unbekannte Felder führen zu einer Meldung. Das JSON-Schema liegt im Paket unter `dist/project.schema.json`.

Das folgende Beispiel erweitert die Zuordnung **Atlas** um die Einbettung einer Story der Version `2.1.0`. Verwende die tatsächliche, unveränderliche Version deiner Komponentenbibliothek und ihre IDs aus `index.json`. Ohne eingebettete Beispiele kannst du `library` weglassen.

```ts
export default {
  schemaVersion: 1,
  project: 'atlas',
  basePath: '/handbuch/',
  outDir: 'dist/arve',
  systems: [{
    id: 'atlas',
    title: 'Atlas',
    content: 'docs/atlas',
    studio: 'files',
    storybook: { id: 'ui', dir: 'dist/storybook/ui' },
    library: {
      version: '2.1.0',
      controls: {
        'aktionen-freigabe--bereit': {
          label: ['Jetzt freigeben', 'Weiter'],
          locked: [true, false],
        },
      },
    },
  }],
}
```

| Feld | Verwendung |
| --- | --- |
| `project` | Stabile Projektkennung. Der Assistent verwendet dafür die erste Systemkennung. Dieselbe Kennung gehört in die privaten Einstellungen und die Freigabeliste. |
| `systems` | Pro System `content`, `storybook` oder beides. `studio` ist mit Handbuch wahlweise `off`, `files` oder `git`. Standard ist `off`. |
| `storybook` | Eine eindeutige `id` und genau eines von `dir` oder `url`. Optional öffnet `start` eine bestimmte Docs-ID. Ohne passenden Einstieg verwendet das Portal den ersten verfügbaren Eintrag. |
| `library` | `index` verweist auf den lokalen Index, bei `dir` ist dessen `index.json` voreingestellt. `bindings` kann weitere [Zuordnungen](../storybook/studio/format.md#bilder-und-beispiele) liefern. `controls` legt die auswählbaren Beispielwerte fest. |
| `brandFile` | Optionaler Pfad zu [Name, Logo und Favicon](../storybook/README.md#firmenlogo-und-schriftzug-ersetzen). Portal und Studio verwenden dieselben Angaben. |
| `basePath`, `outDir` | URL-Pfad einschliesslich der Schrägstriche und ein eigener Ausgabeordner. Vorgaben sind `/` und `dist/arve`. |

### Was in der gemeinsamen Ansicht funktioniert

- Handbücher haben eine Volltextsuche bis zum Absatz. Bei Storybooks durchsucht Arve die direkt eingebundenen Indizes. Füge die Bibliotheken eines verschachtelten Hosts einzeln hinzu, wenn du ihre Stories über Arve finden willst.
- Die Referenzkennung gehört zum Direktlink. Zwei Systeme können dieselbe lokale Story-ID haben. **Original öffnen** führt zur jeweiligen eigenständigen Bibliothek. Für eigene Theme-Schalter, zusätzliche globale Werkzeuge oder nicht eindeutig zuordenbare Typinformationen verwende dort die native Ansicht.
- Bei getrennten Adressen muss der Browser den Index lesen dürfen. Erlaube die Portal-Origin in CORS und die vorgesehenen Vorfahren bei der Einbettung. Prüfe auch die Unterpfade. Arve umgeht keine Anmeldeseite oder Einbettungssperre. Probiere den Originalzugang, falls ein Beispiel leer bleibt.
- Prüfe die sichtbare Beschriftung im eingebetteten Beispiel. In der Svelte-5-Probe mit Storybook 10 wirkte `args` beim Text erst nach der Definition von `argTypes: { label: { type: 'string', control: 'text' } }`. Die CLI akzeptiert in der Werteliste ganze Zahlen, Wahrheitswerte und Texte aus lateinischen Grundbuchstaben, Ziffern, Leerzeichen, `_` und `-`.


## Studio einrichten

`studio: 'files'` oder `'git'` hält die Wahl des Adapters fest. Du kannst das Handbuch weiterhin mit `arve dev` lesen. Erst mit einer geschützten Dienstkonfiguration erhält die Redaktion Zugriff. Die [statische Übung](deployment/github-pages.md#studio-im-browser-ausprobieren) zeigt den Ablauf mit Beispieldaten.

### Persönliche Zugänge und Original

Im Beispiel liegt das Projekt unter `/srv/atlas`. Ersetze die Pfade durch deine absoluten Pfade. Der benachbarte Ordner `/srv/privat` gehört dem Dienstkonto. Bei einem bestehenden System sichere zuerst Quellen, Freigaben und private Ablage. Verwende einen neuen Zielordner für das Original.

```sh
mkdir -p -m 700 ../privat ../privat/arbeit
npx arve studio admin validate docs/atlas
npx arve studio admin init docs/atlas ../privat/original
npx arve studio admin key
```

Erzeuge für jede Person einen eigenen Zugang in einem persönlichen Terminal ohne CI oder Umleitung. Übergib `token` nur dieser Person. Speichere in `../privat/konten.json` jeweils nur den zugehörigen `tokenHash`. Die Platzhalter stehen für zwei verschiedene SHA-256-Werte mit je 64 Hexadezimalzeichen. Halte die Kontendatei und die Einstellungen privat.

```json
[
  {"id":"lea","name":"Lea","roles":["author"],"systems":["atlas"],"tokenHash":"<Hash von Lea>"},
  {"id":"tim","name":"Tim","roles":["publisher"],"systems":["atlas"],"tokenHash":"<Hash von Tim>"}
]
```

Die folgende Datei `../privat/studio.json` passt zur Projektdatei oben. Das Beispiel verwendet für die private Vorschau ein separat laufendes Storybook auf `localhost:6006`. Starte es aus dem geprüften Stand. Stelle für eingebettete Bibliotheken einen anderen Hostnamen als für Studio bereit. Ein anderer Port allein trennt keine Cookies.

```json
{
  "project": "atlas",
  "home": "/srv/privat/arbeit",
  "usersFile": "/srv/privat/konten.json",
  "origin": "http://127.0.0.1:6406",
  "port": 6406,
  "portalOrigin": "http://127.0.0.1:6206",
  "editor": false,
  "systems": [{
    "id": "atlas",
    "title": "Atlas",
    "kind": "files",
    "root": "/srv/privat/original",
    "managed": true,
    "library": {
      "ref": "atlas",
      "index": "/srv/atlas/dist/storybook/ui/index.json",
      "version": "2.1.0",
      "url": "http://localhost:6006",
      "controls": {
        "aktionen-freigabe--bereit": {
          "label": ["Jetzt freigeben", "Weiter"],
          "locked": [true, false]
        }
      }
    }
  }]
}
```

`library.ref` bezeichnet das System, hier `atlas`. Die Bibliothekskennung `ui` dient dem Storybook-Direktlink. Index, Zuordnungen, Version und Beispielwerte müssen zum Projekt passen. Ohne Beispielkatalog entfällt `library` in beiden Dateien. Ein reines Handbuch braucht kein laufendes Storybook.

### Von der Änderung zur Freigabe

1. Starte `npx arve studio --settings ../privat/studio.json`. Du kannst den Pfad auch privat über `ARVE_STUDIO_CONFIG` setzen. Der Dienst bindet lokal an Loopback. Für einen Teamzugang beachte die [Betriebshinweise](operations.md).
2. Starte in einem zweiten Terminal `npx arve dev --settings ../privat/studio.json`. Die Portaladresse einschliesslich Port muss `portalOrigin` entsprechen. Öffne unter `http://127.0.0.1:6206/handbuch/` eine Seite des Handbuchs Atlas. Wähle im Menü **Änderungen prüfen** und melde dich mit deinem Schlüssel an.
3. Lege einen Entwurf an und ändere Markdown in der angegebenen Arbeitskopie mit deinem Editor. Öffne den Vergleich erneut. Für bestehende Kopien kannst du [`inputs` mit einer passenden Basis](../storybook/studio/README.md) eintragen. Mit `"editor": true` und einem Neustart steht der eingebaute Editor zur Verfügung.
4. Wähle im Entwurf eine Story und einen erlaubten Wert, etwa **Jetzt freigeben**. Prüfe das sichtbare Beispiel und fordere die Prüfung an. Eine zweite Person vergleicht den Stand und gibt ihn frei. **Übernehmen** schreibt das geprüfte Ergebnis in das verwaltete Original. Der bisherige Projektordner bleibt eine separate Quelle.
5. Beende den Dienst vor Prüfung und Export. Verwende für jeden Export einen neuen, privaten Zielpfad.

```sh
npx arve studio admin check ../privat/studio.json atlas
npx arve studio admin export ../privat/studio.json atlas ../privat/stand-1
```

Zum Export gehören `stand-1/` und der Nachweis `stand-1.arve.json`. Die CLI gibt `stamp`, `receipt` und bei gebundenen Beispielen `catalog` aus. Halte die Werte für die Freigabe fest. Bei einem falschen Stand, offenen Freigaben oder einer veränderten Darstellung prüfe die betroffenen Seiten erneut.

### Mit Git arbeiten

Für den Git-Weg brauchst du Git auf dem Dienstrechner und einen kontrollierten Remote. Wähle `studio: 'git'`, nutze eine eigene private Ablage und ersetze im privaten Systemeintrag `kind`, `root` und `managed` durch die Angaben für den [Git-Adapter](../storybook/studio/README.md). Der übrige Eintrag einschliesslich eines vorhandenen Katalogs bleibt erhalten.

```json
{
  "kind": "git",
  "remote": "/srv/git/atlas.git",
  "prefix": "docs/atlas",
  "target": "main",
  "mode": "proposal"
}
```

Im Vorschlagsmodus legt Studio die geprüfte Änderung zur Integration vor. Der Zielbranch bleibt bis zur Übernahme im Repository unverändert. Prüfe anschliessend den tatsächlichen Zielstand erneut. Für einen HTTPS-Remote, Anbieterprüfung, Sicherung und Wiederanlauf gelten die [Betriebsschritte für Studio](../storybook/studio/betrieb.md). Die CLI bietet die in `npx arve studio admin --help` aufgeführten Aktionen. Für die erweiterten Wartungsbefehle benötigst du den passenden Arve-Quellstand.


## Statische Website

Der Build benötigt eine bewusst zusammengestellte Freigabeliste ausserhalb des Projekts. Sie ist eine Entscheidung der verantwortlichen Person oder eines geschützten CI-Schritts. Speichere sie getrennt von den zu prüfenden Änderungen. Das Paket enthält `dist/release.schema.json` für diese Datei.

Für Atlas trägst du in `../privat/release.json` die Prüfsummen aus dem Export ein. `dir` ist relativ zur Freigabeliste. Ersetze die Beispieladressen durch eure freigegebenen HTTPS-Adressen.

```json
{
  "schemaVersion": 1,
  "project": "atlas",
  "systems": [{
    "id": "atlas",
    "handbook": {
      "id": "atlas",
      "source": "studio",
      "dir": "stand-1",
      "stamp": "<stamp>",
      "receipt": "<receipt>",
      "url": "https://docs.example.org/handbuch/bibliotheken/atlas"
    },
    "storybook": {
      "id": "ui",
      "version": "2.1.0",
      "url": "https://ui.example.org/2.1.0",
      "catalog": "<catalog>"
    }
  }]
}
```

```sh
npx arve build --release ../privat/release.json
```

Du kannst den Pfad auch über `ARVE_RELEASE_FILE` setzen. Stelle den Inhalt von `dist/arve` unter `/handbuch/` bereit. Der Unterordner `bibliotheken/atlas/` gehört zum Handbuch. Das native Storybook stellst du separat unter der versionierten URL bereit. Verwende eine unveränderliche Fassung und prüfe die eingebetteten Beispiele nach dem Bereitstellen. Die CLI führt keinen Upload aus und kann eine spätere Änderung am fremden Server nicht erkennen.

- **Nur Storybook** braucht je System ausschliesslich `id` und `storybook` mit eigener `id`, `version` und `url`. Das Versionssegment muss in der Adresse stehen. `catalog` ist nur bei einem eingebundenen Beispielkatalog zulässig.
- **Nur Handbuch** benötigt `id` und `handbook`. Für das erste Handbuch ohne Studio und ohne Redaktionsköpfe kann eine verantwortliche Person den mit `npx arve studio admin validate docs/atelier` geprüften Bestand ausdrücklich als `source: "baseline"` freigeben. Nutze `dir: "../atlas/docs/atelier"` bei einem Projektordner `atlas` neben `privat`, die tatsächliche System- und Projektkennung `atelier` und den gemeldeten `stamp`. Die URL endet dann bei Standardpfad auf `/bibliotheken/atelier`. `receipt` entfällt. Bei gebundenen Beispielen erhält `validate` zusätzlich eine JSON-Datei mit den privaten `library`-Angaben.
- **Auswahl** umfasst nur die genannten Systeme, jeweils mit allen zugehörigen Referenzen. Entwürfe, private Zugänge, Editor und Studio-Dienst gehören nicht in die Ausgabe. Vorhandene fremde oder nachträglich bearbeitete Ausgaben bleiben geschützt. Für einen neuen Build ein separates Ziel wählen oder die letzte intakte Ausgabe samt `arve-build.json` verwenden.

## Version wechseln und Arve entfernen

Beende die Dienste. Sichere Projektdatei, Quellen, persönliche Anpassungen der Skills, Manifest und Lockfile sowie die [private Ablage und Git-Referenzen](../storybook/studio/betrieb.md). Halte die bisherige Paketversion verfügbar.

### Aktualisieren

Teste die neue Version in einer isolierten Projektkopie. Wechsle in das Paket, dessen `package.json` bereits `arve-cli` enthält. Mit npm genügen diese Schritte. Deine `arve.config.ts` und die Inhalte bleiben erhalten. Du musst `init` nicht erneut ausführen.

```sh
npm install --save-dev --save-exact arve-cli@0.10.0
npx arve --version
npx arve dev
```

Mit pnpm oder Yarn aktualisierst du die Entwicklungsabhängigkeit im selben Paket mit deiner bisherigen Paketverwaltung. Ohne Registry kannst du das [Paketarchiv](#paketarchiv) installieren und direkt die Version prüfen.

Prüfe die Vorschau und bei angebundenen Bibliotheken den nativen Storybook-Build. Übernimm Manifest und Lockfile gemeinsam.

**Mit Studio** prüfst du bei beendetem Dienst die [Freigaben](#studio-einrichten) mit `npx arve studio admin check ../privat/studio.json atlas`. Passe Pfad und Systemkennung an. Eine neue Arve-Versionsnummer allein lässt Seitenfreigaben bestehen. Ändern sich Vorschau oder Abhängigkeiten, prüfe die betroffenen Seiten erneut. Erstelle vor der nächsten Veröffentlichung einen neuen Export. Der Exportnachweis gehört immer zur verwendeten CLI-Version.

Falls du ein **früheres Testarchiv** verwendest, prüfe vor dem Wechsel, ob `@arve/cli` oder `arve` in der `package.json` tatsächlich dieses Archiv bezeichnet. Entferne nur dieses Archiv und installiere danach `arve-cli`. Alle Varianten stellen denselben Befehl `arve` bereit.

### Zurückkehren oder entfernen

Für die Rückkehr stelle die vorherige Paketversion und den dazu passenden geprüften Stand wieder her. Vergleiche die Arbeitskopien vor einer Wiederherstellung mit neueren Änderungen.

Zum Entfernen verwende im npm-Projekt `npm uninstall -D arve-cli`. Markdown, YAML, Bilder, `arve.config.ts` und kopierte Anleitungen bleiben erhalten. Entscheide einzeln über deren weitere Verwendung. Baue das bisherige Storybook wieder über sein eigenes Target.

Die [Abnahmematrix](../openspec/changes/package-arve-cli/acceptance.md) beschreibt die geprüften Varianten und die Grenzen des Versuchs. Für Betriebssysteme, Geräte und beliebige Framework-Versionen ausserhalb der Prüfungen empfehlen wir einen eigenen Test mit dem archivierten Paket.
