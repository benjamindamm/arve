# Arve auf GitHub Pages

[Die öffentliche Referenz](https://benjamindamm.github.io/arve/) besteht aus dem Arve-Portal, dem nativen Storybook-Manager und einer eingebundenen shadcn-Bibliothek. Die Seiten und Beispiele lassen sich durchsuchen und bedienen. Die Redaktion, ihre Schnittstellen und private Inhalte bleiben ausserhalb der Website.

## Studio im Browser ausprobieren

Der Einstieg **Studio ausprobieren** öffnet unter `/arve/studio-demo/` ein erfundenes Handbuch. Probiere beide Varianten des Löschdialogs, wähle Text und Beispiel getrennt und prüfe das Ergebnis. **Neu starten** oder ein Neuladen verwirft die Auswahl.

Beim Build berechnet [Studio](../../storybook/studio/showcase/fixture.mjs) die möglichen Ergebnisse aus drei künstlichen Dateiständen. Der Browser zeigt sie mit dem gleichen Vergleich, den gleichen Auswahlfeldern und der gleichen Freigabeansicht wie der lokale Dienst. Die Demo benötigt weder Anmeldung noch Git oder einen API-Aufruf. Sie kann keine Dateien schreiben, echten Freigaben vorgreifen oder Inhalte veröffentlichen. Projekte aus der [CLI](../cli.md) enthalten diese Übung nicht.

## Lokaler Build ohne Archiv

Node ab 22.18 und npm genügen. Die Referenz läuft in der CI unter Linux mit Node 24.

```sh
cd storybook
npm ci
npm run build:pages
npx playwright install chromium --only-shell
npm run check:pages
```

Das Ergebnis liegt in `storybook/dist/pages/`. Der Test bedient es unter der vorgesehenen Projektadresse über lokale Browseranfragen. Für einen anderen statischen Host bei Build **und** Test `ARVE_PAGES_URL` auf die vollständige HTTPS-Adresse mit Projektpfad setzen. Dieser Build ist für die öffentliche Referenz reserviert. Eigene Projekte nutzen den [Release mit freigegebenen Referenzen](../../storybook/README.md) und [geprüfte Exporte](../../storybook/studio/betrieb.md).

## Die öffentliche Ausgabe nachvollziehen

Der vollständige Build bewahrt frühere Links und Downloads unter `/arve/`. Er benötigt zusätzlich die Prüfwerkzeuge im Projektstamm, Git, tar und den [öffentlichen Archivcommit](../payload-einstieg.md). Bei einem flachen Checkout einmalig den fehlenden Git-Stand laden.

```sh
git fetch --no-tags --depth=1 origin "$(node storybook/scripts/public-archive.mjs --revision)"
```

Anschliessend im Projektstamm ausführen.

```sh
npm ci
npm test
npm run check:archive
cd storybook
npm ci
npm test
npm run build:pages -- --with-legacy
npx playwright install chromium --only-shell
npm run check:pages -- --with-legacy
```

[Die Archivprüfung](../../storybook/scripts/public-archive.mjs) liest genau einen Git-Commit mit `git archive`. Sie berechnet eine gemeinsame SHA-256-Prüfsumme über Dateinamen und Dateiinhalte. Fehlende, zusätzliche oder geänderte Dateien und symbolische Verknüpfungen brechen den Build ab. Der lokale Zwischenspeicher liegt in `.runtime/pages-archive/<Commit>/`. Bei einem Fehler den betroffenen Ordner zur Untersuchung beiseitelegen und erneut prüfen. Ungeprüfte lokale Exporte werden nie beigemischt.

Das Archiv stammt aus der veröffentlichten Ausgabe des [Laufs 49652811982](https://github.com/benjamindamm/arve/actions/runs/49652811982). Die damalige Portaloberfläche, der Host und das eingebundene Storybook werden beim Build neu erstellt. Die bisherige klassische Startseite ist unter [klassisch.html](https://benjamindamm.github.io/arve/klassisch.html) erreichbar. Die Weiterleitungen zu Docs und Produktseiten erzeugt [pages.mjs](../../storybook/scripts/pages.mjs) aus der aktuellen Navigation. Frühere Filter und unbekannte Anker können weiter die klassische Seite öffnen.

## Was die Prüfungen abdecken

- Der frühere öffentliche Bestand umfasst 5’393 Dateien, darunter 447 HTML-Dateien, 119 Handbucheinträge und 141 Dateien unter `arve-data/`. Der Test kontrolliert interne Links, Assets, Prüfsummen und die eingebetteten Skill-Quellen.
- [Der MCP-Test](../../scripts/static-mcp.integration.ts) installiert das gepackte Programm in einem temporären Ordner. Er vergleicht 898 Abfragen sowie Werkzeug- und Ressourcenlisten mit den [Referenzwerten](../../scripts/static-mcp.v1.json) des früheren Anbieters. Die Prüfsummen wurden vor dem Wechsel zweimal unabhängig ermittelt. Objektfelder werden sortiert und der temporäre Testserver erhält eine feste Adresse. Reihenfolge der Ergebnisse, Texte und Inhalte bleiben Teil des Vergleichs.
- [Der Browsercheck](../../storybook/tests/github-pages.mjs) prüft die zusammengesetzte Seite mit 169 Direktlinks, Composition, Suche, Darstellung, Beispielen, Weiterleitungen und Dateien. Die Website enthält keine Studio-Projekte. Die öffentliche Referenz lehnt redaktionelle Arbeitsstände und lokale Konfigurationen ab.
- [Der Demo-Test](../../storybook/tests/showcase.mjs) prüft unter anderem den Vergleich, den interaktiven Dialog, das Zurücksetzen und die Trennung von der privaten API auf Desktop- und Mobilbreiten.

Der [MCP-Datenstand](https://benjamindamm.github.io/arve/arve-data/current.json) ist eingefroren. Änderungen in Markdown erscheinen beim nächsten Build im Storybook. Die Veröffentlichung neuer maschinenlesbarer Daten wäre ein eigener Export mit eigener Prüfung.

## Veröffentlichung und Rückkehr

Der [Pages-Workflow](../../.github/workflows/pages.yml) läuft auf `main` oder nach manuellem Start für diesen Branch. Die Bereitstellung wartet auf die [Prüfung der Website](../../.github/actions/public-site/action.yml) und auf [Studio und Storybook](../../.github/workflows/storybook.yml). Nur der Ordner `storybook/dist/pages` wird hochgeladen. Bei einem fehlgeschlagenen Build bleibt die bisherige Website bestehen.

Nach der Bereitstellung prüft `npm run check:pages -- --with-legacy --live` aus `storybook/` die öffentliche Adresse gegen einen lokalen Build desselben Stands. Für eine Rückkehr die betroffene Änderung auf `main` nachvollziehbar rückgängig machen und denselben Workflow erfolgreich durchlaufen lassen. Das reine Archiv enthält keine aktuelle Portaloberfläche.
