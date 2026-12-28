# Abnahme von Arve 0.9.0

**Ziel** ist die Installation im eigenen Projekt. Teams behalten ihr Storybook, ihre Targets, ihre Inhalte und ihre Paketverwaltung. Den Einstieg zeigt die [Anleitung für Teams](../../../docs/cli.md). Die folgenden Ergebnisse beziehen sich auf den [Abnahmeplan](acceptance.md) und das gepackte Archiv. Die [älteren Versuche](compatibility.md) betrafen noch den Quellbetrieb.

## Öffentlicher Paketname

Am 28. Dezember 2026 wurde [`arve-cli@0.9.0`](https://www.npmjs.com/package/arve-cli/v/0.9.0) mit dem Tag `latest` veröffentlicht. Starte im Projektordner mit `npx arve-cli init`. Nach der Installation öffnet `npx arve dev` die Vorschau. Die `package.json` im Projektstamm behält `private: true`.

| Merkmal | Veröffentlichter Stand |
| --- | --- |
| Quellstand | [`cf47d6d6`](https://github.com/benjamindamm/arve/commit/cf47d6d6531358a385949fc2e009cf2ae37142ac) |
| npm-Archiv | `arve-cli-0.9.0.tgz`, 5 848 021 Bytes, 247 Dateien |
| SHA-256 | `8fb506347d3acc9edcf4f69b03a2e7eaa4eba26707251fde7e66978209bd6ee1` |
| Prüfung | [14 erfolgreiche Jobs](https://github.com/benjamindamm/arve/actions/runs/52373058886) und [GitHub Pages](https://github.com/benjamindamm/arve/actions/runs/52373058333) |

Das frühere Testpaket `@arve/cli` erzeugte denselben Dateinamen. Prüfe in einem leeren Verzeichnis den Inhalt und die Prüfsumme der veröffentlichten Version.

```sh
npm pack arve-cli@0.9.0 --ignore-scripts --registry=https://registry.npmjs.org/
tar -xOzf arve-cli-0.9.0.tgz package/package.json
sha256sum arve-cli-0.9.0.tgz
```

Das lokal gebaute Archiv, das in GitHub Actions getestete Paket, der Download aus der npm-Freigabe und der öffentliche Download waren bytegleich. Die erste Veröffentlichung wurde persönlich bei npm bestätigt. Der [Ablauf für weitere Versionen](../../../docs/releases.md#öffentliche-cli) verwendet einen eigenen GitHub-Job. Dieser Job blieb beim ersten Release ausgeschaltet.

- **Installation aus der öffentlichen Registry.** Drei leere Projekte unter Linux arm64 verwendeten Node 22.18.0 mit npm 10.9.3, Node 24.24.0 mit npm 11.21.3 und Node 26.15.0 mit npm 12.2.3. Ohne npm-Anmeldung legte der Assistent sechs Handbuchseiten an. Die Entwicklungsabhängigkeit und das Lockfile enthielten die genaue Version. Alle 247 installierten Dateien stimmten mit dem Archiv überein. Chromium öffnete das Handbuch, Strg+C beendete die Vorschau.
- **Integration mit dem geprüften Archiv.** GitHub Actions prüfte 16 synthetische Projekte, darunter Nx 24.2.1 mit Angular 22.3.4 und Storybook 11.1.1. Die Composition-Tests liefen in Chromium, Firefox und WebKit. Chromium prüfte zusätzlich einen echten Git-Konflikt in Studio und den statischen Export.
- **Wechsel vom Testarchiv `arve`.** Bei `empty` mit sechs und `starter` mit 15 Seiten blieben eigene Textänderungen, Konfiguration, Hinweise in `navigation.yaml` und die Prüfsumme der Quelle erhalten. Ein erneuter Aufruf von `init` meldete keine Änderungen.

## Vorheriger Versuch mit `arve`

Der [Prüflauf für `arve`](https://github.com/benjamindamm/arve/actions/runs/52370372666) bestand. npm lehnte den Namen wegen Ähnlichkeit zu bestehenden Paketen ab. Eine leere Suche in der Registry genügt deshalb nicht als Nachweis der Verfügbarkeit.

Der lokale Probelauf mit `arve` verwendete eine isolierte Registry. Die Installation in einem Projekt und im Workspace bestand unter Node 22.18.0 und 24.24.0. Ein Test mit Nx 24.2.1, Angular 22.3.4 und Storybook 11.1.1 prüfte den nativen Build vor und nach der Installation, die unveränderten Targets, Controls, Actions und das Beenden der Dienste. Die mitgelieferte Anleitung führte durch die Einrichtung mit Angular, die Studio-Prüfung und den statischen Export. Das Ergebnis bestätigt keine Berechtigung für einen öffentlichen Upload.

## Prüfstand vor der Umbenennung vom 28. Dezember 2026

Der [Testlauf auf GitHub](https://github.com/benjamindamm/arve/actions/runs/52355491796) prüfte den ursprünglichen Namen und bestätigte die folgende Prüfsumme auch in einem sauberen Checkout. Für das veröffentlichte Paket gilt die [Prüfsumme im ersten Abschnitt](#öffentlicher-paketname).

| Merkmal | Geprüfter Stand |
| --- | --- |
| Basis | `833689d96460440ff901f7a2216a9919bcbcce72` und lokale Änderungen an Suche, Fokus und Bibliothekswechsel. Das Inventar meldet `modified: true`. |
| Paket | `@arve/cli@0.9.0`, `arve-cli-0.9.0.tgz`, 5 847 621 Bytes, 247 Dateien |
| SHA-256 des npm-Archivs | `86f8158c499aac84e1d6ac2e4cf11c2f6ad58bf6a198ccbd61b0d35235b9bd5d` |
| Umgebung | Linux arm64. Node 24.24.0 mit npm 11.21.3 für Paket, Anwendung, Storybooks und Browser. Zusätzlich Node 22.18.0 mit npm 10.9.3 für Einrichtung, Dienste und Studio. |
| Browser | Playwright 1.58.2 mit Chromium 145.0.7632.0, Firefox 146.0.1 und WebKit 26.0 |
| Herkunft | Eigener Code, Handbuch und Anleitungen unter [MIT](../../../LICENSE). Fremdhinweise im Archiv unter `dist/THIRD_PARTY_NOTICES.txt` und beim Icon-Bestand. |

Der [CLI-Workflow](../../../.github/workflows/cli.yml) bündelt das Programm einmal. Alle folgenden Jobs bekommen das Archiv, das Inventar, die Prüfsummen und `checks.tar.gz` mit isolierten Testprojekten. Die Arbeitsschritte liefen lokal mit `CI=1`. Die Tests der Installation benötigten keinen Arve-Checkout, kein globales Arve und keine Firmenquellen. Eine lokale Registry lieferte das Archiv bei der ersten Einrichtung per `npx`. Für Bibliotheken und Werkzeuge wurden deren reguläre Paketquellen verwendet. Eine zweite Paketierung aus einer separaten Kopie ohne lokale Zusatzprojekte erzeugte dieselben Bytes.

Zur Wiederholung zuerst [das Paket prüfen](../../../docs/releases.md#paket-lokal-prüfen), dann in einem neuen Verzeichnis die vier Dateien aus `.runtime/cli-check/` ablegen. Die Umgebung braucht Git für die lokalen Test-Remotes und Python 3 für den Terminaltest. Der folgende Auszug zeigt die Schritte der Jobs. Für die gesamte Matrix die Varianten im Workflow verwenden.

```sh
sha256sum -c package.sha256
tar xzf checks.tar.gz
CLI="$PWD/arve-cli-0.9.0.tgz"
node installation.mjs "$CLI"
node lifecycle.mjs "$CLI"
node studio.mjs "$CLI"
npm install --no-audit --no-fund --ignore-scripts --no-save playwright@1.58.2
npx playwright install chromium
node matrix.mjs "$CLI" samples angular angularCurrent angular10 angularWebpack angularCurrentPlugin
node static.mjs "$CLI" samples/angular
node guide.mjs "$CLI" samples/angular
```

## Einrichtung und Betrieb

- **A · Leeres npm-Projekt.** Der Assistent erzeugte `arve.config.ts` sowie Systemstart und fünf Kapitel mit dem vorhandenen Generator. `empty` und `starter` liefen parallel in getrennten Projekten mit schreibgeschütztem Paket, eigener Marke und den Hinweisen in `navigation.yaml`. Ohne Skills entstand kein `.agents`. Die ausdrücklich freigegebene Ausgangsfassung liess sich ohne Studio und Git bauen.
- **B · Bestehender Workspace.** React 19.3.1, Vite 8.4.4 und Storybook 11.0.6 unter `Büro West/packages/ui`. Die Installation traf das ausgewählte Manifest. Eine lokal geänderte Anleitung blieb erhalten. Native Skripte, bisherige Auflösungen und Storybook-Index blieben gleich. Die Wiederholung ergab keine weiteren Änderungen.
- **G · Andere Paketmanager.** Vue 3.5.47 im pnpm-Workspace mit pnpm 12.29.0 sowie Web Components mit Lit 3.3.3 unter Yarn 4.19.0 Plug’n’Play, jeweils Storybook 11.0.5. Manuelle Installation und `init --no-install` funktionierten mit den jeweiligen Werkzeugen. Der Test prüfte native Builds, Start und Beendigung, ohne die Projektregeln für Skripte, Paketalter oder Linker zu ändern.
- **K · Laufende Dienste.** Geänderte Markdown-Absätze wurden per Suche und Direktlink sichtbar. Ein belegter Port führte zum Abbruch. Beim Abbruch während des Aufbaus blieb kein eigener Server aktiv. Fremde Prozesse und eigenständig gestartete Storybooks liefen weiter. Ein fehlender, später verfügbarer und wieder entfernter lokaler Build beeinträchtigte die übrigen Referenzen nicht.

Der Terminaltest lief ohne Farbe bei 38 Spalten. Er prüfte Eingabefehler, Rücksprung, Abbruch, Plan und Bestätigung sowie die Übereinstimmung mit Aufrufparametern. Ein Probelauf schrieb nichts ins Projekt. Die Tests deckten die Exitcodes `0`, `1`, `2` und `130`, fehlende Angaben, unbekannte Optionen, mehrdeutige Projekte, dynamische Ausdrücke, kollidierende Pfade und Verknüpfungen ab. Bei Installationsfehler, Prozessabbruch und gleichzeitiger externer Änderung blieb die fremde Fassung erhalten. Ein unterbrochener Lauf wurde erkannt. Die [Schritte zum Wiederanlauf](../../../packages/arve-cli/README.md#nach-einem-abbruch) erklären den Abgleich mit `.arve-init`.

## Nx und Angular

Die folgenden Varianten sind synthetische Workspaces. Vor und nach der Einrichtung wurden Anwendung, Story-Typen und Storybook mit den vorhandenen Werkzeugen geprüft. Der Test vergleicht Konfiguration, Targets, Auflösungen und Einträge im Index. Er öffnet den lokalen Ausgabeordner in Chromium, ändert `label`, sperrt und entsperrt den Button und prüft die Zustandsänderung und die Action. Für die drei Varianten mit Nx 24.1.1 prüft er das zusätzlich am laufenden Storybook-Server. Arve fügt kein Nx-Plugin hinzu.

| Fall | Nx | Angular | Storybook | Ausgangslage und Ergebnis |
| --- | --- | --- | --- | --- |
| C | 24.1.1 | 22.3.3 | 11.0.6 | Angular-Vite mit eigenen Targets. Eine Änderung am Komponentencode wurde im geöffneten Beispiel sichtbar. |
| C | 24.1.1 | 22.3.3 | 11.0.6 | Angular-Webpack mit eigenen Targets. Build und laufende Bibliothek bedienbar. |
| D | 24.1.1 | 22.3.3 | 10.6.10 | Webpack mit vorhandenem `@nx/storybook/plugin`. Automatisch erkannte Targets und native Builds blieben erhalten. |
| C erweitert | 24.2.1 | 22.3.4 | 11.1.1 | Angular-Vite. Die automatische Typinformation `WritableSignal<boolean>` war erreichbar. |
| D erweitert | 24.2.1 | 22.3.4 | 11.1.1 | Angular-Webpack mit vorhandenem Nx-Plugin. Konfiguration blieb gleich. Controls und Action im Portal bedienbar. |

Bei Webpack entfernte npm den bereits als `extraneous` markierten Lockfile-Eintrag `node_modules/webpack-merge`. Keine vom Projekt benötigte Auflösung änderte sich. Der Vergleich unterscheidet diese Bereinigung von einer Änderung im Abhängigkeitsgraphen. Die erneute Ausführung hinterliess keinen weiteren Unterschied.

Für die lokale Übergabe wurde die Variante mit Nx 24.2.1 und Angular-Vite als eigenständiges Beispiel gepackt. Das ZIP enthält dieselbe CLI-Datei wie das geprüfte npm-Archiv. Nach dem Entpacken liefen `npm ci`, `npm run build:stories`, `npm run check:ui` und `npm run build`. Das Startprofil ergab 15 Seiten mit zehn ausdrücklich zugeordneten Übersichtsvorlagen. `init --dry-run` meldete keine Änderungen. In der geöffneten Ausgabe waren die fünf Kapitel, die Angular-Docs, Controls und Actions sowie die Navigation bei 390 Pixeln erreichbar.

## Composition und Suche

| Fall | Eingabe | Beobachtung |
| --- | --- | --- |
| E | Dieselbe Story und Docs in Angular mit Storybook 10 und 11. Zuerst einen Index zurückhalten, in der anderen Bibliothek `Anfrage senden` eintragen, dann Referenz und Ansicht wechseln. | Die Anzeige folgte der richtigen Referenz. Die zweite erhielt keine fremden `args`. Verlauf und Neuladen erreichten die erwartete Ansicht. Zwei weitere Handbücher blieben nutzbar. |
| H | React 18.3.1 unter Webpack 5 und React 19.3.1, Next.js 16.5.1, Vue, Lit, Svelte und HTML unter Vite. Jeweils nach `Freigabe bereit` suchen, Beschriftung ändern, Button bedienen und Original öffnen. | Der neue Text und die ausgelöste Zustandsänderung waren sichtbar. Das Original zeigte seinen eigenen Startwert. Die Komponenten liefen in ihren jeweiligen Renderern. |
| I | HTML mit Storybook 8.6.14 ohne Docs, React 18.3.1 mit 9.1.21 und 10.6.10 samt Autodocs und benannter MDX-Seite, Angular mit eigener Farbwelt. | Die Suche öffnete Story und MDX einzeln. Die konfigurierte Startseite, der Verlauf und die Nachtansicht im nativen Storybook funktionierten. Der reine Katalog brauchte keine Docs-Startseite. |
| I · Svelte | Svelte 5.61.1 mit 10.6.10 und 11.0.6. Eine URL mit `args=label:Eigenes+Beispiel` an beide Varianten von Storybook 10 senden. | Ohne Angabe des Texttyps blieb `Svelte starten` stehen. Mit `argTypes.label.type = 'string'` war `Eigenes Beispiel` sichtbar. Das ist ein Unterschied im ursprünglichen Renderer. Die [Anleitung](../../../docs/cli.md#was-in-der-gemeinsamen-ansicht-funktioniert) nennt die Einstellung. |
| J | `atlas` und `see` mit gleichnamigen Abschnitten unter zwei Pfaden derselben Origin. Einen Absatz nur in Atlas ändern. Über Treffer, Links, Zurück und Vorwärts wechseln und den Direktlink neu öffnen. | Referenz, sichtbarer Inhalt, Fokus und Originalzugang stimmten. Im zusätzlichen verschachtelten Host wurde nur der direkt gewählte Index durchsucht. |

Die Kombination aus gleicher ID, verzögertem Nachbarn, Controls, Navigation und Abschnittsfokus sowie der Vergleich der Renderer liefen in allen drei Browsern. Für die vollständige Wiederholung ergänzen die [synthetischen Projekte](../../../packages/arve-cli/tests/fixtures) die fünf Nx-Varianten um folgende elf Builds.

| Auswahl in `matrix.mjs` | Storybook | Builder und Bibliothek |
| --- | --- | --- |
| `react`, `next` | 11.0.6 | Vite 8.4.4 mit React 19.3.1, einmal mit Next.js 16.5.1 |
| `webpack` | 11.0.6 | Webpack 5 mit React 18.3.1 |
| `react9`, `react10` | 9.1.21, 10.6.10 | Vite 7.3.8 mit React 18.3.1 |
| `html` | 8.6.14 | Vite 5.4.21 mit HTML |
| `vue`, `web` | 11.0.5 | Vite 8.4.2 mit Vue 3.5.47 oder Lit 3.3.3 |
| `svelteUntyped`, `svelte`, `svelte11` | 10.6.10, 10.6.10, 11.0.6 | Vite 7.3.8 mit Svelte 5.61.1 |

Nach dem Nx-Durchlauf können die übrigen Builds im selben Verzeichnis ergänzt werden. Der Next.js-Versuch prüft die Storybook-Integration. Nur bei Angular gehört auch eine eigenständige Anwendung zum Test.

```sh
node matrix.mjs "$CLI" samples react react9 react10 html webpack vue web next svelteUntyped svelte svelte11
npx playwright install firefox webkit
node composition.mjs "$CLI" samples chromium
node composition.mjs "$CLI" samples firefox
node composition.mjs "$CLI" samples webkit
```

Die folgenden Störfälle sind zusätzliche Chromium-Tests.

- Fehlende Zugriffsrechte, HTTP 401, 403, 404 und 503, HTML statt JSON, fehlendes CORS, ungültige IDs, leere Indizes und ein entfernter Start lieferten Hinweise pro Referenz. Die fremde Antwort erschien nicht als Meldung. Eine per `frame-ancestors` gesperrte Vorschau blieb gesperrt. Der Originalzugang funktionierte.
- Bei einer späten Antwort aus einer inaktiven Vorschau blieb die zuletzt gewählte Referenz aktiv. Bei zwei verschiedenen Typdateien desselben Namens lieferte der gemeinsame Manager keine ungeprüfte Typdatei aus. Die beiden Originale blieben eindeutig erreichbar.
- Storybook meldete bei einzelnen Direktaufrufen im inaktiven Frame eine fehlende Story. Der absichtlich beschädigte Index löste zusätzlich die native Diagnose `Composition: Missing stories.json version` aus. Diese Beobachtungen sind im Test separat ausgewiesen. Für die sichtbare Auswahl werden Adresse, Text und Interaktion geprüft.

Beim Testen traten zwei zeitabhängige Probleme auf. WebKit ignorierte gelegentlich den Fokus im soeben eingeblendeten Dokument. Der Sprung wartet jetzt auf die sichtbare Vorschau und wiederholt die Übergabe nur kurz, solange kein anderes Element den Fokus hat. Sechs neue WebKit-Tabs mit jeweils mehreren Wechseln bestanden die Wiederholung. Ausserdem konnte bei einer Markdown-Änderung zwischen dem Abruf von HTML und Daten der bisherige Dateiname entfallen. Der Entwicklungsserver liefert die aktuellen Daten unter einer festen Adresse mit `no-store` und hält bereits geöffnete Dateien bis zum Übertragungsende fest. Der Test hält die Anfragen für Portal, Manager und Handbuch über einen Quellenwechsel hinweg zurück. Statische Dateien behalten ihre inhaltsabhängigen Namen.

Beim [ersten Pages-Lauf](https://github.com/benjamindamm/arve/actions/runs/52341436342) verlor das Menü nach einem Neuladen den Fokus. Der Abschnitt aus der Suche konnte ihn nachträglich übernehmen. Jetzt wartet Arve beim Wechsel von einer Story zurück zur Dokumentation auf die neue Seite. Wenn jemand inzwischen das Menü bedient, scrollt die Vorschau zum gewünschten Abschnitt und lässt den Fokus im Menü. Der [Portaltest](../../../storybook/tests/portal.mjs) prüft den Suchsprung vor und nach dem Neuladen. Eine weitere Prüfung hält den Sprung bis zur ersten Pfeiltaste zurück und kontrolliert dann die zweite Pfeiltaste im Menü.

Nach dem [ersten erfolgreichen Deployment](https://github.com/benjamindamm/arve/actions/runs/52345768130) zeigten die installierten Testprojekte noch zwei Probleme.

- Nach einer Markdown-Änderung konnte Storybook während des Starts die alte Seite über einen neuen Suchtreffer legen. Arve prüft die erste Rückmeldung und sendet die letzte Auswahl bei einer Abweichung einmal erneut. Der [Composition-Test](../../../packages/arve-cli/tests/composition.mjs) stellt diesen Ablauf gezielt nach und prüft den Fokus sowie Zurück und Vorwärts. Bei der Fokusübergabe findet Arve die Vorschau über ihr registriertes Fenster. Sie darf auf einem anderen Server liegen.
- Beim schnellen Wechsel zwischen Storybooks mit gleicher Story-ID konnte die Vorschau die vorigen Controls samt URL zurückschreiben. Arve aktualisiert einen bereits geladenen Frame erst, wenn die Storybook-API den neuen Pfad bestätigt. Vier WebKit-Durchläufe mit Storybook 10 und 11 prüften die unabhängigen Beschriftungen, den Wechsel zur Dokumentation und den Verlauf.

## Studio und Veröffentlichung eines Handbuchs

**F · Dateien.** Das installierte Studio erhielt eine getrennte private Konfiguration mit persönlichen Testkonten und einer eigenen Ablage. Falsches Projekt, fehlende Ablage, unzulässige Hostnamen und fehlende Berechtigungen wurden abgewiesen. Ein externer Markdown-Entwurf mit Angular-Beispiel wurde ohne Editor verglichen. Fehlerhafte Story-ID, Version und Parameter wurden zurückgewiesen. Nach einem Neustart gab eine zweite Person die Seite frei und übernahm sie in den verwalteten Stand. Die Tests prüfen Freigabe, Übernahme, Nachweis und Export getrennt.

**F · Git.** Zwei lokale Branches änderten dieselbe Stelle. Git meldete im isolierten Testrepository einen echten Konflikt (`UU`). Nach Abbruch dieses Kontrollversuchs zeigte das installierte Studio in Chromium Original, ankommende Änderung und gemeinsame Basis. Die Auswahl wurde geprüft, freigegeben und als Vorschlag integriert. Der Ergebnisbranch enthielt die gewählte Fassung. Beide Ausgangsreferenzen und das fremde Arbeitsverzeichnis blieben erhalten. Auch der optionale Editor wurde mit dem Paket gestartet.

**Leseseite.** Die Tests öffneten den freigegebenen Stand unter `/handbuch/` mit gestopptem Studio. Playwright leitete getrennte HTTPS-Adressen auf lokale Testserver. Geprüft wurden Logo, Suche bis zum Absatz, Direktlink, Neuladen, Original und der Angular-Button mit freigegebener Beschriftung. Die Prüfung über sämtliche 180 Dateien suchte nach eindeutigen Markern für Entwurf, privates Bild, Notiz, Zugang und interne Pfade. Geänderte Quellen, manipulierte Nachweise, fehlende Referenzen und unzulässige URLs verhinderten den neuen Build. Die letzte gültige Ausgabe blieb unverändert.

**Update und Rückkehr.** Eine lokale Folgeversion mit geänderter Darstellung verwarf den bisherigen Nachweis. Das ursprüngliche Paket konnte den zugehörigen Stand wieder prüfen. Nach dem Entfernen blieben eigene Inhalte und die lokal geänderte Anleitung erhalten. In Angular und React funktionierten die nativen Builds weiterhin.

## Statische Studio-Demo

Die [öffentliche Übung](../../../docs/deployment/github-pages.md#studio-im-browser-ausprobieren) ist eine eigene Seite unter `/arve/studio-demo/`. Sie verwendet den vorhandenen Studio-Arbeitsbereich, die Vorschau und die Entscheidungsdialoge. Beim Bau erzeugt [ein synthetisches Beispiel](../../../storybook/studio/showcase/fixture.mjs) mit der Studio-Logik die möglichen Fassungen von Text und Dialog. Im Browser ersetzt ein lokaler Adapter den Dienst. Die Übung hat weder Git-Zugriff noch einen Editor und gehört nicht zur Ausgabe eines Kundenprojekts.

Der [Browser-Test](../../../storybook/tests/showcase.mjs) prüft Ausgangsfassung, offene Entscheidungen, Ablehnen, Übernehmen, einen bedienbaren Dialog, Freigabe mit Bestätigung, Abschluss und Neustart. Er verwirft unerwartete Anfragen und prüft Cookies sowie lokalen und sitzungsbezogenen Speicher. Das Zurücksetzen und das Neuladen entfernen die Auswahl. Die mobile Ansicht wurde bei 320 und 390 Pixeln geprüft. Zwei ungenaue zugängliche Namen wurden korrigiert. Die ergänzende axe-Prüfung von 24 Ansichten und eingebetteten Dokumenten bei 1440 und 320 Pixeln fand danach keine Verstösse gegen die geprüften Regeln.

Bei 320 × 568 Pixeln schnitt die erste Fassung beide Texte ab. Jetzt sitzt die Wahl der Fassung direkt bei der jeweiligen Vorschau. Unten bleiben die Navigation, die Änderungsliste und eine Hauptaktion. Auf kleinen Displays kürzt Studio die sichtbare Beschriftung. Der vollständige zugängliche Name bleibt erhalten. Die [Prüfung der Bedienelemente](../../../storybook/studio/tests/controls.mjs) erkennt Überlappungen, abgeschnittene Beschriftungen und verschobene Navigationspfeile.

Die Prüfung von Vergleich, Beispiel, Freigabe und Neustart umfasste in Chromium, Firefox und WebKit jeweils zwölf Fenstergrössen. Bei 320 × 568, 360 × 640, 375 × 667, 390 × 844, 430 × 320, 480 × 320, 568 × 320, 667 × 375, 768 × 1024 und 844 × 390 Pixeln kamen simulierte Touch-Eingaben zum Einsatz, bei 1366 × 768 und 1440 × 920 Pixeln die Maus.

Der lokale GitHub-Pages-Build mit geprüftem Archiv entstand aus dem Storybook-Projekt ohne den optionalen Editor und ohne installierte Prüfwerkzeuge im Projektstamm. `npm run check:pages -- --with-legacy` bestätigte 169 Direktlinks, Suche, Sprungziel, Toolbar, Composition, Code und Download, interaktive Beispielaktion, Add-ons und Studio-Anleitung. Der Test leitet die öffentliche Adresse auf die lokale Ausgabe. Die laufende Vorschau verwendet für die Bibliothek die eigene lokale Adresse.

## Lieferumfang und Release-Probe

- `npm run stage:cli` und `npm run test:cli:unit` prüften Paket, Ressourcen, Pfadgrenzen, statisches Projektmodell, Schreibplan und Build. Die 13 Tests bestanden. Das Archiv enthält 15 Autoren-Skills mit insgesamt 48 Markdown-Dateien. Die Installation übernimmt sie nur auf Wunsch. Ein fehlender Programmeinstieg und eine zusätzliche private Datei verhinderten das Packen.
- `guide.mjs` las die mitgelieferte Anleitung aus dem installierten Paket. Der Test benutzte die Befehle und Einstellungen für ein leeres Handbuch, den Ausgangsstand ohne Studio, Angular, eine laufende Bibliothek, den privaten Dienst, Freigabe, Export und die getrennte Freigabeliste. Zugangswerte, Ordner und Adressen stammten aus dem isolierten Test. Der gesonderte Terminaltest prüfte die Ausgabe eines persönlichen Zugangs ohne Protokollierung des Schlüssels.
- `npm test` und `npm run check:archive` im Projektstamm deckten gemeinsame Typen, Connector und MCP ab. Der Vergleich mit dem unveränderten öffentlichen Archiv umfasste 898 Lesevorgänge. Die [Produktprüfungen](../../../storybook/README.md#tests) liefen getrennt. Die eigenständige und die eingebettete Referenz behielten die zehn Übersichten, 69 Komponentenvorschauen und 28 Abläufe. Im Portal wurden 33 eigene Handbuchseiten bei 320 Pixeln sowie die Übungen geprüft.
- In einer getrennten Kopie bestanden 43 Storybook-Tests, zehn Prüfungen des Studio-Kerns ohne Editor und 58 Studio-Tests. Der Teamtest verwendete bei beiden Adaptern jeweils zwei Bibliotheken und drei persönliche Testkonten. Die Studio-Prüfung zur Barrierefreiheit meldete in 17 untersuchten Ansichten keine automatisiert erkannten Probleme. Die Sichtbarkeitsprüfung untersuchte zusätzlich 156 Dateien eines eigenen Studio-Exports.
- Der Test der Referenz prüfte 116 Docs, 211 Beispiele und 144 Quelltexte ohne Fehler. Alle 144 Vergleiche der Startansicht stimmten mit der Vorlage überein. Die Interaktionstests bestanden für 96 Stories.
- `actionlint` prüfte die geänderten Workflows. Die [Versandprobe](../../../scripts/release-artifacts.test.mjs) verband die CLI, `@benjamindamm/arve-mcp@0.9.0`, Website, Versionshinweise und die lokale Basisrevision über Prüfsummen. Sie prüfte beide Archive mit simulierten Registry-Antworten und `npm publish --dry-run --offline`. Falsche Ziele, vertauschte Archive, belegte Version, fehlende Zustimmung, fehlende OIDC-Umgebung und abweichende Prüfsummen blockierten den Versand. Die Basisrevision diente allein der lokalen Probe.

## Grenzen und nächster Release-Schritt

Die Ergebnisse gelten für die genannten synthetischen Projekte unter Linux arm64. Sie ersetzen keine Abnahme im Firmen-Workspace, mit Nutzern, auf physischen Mobilgeräten oder mit dem Git-Anbieter des Teams. WebKit unter Linux ist kein Test auf einem iPhone. Die privaten Git- und Dateidienste sowie die HTTPS-Ziele wurden ausschliesslich lokal geprüft. Ein externes Storybook muss seinen Index und die Einbettung für die vorgesehenen Adressen erlauben. Eine spätere Änderung an einer fremden URL kann die CLI nicht verhindern.

Der [Pages-Workflow](../../../.github/workflows/pages.yml) aktualisiert die [öffentliche Referenz](https://benjamindamm.github.io/arve/) aus `main`. Die Veröffentlichung der Pakete erfolgt separat. Vor dem Versand sind der Zugriff auf den Paketnamen und die zum Veröffentlichungsweg gehörigen Freigaben zu prüfen. Nach Freigabe des Quellstands ist der [Release-Workflow](../../../docs/releases.md) auf einem sauberen Commit in GitHub Actions auszuführen. Das Inventar dieses lokalen Arbeitsstands ist kein öffentlicher Herkunftsnachweis.
