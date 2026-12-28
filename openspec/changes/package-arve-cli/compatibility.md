# Storybook-Integration im Quellbetrieb

**16. Dezember 2026.** Getestet wurde Arve 0.8.0 auf Basis von `6a2a41fc` mit den lokalen Integrationskorrekturen. Der Host lief auf Storybook 11.0.6. Die spätere [Abnahme des installierten 0.9-Pakets](implementation.md) hat einen eigenen Bericht.

Die Versuche verwendeten synthetische Projekte ausserhalb des Repositorys, Linux ARM64, Node 24.24.0, npm 11.21.3 und Playwright 1.58.2. Für den Produktbau wurden nur die Abhängigkeiten aus `storybook/` installiert. Auf Node 22.18.0, 24.24.0 und 26.15.0 bestanden jeweils 23 Unit-Tests und der Bau von Host und Portal.

| Prüfung | Chromium 145 | Firefox 146 | WebKit 26 |
| --- | --- | --- | --- |
| Elf Bibliotheken in einem Portal, Suche, Controls, Klick und Original | 11 von 11 | 11 von 11 | 11 von 11 |
| Benannte MDX-Seiten mit derselben Kennung, Original und Verlauf | bestanden | bestanden | bestanden |
| Verzögerter erster Index, zweite Bibliothek sofort bedienen und wechseln | bestanden | bestanden | bestanden |
| Freigegebener Text und Klick im gebauten Handbuch | 11 von 11 | 11 von 11 | 11 von 11 |

Alle Browser liefen unter Linux. Die WebKit-Probe erlaubt keine Aussage über Safari auf einem konkreten Gerät.

## Getestete Bibliotheken

Jedes Projekt enthält die Story `aktionen-freigabe--bereit`. Die Browser öffneten die Story im Original und über Arve. Zusätzlich durchlief jede Bibliothek einmal den Studio-Dienst mit Dateiablage, getrennten Testkonten, Freigabe, Übernahme und Bau der Handbuchseite. In diesen elf Ausgaben prüften alle drei Browser den übergebenen Text „Jetzt freigeben“ und die Wirkung eines Klicks im eingebetteten Beispiel.

| Bibliothek | Storybook und Projekt | Beobachtung |
| --- | --- | --- |
| React 19.3.1 | 11.0.6, Vite 8.4.4, npm-Workspace mit Leerzeichen und Umlaut im Pfad | Statisch und im Entwicklungsserver bedienbar. Eine Quelländerung erschien in der laufenden Story ohne Neuladen. |
| Vue 3.5.47 | 11.0.5, Vite 8.4.2, pnpm 12.29.0 im Workspace mit isolierten Abhängigkeiten | Vue-Einzeldateikomponente statisch und im Entwicklungsserver bedienbar. Das Vue-Plugin bleibt im Projekt des Teams. |
| Angular 22.3.3 | Nx 24.1.1, 11.0.6, Angular-Vite-Builder | Statik, Beschriftung, Sperren, Entsperren, Status und Action geprüft. Ausführliche Typangaben waren im Original verfügbar. |
| HTML ohne Framework | 8.6.14, Vite 5.4.21, ohne Docs und Controls-Add-on | Der erste Eintrag öffnet eine Story. Der Klick funktioniert im Original. Der gemeinsame Manager bietet zusätzlich ein bedienbares Control. |
| Web Components mit Lit 3.3.3 | 11.0.5, Vite 8.4.2, Yarn 4.19.0 Plug’n’Play | Statische Story ohne Docs, Button im Shadow DOM und Control funktionieren. Vite gab für Plug’n’Play einen Warnhinweis aus. |
| Next.js 16.5.1 | 11.0.6, Next.js-Vite, React 19.3.1 | Statische Story mit Next-Link, Zustandswechsel und Control bedienbar. Der Betrieb eines Next-Servers war kein Teil der Probe. |
| Svelte 5.61.1 | 10.6.10 und 11.0.6, Vite 7.3.8 | Beide statisch, 10 zusätzlich im Entwicklungsserver. Bei 10 war für den eingebetteten Text eine Typangabe nötig, siehe unten. |
| React 18.3.1 | 11.0.6, Webpack 5 mit SWC und TypeScript-Konfiguration | Statisch und im Entwicklungsserver bedienbar, eigenständige MDX-Startseite und Autodocs geprüft. |
| React 18.3.1 | 9.1.21 und 10.6.10, Vite 7.3.8 | Jeweils statisch. Benannte MDX-Seite und Autodocs derselben Komponente über Suche, Navigation und Originalzugang geprüft. |

Die [frühere Nx-Probe](analysis.md#erkenntnisse-aus-der-getrennten-nx-probe) umfasste ausserdem Angular mit Webpack und das Nx-Plugin mit Storybook 10. Dabei handelte es sich um eigene Testläufe.

Für den abschliessenden Durchlauf wurden alle elf Projekte mit ihren Lockfiles in temporären Verzeichnissen neu gebaut. Die Bibliotheken liefen gleichzeitig unter unterschiedlichen Pfaden derselben Herkunft, das Portal auf einem zweiten lokalen Port. In jeder Bibliothek wurde vor der Änderung über Controls zuerst der Ausgangstext geprüft. Anschliessend folgten die benannten MDX-Seiten von Storybook 9 und 10 samt Verlauf.

## Was sich im Portal geändert hat

- **Mehrere Systeme.** Acht Bibliotheken mit derselben Story-ID und zwei datenbasierte Handbücher liefen gemeinsam unter einem verschachtelten URL-Pfad. Die Handbücher verwendeten dieselbe Domain und dieselbe Docs-ID. Suche, Systemfilter, konfigurierte Starts, Rückwechsel zu geladenen Vorschauen, Sprungmarken und Neuladen erreichten jeweils das richtige Ziel. Bei 320 Pixeln wurde Touch in Chromium simuliert.
- **Getrennte Vorschauen.** Beim Wechsel zur gleichnamigen Vue-Story wurde zunächst der in React geänderte Buttontext mitgesendet. Der eingebettete Manager entfernt diese URL-Argumente vor dem Systemwechsel. Beim Wechsel zwischen zwei gleichnamigen MDX-Seiten blieb in einem bereits geladenen Frame zunächst die Story sichtbar. Die Erweiterung fordert in diesem Fall die Seite der Zielreferenz erneut an. Der [Browsertest](../../../storybook/tests/composition.mjs) prüft die Vorschauanfrage und den tatsächlich sichtbaren Inhalt einschliesslich Zurück- und Vorblättern.
- **Verfügbarkeit.** Eine ausgebremste Referenz verzögerte den Aufruf einer anderen Story zunächst bis zum Timeout. Mit unabhängig geladenen Indizes und gezielter Referenzprüfung im Manager blieben die übrigen Systeme bedienbar. Ein verspäteter Wechsel überschreibt die jüngere Auswahl nicht. Zusätzlich geprüft wurden 401, 404, 503, fehlende CORS-Freigabe, eine HTML-Antwort mit Status 200, ein ungültiger Eintrag und ein leerer Index.
- **Eigener Start.** Mit `ARVE_REFERENCES_FILE` funktionierten `npm run dev`, `npm run dev:arve` und `npm run preview:arve` ohne mitgelieferte Bibliothek. Externe Server auf 6007 oder 6207 liefen nach dem Beenden weiter. Eine explizit zugeordnete Textänderung wurde nach dem Neuladen über die Suche gefunden. Eine gleichnamige Referenz ohne Zuordnung bekam keine Inhalte aus der Demo.
- **Abbruch während des Starts.** Nach einem Abbruch während des Portalbaus konnte der Demo-Server noch starten. Eine isolierte Probe protokollierte den Aufruf vor der Korrektur. Danach startete weder bei `SIGINT` noch bei `SIGTERM` ein weiterer Prozess. Der normale Demostart blieb funktionsfähig.
- **Originalzugang.** Der eigene Theme-Schalter funktionierte im Original. Eine Bibliothek mit `frame-ancestors 'self'` blockierte wie vorgesehen die Einbettung und blieb über **Original öffnen** bedienbar. Ein verschachtelter Host zeigte seine weitere Bibliothek im eigenen Manager. Für ihre Einträge in der Arve-Suche ist eine direkte Referenz nötig.

## Grenzen für die Einrichtung

1. **Eigenschaften sichtbar prüfen.** Svelte mit Storybook 10.6.10 übernahm im Controls-Panel den neuen Wert. Im direkt aufgerufenen `iframe.html` blieb der Standardtext stehen. Erst die [explizite Typangabe](../../../storybook/studio/format.md#bilder-und-beispiele) in einer getrennten Probe lieferte den gewählten Text. Storybook 11.0.6 übernahm ihn auch ohne diese Ergänzung. Ein erfolgreicher Indexabruf belegt keine korrekte Darstellung.
2. **Werkzeuge des gemeinsamen Hosts.** Im separat geöffneten Composition-Manager blieb das Controls-Panel bei Direktaufrufen späterer Referenzen teilweise leer, bis das Panel gewechselt wurde. Die gezielte Referenzprüfung greift nur im eingebetteten Arve-Manager. Angular und React erzeugten unterschiedliche Dateien unter `services/core/docgen/aktionen-freigabe.json`. Beim gemeinsamen Host fehlten teilweise Zusatztypen. Für die vollständigen Angaben das Original öffnen. Bei Direktaufrufen meldete die ausgeblendete lokale Vorschau teils `NoStoryMatchError`. Anfragen nach optionalen `stories.json`, `metadata.json` und Dienstdateien lieferten bei einzelnen Builds 404. Die sichtbaren Beispiele und Controls wurden unabhängig davon geprüft.
3. **Projektvorgaben respektieren.** Bei einem ersten pnpm-Versuch ergänzte der Paketmanager Ausnahmen für das Mindestalter neuer Versionen. Die erfolgreichen pnpm- und Yarn-Proben verwendeten 11.0.5. Der Assistent darf keine Freigaben für Installationsskripte, Altersgrenzen oder Paketauflösung ändern. Die Paketmanager bauten hier die Bibliotheken. Die automatische Arve-Installation mit diesen Werkzeugen ist offen.
4. **Paketgrenze.** Eine lokale Gegenprobe packte das unveränderte private `storybook/` aus 0.8.0 mit `npm pack --ignore-scripts` und installierte das Archiv in einem leeren Projekt. Es enthielt 354 Dateien, darunter 232 aus dem Beispielsystem, und keinen CLI-Einstieg. Der Import des Portalbaus scheiterte am fehlenden Vite. Das künftige CLI-Archiv muss den [eigenen Packtest](specs/arve-distribution/spec.md) bestehen.

## Wiederholbare Projektprüfungen

Unter `storybook/` decken `npm test` und `npm run test:arve` die [Index- und Suchfälle](../../../storybook/tests/composition.test.mjs) und [den Browserablauf mit verzögertem Index](../../../storybook/tests/composition.mjs) ab. Bei einem Storybook-Update insbesondere die Vorschauanfragen, die Trennung der Control-Werte und den sichtbaren Inhalt bereits geöffneter Frames prüfen.

Das separate Archiv `Arve-Storybook-Probe.zip` enthält die elf Beispielprojekte, Lockfiles und den Browsertest für den Quellbetrieb. Nach dem Entpacken beschreibt die beiliegende Anleitung den Aufbau mit `node bauen.mjs` und den Aufruf von `node pruefen.mjs` mit dem Arve-Projektpfad und der gewünschten Browser-Engine. Die Beispiele bleiben ausserhalb des Produktbaus.

Auch die Projektprüfungen für Build und Composition, Studio mit und ohne Editor, Datei- und Git-Adapter, 116 Docs mit 211 Beispielen, 144 Startansichten, 96 interaktive Stories sowie der lokale Pages-Build ohne Altarchiv mit 169 Direktlinks liefen erfolgreich. Ein Firmen-Login, echte Mobilgeräte, andere Betriebssysteme, die künftige CLI und eine Veröffentlichung waren nicht Teil dieser Prüfung.
