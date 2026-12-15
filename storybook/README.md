# Arve mit Storybook

Der [Host](host/Start.mdx) verbindet eigenständige Handbücher über [Storybook Composition](https://storybook.js.org/docs/sharing/storybook-composition). Das erste Handbuch ist [shadcn](systems/shadcn/content/index.md). Es hat fünf Kapitel, 116 Docs-Seiten und 144 native Stories. Ein zweites Storybook dient ausschliesslich dem Integrationstest.

## Lokal lesen und bearbeiten

Im Arve-Repository mit Node ab 22.18 und npm arbeiten. Geprüft unter Linux mit Node 26.15.0 und npm 11.21.3.

```sh
cd storybook
npm ci
npm run dev
```

Öffne [Arve](http://127.0.0.1:6006/) und wähle **shadcn Handbuch öffnen** oder gehe [direkt zu shadcn](http://127.0.0.1:6007/). Der gemeinsame Start wartet auf den Bibliotheksindex. Er beobachtet Markdown und YAML und aktualisiert geänderte Docs. Bei ungültigen Daten steht die betroffene Datei im Terminal. Nach Änderungen an der Kapitelreihenfolge, an der Konfiguration oder an den Quellpaketen neu starten.

Die beiden Prozesse lassen sich getrennt starten. Dann zuerst `npm run dev:shadcn`, danach in einem zweiten Terminal `npm run dev:host`. Der Dateiwächter gehört zum gemeinsamen Start. Alle Befehle auf dieser Seite laufen unter `storybook/`.

Die lokale Installation verwendet [das eigene Lockfile](package-lock.json). Storybook 11.0.6, React 19.3.1 und Vite 8.4.4 bauen die Beispiele aus den versionierten Quellen im selben Repository. Die Root-Abhängigkeiten, Payload, Next.js, Datenbank, MCP und Beispielcontainer werden dafür nicht benötigt. Die bisherigen Arve-Dienste können parallel weiterlaufen.

## Arve-Portal und eigenes Handbuch

[Arve starten](http://127.0.0.1:6206/handbuch/arve/) · [Produktanleitung als Markdown](../docs/arve-handbuch/index.md) · [Abnahme und Grenzen](../docs/arve-storybook-portal.md)

| Aufgabe | Befehl unter `storybook/` | Ergebnis |
|---|---|---|
| Mit Arve entwickeln | `npm run dev:arve` | [Portal](http://127.0.0.1:6006/arve/index.html), [nativer Manager](http://127.0.0.1:6006/) und [Bibliothek](http://127.0.0.1:6007/) |
| Lokale Ausgabe bauen | `npm run build:arve` | `dist/portal` mit dem Einstieg `arve/index.html` und `dist/shadcn` |
| Bauen und lokal ansehen | `npm run preview:arve` | [Portal](http://127.0.0.1:6206/handbuch/arve/) und [Arve-Handbuch](http://127.0.0.1:6206/handbuch/arve/?path=/handbuch) |
| Vorhandene Ausgabe starten | `node scripts/portal.mjs serve` | Lokale Server auf 6206 und 6207 |
| Öffentliche Leseansicht bauen und prüfen | `npm run build:pages` und `npm run check:pages` | `dist/pages/` mit Portal, Composition, Bibliothek und Direktlinks. Benötigt für den Test Playwright Chromium oder `CHROMIUM_PATH`. |
| Composition mit zweiter Bibliothek testen | `npm run test:arve` | Temporäre Testserver auf 6306 bis 6308. Benötigt Playwright Chromium oder `CHROMIUM_PATH`. |

Die [Startseite](portal/Home.jsx) zeigt die Arbeitswege des Teams und das Verzeichnis der erreichbaren Design-Systeme. Über das Logo erreichst du sie von jeder Seite aus. Zum Wechseln des Systems öffnest du auf Desktop und Mobilgeräten das Menü mit den drei Punkten. Das Häkchen markiert das aktive System. Auf der Startseite liegt auch die Suche im Menü. Im Handbuch gibt es dafür die Lupe.

Öffne oben rechts die drei Punkte und wähle **Arve-Handbuch** für die Produktanleitung. Unter [docs/arve-handbuch](../docs/arve-handbuch/) liegt je Seite eine Markdown-Datei. Übernimm den YAML-Kopf einer Anleitung, verwende einen eindeutigen Titel und verlinke andere Kapitel mit ihrem Dateinamen. `index.md` bildet die Übersicht. Dateinamen bestimmen die Direktlinks. Änderungen am Markdown werden bei `dev:arve` neu gebaut. Lade das Portal danach neu. Fehler im Seitenkopf und ungültige Kapitelverweise stoppen den Build.

Die [Leitfäden](../docs/arve-handbuch/wissen/index.md) liegen im Unterordner `wissen/`. Das Feld `parent` verweist relativ zur aktuellen Datei auf eine Übersicht mit kleinerem `order`. Ohne Angabe ist die Handbuchwurzel das Ziel. Für Tabellen steht die Markdown-Syntax von GitHub zur Verfügung. Ein Codeblock mit der Sprache `arve-demo` und einer registrierten Kennung verbindet eine Seite mit einer lokalen Übung. Die [Migrationsübersicht](../docs/arve-handbuch-migration.md) erklärt, welche Inhalte übernommen wurden.

Die [Navigation](portal/index.js) liest Seiten und Stories aus dem jeweiligen `index.json`. Der erste Eintrag dient als Einstieg, „Übersicht“ als Kapitelziel. Die Suche berücksichtigt alle erreichbaren Systeme und das lokale Handbuch. Die Vorschau ergänzt Abschnittstexte und Stichwörter aus dem shadcn-Markdown. Für weitere Referenzen ordnet `ARVE_PORTAL_CONTENT` als JSON-Objekt jeder ID einen geprüften Inhaltsordner zu. Die Suche bietet Abschnittstreffer mit Textauszug, Synonyme sowie Filter für System, Kapitel und Seitentyp.

Die [Manager-Erweiterung](host/.arve/navigation.js) blendet im eingebetteten Host die Sidebar aus und synchronisiert die Auswahl. Auf Docs-Seiten erscheint die native Leiste über **⋯ → Werkzeugleiste zeigen** direkt über dem Inhalt. Nach der [Rückmeldung von Storybook](../docs/arve-storybook-portal.md#werkzeugleiste-nach-einem-update) merkt sich der Tab diese Einstellung. Stories verwenden die regulären Werkzeuge. **⋯ → In Storybook öffnen** zeigt die aktuelle Systemseite mit nativer Navigation. Die regulären Befehle `npm run dev` und `npm run build` verwenden weiterhin `host/.storybook` ohne Arve-Erweiterung. Beide Entwicklungsvarianten belegen dieselben Ports.

Die [öffentliche Demo](https://benjamindamm.github.io/arve/) verwendet einen eigenen [GitHub-Pages-Build](../docs/deployment/github-pages.md). Er bindet das mitgelieferte shadcn-Storybook unter derselben Adresse ein. Mit `--with-legacy` kommen die bestehenden HTML-Seiten und die statischen MCP-Daten aus einem [festen öffentlichen Git-Archiv](../docs/payload-einstieg.md) hinzu. Studio bleibt eine eigene Installation.

Für eigene Veröffentlichungen verwendet `npm run build:arve:release` ausschliesslich die freigegebenen [Referenzen](host/references.mjs). Solange die Liste leer ist, bricht der Befehl ab. Das lokale Portal enthält Entwicklungsadressen und ist nur für die Vorschau vorgesehen.

## Redaktion mit Arve Studio

Unter `storybook/` startet `npm run studio:core` eine eigenständige [lokale Prüfung](http://127.0.0.1:6406/) am Beispiel „Button“. Für Textkorrekturen und Bilder zusätzlich `npm ci --prefix studio/editor` ausführen und dann `npm run studio` verwenden. Die Demo arbeitet auf einer privaten Kopie. Sie benötigt weder Payload noch eine Datenbank oder Git.

- [Einrichtung und Rollen](studio/README.md) für eine eigene Ablage, einen Git-Adapter oder mehrere Systeme
- [Anleitung für die Redaktion](../docs/arve-handbuch/studio.md) für Vergleich, Bilder und Seitenfreigaben
- [Dateiformat](studio/format.md) und [Betrieb](studio/betrieb.md) für externe Beiträge und bestätigte Ausgaben

Mit `ARVE_STUDIO_ORIGIN=http://127.0.0.1:6406 npm run preview:arve` erhält das Portal den Einstieg **⋯ → Änderungen prüfen**. Ohne diese Option bleibt der Portal-Build eigenständig.

## Firmenlogo und Schriftzug ersetzen

Lege eine Datei `brand.json` mit den öffentlichen Bilddateien im eigenen Projekt an. Portal und Studio können dieselbe Datei für alle dokumentierten Design-Systeme verwenden. Ohne Konfiguration erscheint Arve.

```json
{
  "name": "Beispiel Design",
  "shortName": "BD",
  "logo": "zeichen.svg",
  "favicon": "symbol.png"
}
```

Nur `name` ist erforderlich. Er steht auf der Startseite einschliesslich Schaubild, in der Kopfzeile, im Browsertitel und bei der Studio-Anmeldung. Auf kleinen Bildschirmen bis 800 Pixel ersetzt `shortName` den Schriftzug. Für eine Wortbildmarke mit integriertem Text setze `"showName": false` und gib das vollständige Bild als `logo` an. Der Name bleibt für den Browsertitel und für Screenreader erhalten.

- Ohne `logo` erscheint nur der Schriftzug. Ohne `favicon` verwendet der Browser das Logo, sofern vorhanden.
- Bilder liegen relativ zu `brand.json` in diesem Ordner oder darunter. SVG, PNG, WebP und JPEG werden unterstützt. Verwende nur zur Veröffentlichung freigegebene Bilder.
- Das Menü nennt die Produkthilfe bei eigener Marke **Anleitungen**. Die Texte der Anleitungen, Systemnamen und die native Storybook-Oberfläche bleiben unverändert.

Übergib beim Bauen jeweils den absoluten Pfad zur Datei. Diese Befehle laufen im Ordner `storybook/`. Ersetze den Beispielpfad durch deinen eigenen.

```sh
ARVE_BRAND_FILE=/srv/projekt/marke/brand.json npm run build:arve
ARVE_BRAND_FILE=/srv/projekt/marke/brand.json npm run build:studio
```

Das funktioniert auch mit `preview:arve`, `dev:arve`, `build:arve:release`, `build:studio:core` und der Studio-Demo. Baue nach Änderungen beide Oberflächen neu. Die [öffentliche Arve-Demo](../docs/deployment/github-pages.md) lehnt eine gesetzte Variable `ARVE_BRAND_FILE` ab.

## Eine Seite ändern

1. Öffne zum Beispiel [Button](systems/shadcn/content/komponenten/button.md). Prüfe den Seitentyp und den angegebenen [Autoren-Skill](../.agents/skills/README.md).
2. Bearbeite den Fachtext in Markdown. Die Kommentare verknüpfen kanonische Abschnitte, zusätzliche Texte und Proben. Behalte ihre Kennungen wie `<!-- section: example -->` oder `<!-- block: sample-button-example -->` bei.
3. Für andere Beispielparameter bearbeite die [gleichnamige YAML-Datei](systems/shadcn/content/komponenten/button.yaml). Paket, Version, Eintrag und Parameter bleiben explizit. Für Textänderungen genügt die Markdown-Datei.
4. Verlinke eine andere Seite relativ, etwa `[Dialog](dialog.md)`. Ein Ziel wie `#keyboard` verweist auf eine Abschnittskennung. Die Zuordnung zur aktuellen Bibliothek übernimmt die Docs-Ansicht.
5. Prüfe die Seite über Host und System, insbesondere bei schmaler Breite sowie mit Tastatur. Der statische Test ist unten beschrieben.

Im YAML-Kopf stehen die stabile Seitenkennung, der Pfad, die Elternseite, die Reihenfolge, der Seitentyp, die Skill-Bindung und gegebenenfalls Darstellungs-, Such- und Contract-Daten. `skill` und `skillSource` halten die effektive Bindung fest. Beim Verschieben einer Seite die Vererbung und alle internen Links prüfen. Der Build lehnt inkonsistente Zuordnungen ab. Die [Navigation](systems/shadcn/content/navigation.yaml) enthält die Kategorien, Weiterleitungen, weiterführenden Aufgaben und kuratierten Links zu globalen Arve-Leitfäden.

Die [Vorbereitung](scripts/prepare.mjs) erzeugt unter `systems/shadcn/.generated/` die MDX-Bindungen, CSF-Stories und Auslieferungsdateien. Diese Dateien und `dist/` werden bei einem neuen Build ersetzt. Die bearbeitbaren Quellen stehen unter `systems/shadcn/content/`.

## Statisch prüfen

```sh
npm run build
npm run test:build
npm run preview
```

| Ausgabe | Eigener Build | Lokale Adresse |
| --- | --- | --- |
| `dist/host` | `npm run build:host` | [Arve](http://127.0.0.1:6106/handbuch/) |
| `dist/shadcn` | `npm run build:shadcn` | [shadcn](http://127.0.0.1:6107/bibliotheken/shadcn/) |

Der Host benötigt zur Laufzeit die URL der Bibliothek. Sein Build übernimmt keine Systemdateien. Die Vorschau verwendet zwei lokale Origins und gibt den Indexzugriff nur für den lokalen Host frei. Das [Beispiel Button](http://127.0.0.1:6106/handbuch/?path=/docs/shadcn_komponenten-button--handbuch) öffnet die komponierte Ansicht. Unterhalb der Bibliothek führt auch der [bisherige Pfad mit Abschnitt](http://127.0.0.1:6107/bibliotheken/shadcn/systems/shadcn/components/button/#keyboard) zur richtigen Seite. Bei einem späteren Umzug müssen die bisherigen öffentlichen Routen am ursprünglichen Webserver entsprechend zugeordnet werden.

`npm run test:build` vergleicht beide Indizes, die Pfade und die Beispielzuordnungen. Es schreibt die Routen, Verweise, Parameter, Versionen und Stories pro Seite nach `systems/shadcn/.generated/audit.json`. Die reguläre Suche durchsucht Storybook-Einträge. Suchmetadaten aus Arve bleiben in den Quellen erhalten. Die [Suchproben und Grenzen](../openspec/changes/migrate-shadcn-to-storybook/verification.md) dokumentieren das gemessene Verhalten.

## Weitere Systeme und Updates

`npm run build:system -- /pfad/zum/handbuch /pfad/zur/bibliothek.json` baut ein eigenständiges Docs-Storybook nach `dist/systems/<id>`. Das zweite Argument ist bei Systemen ohne Story-Verweise optional. Für die shadcn-spezifischen CSF-Stories bleibt `npm run build:shadcn` vorgesehen.

Eine lokale Referenzliste kann so aussehen.

```json
[
  {"id":"pilot","title":"Pilot","url":"http://127.0.0.1:6507/handbuch","start":"handbuch-start--handbuch"}
]
```

- Ein weiteres Team baut sein eigenes Storybook mit eigenem Framework, eigenen Assets und Styles. Über `ARVE_REFERENCES_FILE` eine absolute JSON-Datei mit einer Liste von [Referenzen](host/references.mjs) einlesen. Pro Eintrag eine eindeutige, dauerhafte `id`, den Anzeigenamen `title` und die Stamm-URL `url` der Bibliothek eintragen. Optional benennt `start` die lokale Docs-ID einer Einstiegsseite aus deren `index.json`. Die Host-Seite stellt dann einen Direktlink bereit. Der gemeinsame lokale Starter startet nur shadcn und den Host.
- Für eine Abnahme die URL auf einen konkreten Build festlegen. Storybook-Version, Git-Stand und Index der Bibliothek erfassen. Für ein Update bei gleichbleibender URL genügt der Austausch der Bibliotheksausgabe. Eine geänderte URL erfordert einen Host-Build. Danach Direktlinks, Suche und Frames prüfen. Bei einem Rückzug den vorherigen Build wieder bereitstellen oder den Verweis entfernen und den Host neu bauen.
- Der normale Build verwendet lokale Vorschauadressen. Für `npm run build:release` und `npm run build:arve:release` gibt es ohne eine separate Liste unter `ARVE_RELEASE_REFERENCES_FILE` keine freigegebenen Ziele. Erst nach Festlegung freigegebener HTTPS-Ziele lässt sich der Host für die Bereitstellung bauen. Die Referenzen ersetzen keine Zugriffskontrollen. Bei getrennten Origins müssen der Indexabruf und das Einbetten der Vorschau für den tatsächlichen Host erlaubt sein. Lokale, Entwurfs- und Testziele bleiben getrennt.
- Die bestehende Arve-Installation und die öffentliche Dokumentation bleiben unverändert. Für einen Rückzug dieser lokalen Variante genügt das Beenden der Storybook-Prozesse.

## Migration und Nachweise

Die ursprüngliche Quelle ist der [Snapshot](../scripts/content/handbook-snapshot.json). [MIGRATION.md](systems/shadcn/content/MIGRATION.md) nennt seine Prüfsumme und dokumentiert die ausgelassenen Alttexte und Darstellungsmarker pro Seite. `npm run migrate` vergleicht den Stand mit der Erstübernahme. Ein Import in einen leeren Vergleichsordner ist mit `npm run migrate -- --write --out <neuer-ordner>` möglich. Der Import überschreibt keine abweichenden Dateien. Ein normaler Build liest den Snapshot nicht.

Die 144 Komponentenszenarien werden aus den [React-Quellen](../examples/shadcn-examples/handbook/) als Stories aufgebaut. Die Docs betten dieselben Stories isoliert ein. Weitere 64 Paketverwendungen und drei HTML-Proben behalten ihre eigene Ausführung und ihre Alternativtexte. Die [Asset-Vorbereitung](scripts/assets.mjs) nutzt die Originalmanifeste, kopiert Schriften und Lizenztexte, erhält die relativen Pfade der Contracts und kontrolliert deren SHA-256-Werte. Sie passt nur Ausgabekopien an. Vor einer öffentlichen Bereitstellung insbesondere die Nutzungsrechte der Schriften und die freigegebenen Zieladressen prüfen.

## Tests

```sh
npm test
npm run build
npm run test:build
npm run build:integration
npx playwright install chromium --only-shell
npm run test:browser
npm run test:pages
npm run test:scenarios
npm run test:interactions
npm run test:originals
```

Die Browsertests starten eigene statische Server. Beende dafür zuvor `npm run preview`. Die Ports 6106 bis 6108, 6117, 6118 und 6120 müssen frei sein. Ein vorhandenes Chromium kann über `CHROMIUM_PATH` angegeben werden.

- `test:browser` prüft die zweite Bibliothek, gleichnamige Buttons, Navigation, Suche, Ausfälle, Downloads und die Pilotseiten. Die synthetische Bibliothek erscheint nur im Integrationsbuild.
- `test:pages` prüft alle Docs und Einbettungen bei 960 und 320 Pixeln. `test:scenarios` vergleicht die Startzustände der nativen Stories mit den zugeordneten Paketversionen.
- `test:interactions` und `test:originals` führen die vorhandenen Bedienungstests gegen die nativen Stories und gegen die ursprünglichen Beispiele aus. Simulierter Touch in Chromium ersetzt keine Prüfung auf realen Geräten.

[OpenSpec](../openspec/changes/migrate-shadcn-to-storybook/proposal.md) · [Abnahme und offene Punkte](../openspec/changes/migrate-shadcn-to-storybook/verification.md)
