# Befund: Seitenaufbau, Katalog und Systemkopplungen

Stand: 9. Dezember 2026. Geprüft im Arbeitsstand von Commit `0b5b6bb08749adcf6580e01b189841e5a1aaafcf`; `scripts/content/handbook-snapshot.json` lag als bereits geänderte Arbeitskopie vor. Die Beobachtungen sind Quellbefunde und eine programmatische Snapshot-Auswertung, kein Laufzeit- oder Browser-Nachweis. Es wurden keine Datenbank, kein Dev-Server und keine externen Quellen gelesen.

## 1. Bestand

`scripts/content/handbook-snapshot.json` hat `format: 2` und zwei Systeme:

| System | Seiten | `component` | `foundation` | `guide` | `layout` | `overview` | `pattern` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| shadcn | 132 | 69 | 9 | 20 | 26 | 4 | 4 |
| Bootstrap | 50 | 30 | 8 | 0 | 4 | 4 | 4 |
| **Summe** | **182** | **99** | **17** | **20** | **30** | **8** | **8** |

Alle 182 Seiten haben leere `template`-Gruppen. Geprüft wurden die vier Gruppen `foundation`, `layout`, `pattern` und `component`: bei jeder Seite ist die eigene Gruppe leer, und alle vier Gruppen sind zugleich leer. Die kanonischen Felder aus `src/docs/page-templates.ts` werden damit von keiner Seite genutzt.

Zwei Sonderfälle sind für die Struktur wichtig:

- Drei shadcn-Seiten sind technische Weiterleitungen mit dem ersten Block `layout-redirect`: `shadcn-card-grid-3-columns`, `shadcn-page-type-create`, `shadcn-wide-single-card`. `src/docs/published-documentation.ts` schliesst sie über `isLayoutRedirect` aus dem veröffentlichten Baum aus.
- Die Startseiten `shadcn-uebersicht` und `bootstrap-uebersicht` sind `pageType: overview`. Die shadcn-Startseite hat keinen Inhalt; die Bootstrap-Startseite hat vier Blöcke (`intro,start,examples,boundaries`). `src/docs/published-documentation.ts` behandelt die Systemstartseite gesondert.

## 1a. Seitenhierarchie heute

Die Elternstruktur ist zwischen den Systemen nicht vergleichbar.

**shadcn (132 Seiten):** `shadcn-uebersicht` ist die Startseite, hat aber keine Kinder. Die Kapitel `shadcn-grundlagen`, `shadcn-komponenten`, `shadcn-patterns` und `shadcn-layout` sind eigene Roots. `shadcn-farben` hängt unter `shadcn-grundlagen`; `shadcn-button` unter `shadcn-komponenten`; `shadcn-formulare-validierung` unter `shadcn-patterns`; `shadcn-main-sidebar` unter `shadcn-layout > shadcn-page-layouts`. Zusätzlich gibt es viele weitere Roots:

```
shadcn-barrierefreiheit
shadcn-card-grid-3-columns
shadcn-content-design
shadcn-datenvisualisierung
shadcn-gestaltungs-pilot
shadcn-grundlagen
shadcn-komponenten
shadcn-layout
shadcn-mitwirken
shadcn-page-type-create
shadcn-patterns
shadcn-uebersicht
shadcn-wide-single-card
```

Damit hat shadcn 13 Roots, davon ist nur `shadcn-uebersicht` die Startseite. Mehrere Roots sind Guide- oder Layout-Seiten; `shadcn-datenvisualisierung` und `shadcn-mitwirken` haben eigene Kinder. Die Kapitel `shadcn-komponenten` und `shadcn-patterns` enthalten ausserdem Guide-Seiten (`shadcn-frameworks`, `shadcn-komponenten-auswahl`, `shadcn-auswahl-und-suche`, `shadcn-destruktive-aktionen`, `shadcn-felder-und-fehlermeldungen`, `shadcn-systemzustaende`, `shadcn-tabellen-und-listen`), die nicht zu ihrer Kapitelrolle passen.

**Bootstrap (50 Seiten):** Nur `bootstrap-uebersicht` ist Root. `bootstrap-komponenten`, `bootstrap-patterns` und `bootstrap-layouts` hängen unter der Startseite. Die acht Foundation-Seiten (`bootstrap-abstaende`, `bootstrap-bewegung`, `bootstrap-farben`, `bootstrap-form-und-ebenen`, `bootstrap-grundlagen`, `bootstrap-icons`, `bootstrap-interaktion`, `bootstrap-typografie`) hängen direkt an der Startseite; ein Grundlagen-Kapitel fehlt.

Damit gibt es keine gemeinsame Elternstruktur. Ein drittes System würde wieder anders gebaut. `src/docs/systems.ts` leitet `pagePath` heute nur für die ersten Segmente `layout` und `datenvisualisierung` aus der CMS-Hierarchie ab; alle anderen Kapitel behalten flache URLs. Eine Hierarchy-Migration muss deshalb `pagePath` und die bestehenden URLs gesondert prüfen.

## 1b. Seitentyp und Autoren-Skill

Die verbindliche Matrix steht in [docs/handbook/authoring/page-types-and-skills.md](../../../docs/handbook/authoring/page-types-and-skills.md). Sie ordnet jedem Seitentyp eine Skill-Familie zu; Foundations und Guides wählen einen Themenskill. Die Matrix wird hier nicht dupliziert.

Heute gibt es kein Seitenfeld `authoringSkill` und keine CMS-Sammlung `authoring-skills`. `pageType` existiert, die Skills existieren als Dateien/Pakete unter `.agents/skills/` und werden über `src/docs/authoring-skills.ts` (`authoringSkills()`) gelesen; `profile.chapters[].skills` kann sie empfehlen. Eine datengetriebene Bindung von Kapitel/Thema und Seite sowie eine editierbare Datenbank-Quelle fehlen.

Die Skill-Bindung ist eine Autorenhilfe, kein Struktur- oder Veröffentlichungszwang. Vorgesehen sind drei Zustände: geerbt (Kapitel/Thema liefert den Standard), überschrieben (Seiten-Override) oder bewusst nicht gebunden. Ein gesetzter, aber nicht installierter oder für den Seitentyp unzulässiger Skill ist ein Fehler; eine fehlende Bindung ist keiner. `pageType` bleibt Pflicht.

Die 50 Bootstrap-Seiten (30 Komponenten) sind ohne Skill-Zuordnung und mit eigenen Annahmen entstanden. Die Autorendokumentation bezeichnet sie ausdrücklich als **vorläufig** und als kein Muster. Das ist ein Prozessfehler, nicht nur eine fehlende Metadatenzeile: Inhalte, Begriffe und Schwerpunkte wurden ohne den jeweiligen Fachskill festgelegt.

Zuordnung nach Matrix (Details je Seite in [inventory.md](inventory.md)):

| Seitentyp | Seiten | Mögliche Skill-Familie |
| --- | ---: | --- |
| `component` | 99 | `arve-component-handbook` |
| `pattern` | 8 | `arve-pattern-handbook` |
| `layout` | 30 | `arve-page-layouts-handbook` (ergänzend `arve-content-layouts-handbook`/`arve-page-types-handbook`) |
| `foundation` | 17 | themenspezifisch (Farbe, Typografie, Abstände, Form/Ebenen, Icons, Animation, Interaktion) |
| `guide` | 20 | themenspezifisch (Page Types, Content Layouts, Data Visualization, pattern-/komponentennah) |
| `overview` | 8 | Startseitenvorlage/Struktur, kein fachlicher Skill |

Die sichtbaren Abschnittstitel dürfen redaktionell sein; Felder und Reihenfolge sind verbindlich. Die Skill-Bindung ist frei gestaltbar und wird im Admin als geerbt/überschrieben/nicht gebunden angezeigt.

## 1c. Bootstrap-Entwürfe und System ohne veröffentlichte Startseite

Die 50 Bootstrap-Seiten wurden in der Autorendatenbank und in der Vorschau auf `draft` gesetzt; es sind 0 Seiten veröffentlicht. Die Komponentenrouten liefern dadurch 404. Die Systemwurzel `/systems/bootstrap` liefert jedoch weiterhin HTTP 200 und rendert eine Systemhülle ohne veröffentlichte Startseite.

Der analysierte Snapshot `scripts/content/handbook-snapshot.json` führt die 50 Bootstrap-Seiten dagegen noch als `_status: published` (shadcn 132, Bootstrap 50). Er ist damit gegenüber der Autorendatenbank veraltet; statische Ausgabe und MCP können die vorläufigen Inhalte weiterhin enthalten. Die Migration muss den Snapshot neu erfassen und die Bootstrap-Entwürfe aus dem veröffentlichten Bestand entfernen.

Ursache im Quellcode: `src/app/(docs)/systems/[system]/page.tsx` prüft nur `!system || !documentation` und ruft dann `SystemHomeTemplate` auf. `documentationTree` liefert auch bei null veröffentlichten Seiten ein leeres Dokumentationsobjekt; `home` ist dann `undefined`, die Hülle wird trotzdem gerendert.

Das ist ein Fehler im Umgang mit Systemen ohne veröffentlichte Startseite. Ein solches System darf öffentlich nicht als leere Hülle erscheinen; die Route muss 404 liefern oder das System aus Navigation, Suche, Statik und MCP ausblenden. Entwürfe dürfen in Portal, Suche, MCP und statischer Ausgabe nicht erscheinen; im Admin bleiben sie sichtbar. Nach der Bootstrap-Neuarbeitung wird die Startseite wieder veröffentlicht; bis dahin bleibt das System öffentlich unsichtbar.

## 1d. Arves Produktschicht

`package.json` enthält keine Tailwind-, Radix- oder shadcn-Abhängigkeiten; die eigene UI ist custom CSS/React. shadcn existiert bisher als Contract-Bibliothek und in Beispielen, nicht als App-UI. Die Komponentenübersicht `src/docs/component-catalogue.tsx` nutzt eine eigene React-Suche, keine shadcn-Inputs.

Die Systemunabhängigkeitsregel verbietet Systemkennungen im Laufzeitcode. Sie betrifft dokumentierte Design-Systeme, nicht Arves eigene UI-Bibliothek. `library: 'shadcn'` in Contracts ist Daten, keine Systemverzweigung. Die Produktschicht ist als Zielarchitektur dokumentiert, aber **nicht beauftragt**: keine Abhängigkeiten, keine UI-Migration, keine Änderung an Admin/Portal in diesem Auftrag.

## 1e. Globale Arve-Leitfäden

Arves eigene Texte liegen heute im Code bzw. Dateisystem, nicht in der Datenbank: `/handbuch` und `/handbuch/[section]` werden aus `src/docs/arve-guide.tsx` gerendert; Autoren-Skills liegen unter `.agents/skills` und in Paketen; Admin-Labels, Beschreibungen und Fehlermeldungen stehen im Code. In der Datenbank liegen die dokumentierten Design-System-Inhalte (shadcn/Bootstrap-Seiten) aus dem Seed.

Eine Ausnahme sind allgemeine shadcn-`guide`-Seiten (`gestaltungs-pilot`, `barrierefreiheit`, `content-design`, `mitwirken`, Auswahlhilfen, Betriebs-/Referenzseiten). Sie beschreiben allgemeine Arbeit am System, liegen aber heute als DB-Seiten im shadcn-Bestand. Sie sollen aus der Datenbank in eine mitgelieferte Code-Registry überführt werden; `pageScope: global` beschreibt diese Code-Einträge, nicht DB-Seiten.

| Kandidat | Heutige URL | Ziel |
| --- | --- | --- |
| `shadcn-gestaltungs-pilot` | `/systems/shadcn/gestaltungs-pilot` | Code-Registry (Methodik) |
| `shadcn-barrierefreiheit` | `/systems/shadcn/barrierefreiheit` | Code-Registry (Barrierefreiheit) |
| `shadcn-content-design` | `/systems/shadcn/content-design` | Code-Registry (Methodik) |
| `shadcn-mitwirken` | `/systems/shadcn/mitwirken` | Code-Registry (Mitwirken) |
| `shadcn-komponenten-auswahl` | `/systems/shadcn/komponenten-auswahl` | Code-Registry (Methodik) |
| `shadcn-auswahl-und-suche` | `/systems/shadcn/auswahl-und-suche` | Code-Registry (Methodik) |
| `shadcn-destruktive-aktionen` | `/systems/shadcn/destruktive-aktionen` | Code-Registry (Methodik) |
| `shadcn-felder-und-fehlermeldungen` | `/systems/shadcn/felder-und-fehlermeldungen` | Code-Registry (Methodik) |
| `shadcn-systemzustaende` | `/systems/shadcn/systemzustaende` | Code-Registry (Methodik) |
| `shadcn-tabellen-und-listen` | `/systems/shadcn/tabellen-und-listen` | Code-Registry (Methodik) |
| `shadcn-frameworks` | `/systems/shadcn/frameworks` | Code-Registry (Betrieb/Plattformen) |
| `shadcn-referenz-pflegen` | `/systems/shadcn/referenz-pflegen` | Code-Registry (Betrieb) |
| `shadcn-release-stand` | `/systems/shadcn/release-stand` | Code-Registry (Betrieb) |
| `shadcn-technische-anbindung` | `/systems/shadcn/technische-anbindung` | Code-Registry (Betrieb) |
| `shadcn-datenvisualisierung-*` (5 Methodikseiten) | `/systems/shadcn/datenvisualisierung/<slug>` | Code-Registry (Methodik) |
| `shadcn-datenvisualisierung-chart-paletten` | `/systems/shadcn/datenvisualisierung/chart-paletten` | systemgebunden (Chart-Paletten/Tokens) |
| `shadcn-page-types` | `/systems/shadcn/layout/page-types` | Prüffall: Methodik Code, Beispielkinder systemgebunden |
| `shadcn-content-layouts` | `/systems/shadcn/layout/content-layouts` | Prüffall: Methodik Code, Beispielkinder systemgebunden |

Die fünf genannten Datenvisualisierungs-Methodikseiten sind `beschriftung-achsen-legenden`, `chart-typen`, `charts-einordnen`, `interaktion-und-kleine-ansichten` und `zugaenglichkeit`. `shadcn-datenvisualisierung` selbst ist heute ein Root mit sechs Kindern; die Methodik kann als Code-Kapitel dienen, `chart-paletten` braucht einen systemgebundenen Parent.

Die globale Code-Registry enthält eine Wurzel „Arve-Handbuch“ und feste Kapitelrollen (`method`, `accessibility`, `operations`, `contribute`, `other`) sowie die mitgelieferten Seiten. Diese Einträge sind keine DB-Pages und kein globaler Seed; sie werden mit Arve versioniert. Die bestehende `/handbuch`-Route bleibt Arve-Einstieg und wird nicht überschrieben.

**Sidebar/MCP-Befund:** `src/docs/documentation-nav.tsx` rendert heute einen einzigen Systembaum und blendet drei feste shadcn-Pfade aus; es gibt keine Scope-Kennzeichnung und keine kuratierte Zuordnung globaler Leitfäden. `list_documentation_tree` liefert nur den Systembaum. `system.guidance` und ein getrennter MCP-Bereich `guidance`/`shared` fehlen. Die Systemnavigation muss künftig primär die Systemseiten und sekundär die kuratierten globalen Verweise zeigen, ohne Inhalte zu duplizieren.

## 2. Kanonische Struktur heute

`src/docs/page-templates.ts` definiert nur vier Seitentypen:

| Seitentyp | Felder |
| --- | --- |
| `foundation` | `purpose`, `roles`, `source`, `accessibility` |
| `layout` | `purpose`, `regions`, `grid`, `responsive`, `accessibility` |
| `pattern` | `task`, `usage`, `flow`, `states`, `accessibility` |
| `component` | `usage`, `anatomy`, `states`, `accessibility`, `verification` |

`src/docs/page-types.ts` kennt dagegen sechs Schlüssel: `overview`, `foundation`, `layout`, `pattern`, `component`, `guide`. Für `overview` und `guide` gibt es keine Vorlagenfelder, obwohl 28 Seiten diese Typen haben (8 `overview`, 20 `guide`). Die Felder sind optional; es gibt keine Reihenfolge-, Pflicht- oder Validierungsmetadaten.

`readTemplate()` rendert nur nicht-leere Felder. Da alle Vorlagen leer sind, liefert es für alle 182 Seiten `[]`. Verwendet wird es an drei Stellen:

- `src/app/(docs)/systems/[system]/[...section]/page.tsx` (Zeile 113),
- `src/docs/published-documentation.ts` (Suche Zeile 74, Suchabschnitte Zeile 107, `templateSections` Zeile 184),
- `src/docs/component-pages.ts` (Zeile 46).

Damit verlieren Portal, Suche, MCP und statische Ausgabe dieselbe Struktur.

Daneben existiert eine zweite, bereits dokumentierte Komponentenstruktur: `src/docs/component-standard.ts` definiert neun stabile Abschnitts-IDs `usage`, `example`, `anatomy`, `variants`, `states`, `labels`, `keyboard`, `semantics`, `sources`. `docs/handbook/component-template/README.md` bezeichnet sie als verbindlich. Die fünf Felder aus `page-templates.ts` bleiben daneben bestehen. `src/docs/component-handbook.tsx` und `scripts/check-component-template.ts` arbeiten über diese neun Blocknamen, nicht über `page.template`.

## 3. Veröffentlichung und Admin

`src/collections/Pages.ts` (Zeile 30) führt folgende `beforeChange`-Hooks: `enforcePublication`, `assignPortableBlockIds`, `enforceModuleBlocks`, `validateExampleBlocks`, `validateExternalEmbedBlocks`, `validatePresentationBinding`, `validatePresentationCards`, `validateSearchMetadata`, `validatePageHierarchy`. Keiner prüft die kanonische Abschnittsstruktur oder den Seitentyp.

`template` ist eine optionale Gruppe (Zeile 58). Die Felder für Katalogkategorie, Katalogbeschreibung, Suchbegriffe und Miniaturform fehlen. Vorhanden sind nur `component` (Textkennung), `summary`, `pageType`, `presentation` und `template`.

`src/access/publication.ts` berechnet einen Inhalts-Hash über `template`, `presentation`, `searchMetadata` und den übrigen Seitenfeldern, prüft Freigabe und Veröffentlichungsrechte, aber keine fachliche Vollständigkeit. Eine Seite kann also ohne inhaltliche Abschnitte veröffentlicht werden; nach der neuen Entscheidung ist das zulässig.

## 4. Rendering und Route

`src/app/(docs)/systems/[system]/[...section]/page.tsx` enthält mehrere System- und Slug-Sonderfälle:

- Zeile 86: `const shadcn = system === 'shadcn'`.
- Zeile 87: `relatedEntries` nur für shadcn, mit festen `/systems/shadcn/...`-Zielen in Zeilen 38–55.
- Zeilen 92–95: `foundationsOverview`, `colorPage`, `patternCatalog` und `componentCatalogue` aus `bound` oder ersatzweise aus `shadcn && section === 'grundlagen'`, `'farben'`, `'patterns'` und `'komponenten'`.
- Zeile 101: `ReworkedPage` nur für shadcn, Auswahl über `rendererKey` (Abschnitts-Slug).
- Zeilen 115–119: `ContentLayoutExample` und `section.startsWith('content-layout-')` nur für shadcn.
- Zeile 96: `catalogueEntries` wird berechnet; es gibt aber keinen Renderzweig für `bound === 'component-catalogue'` oder `binding === 'pattern-catalog'`. Für ungebundene Seiten werden die Werte nur zur Unterdrückung von Inhaltsbereichen verwendet.

`src/docs/page-reworks/` enthält 100 Dateien (48 `registry.ts`-Loader plus CSS/TSX). Die Auswahl erfolgt über den Abschnitts-Slug; `src/docs/page-reworks/registry.ts` ist eine feste Map. Drei Rework-Dateien enthalten `/systems/shadcn`-Pfade: `main-sidebar.tsx`, `suchen-filtern.tsx`, `tabellen-und-listen.tsx`.

Die Komponentenroute `src/app/(docs)/systems/[system]/components/[component]/page.tsx` hat eigene Sonderfälle: Zeile 48 `system === 'shadcn' && component === 'button'`, Zeile 49 `system === 'shadcn' && !useSharedHandbook` mit `loadPageRework`. Sie ist vom selben Problem betroffen und wird in diesem Entwurf mitgeführt.

## 5. Katalog

`src/docs/component-catalogue-data.ts` enthält:

- sechs hartkodierte Gruppen `choose`, `write`, `data`, `feedback`, `navigate`, `talk` (Zeilen 3–10),
- 69 kuratierte Einträge in der Map `curated` (Zeile 13, 69 `add`-Zeilen),
- die Pfadprüfung `/^\/systems\/shadcn\/components\//` in `catalogueMeta()` (Zeile 115),
- den Fallback `group: 'other'` für unbekannte Pfade.

`src/docs/component-catalogue.tsx` enthält shadcn-Sonderfälle: Alternativen für Combobox/Select/Native Select (Zeile 15), Auswahlhilfe (Zeile 21), Datums-Sonderfall (Zeile 28), shadcn-Links (Zeilen 21, 23, 28, 29) und die shadcn-Erkennung über den Pfad (Zeile 14). Der Renderer wird von der Route derzeit nicht über die Bindung eingebunden.

Der Deskriptor `arve.component-catalogue@1.0.0` existiert bereits in `src/modules/native/page-presentations.ts` (Zeile 41), ebenso `arve.pattern-catalog@1.0.0` (Zeile 33). Der Route-Renderer ist nicht verdrahtet.

## 6. Header und Version

`src/collections/component-release.ts` definiert `componentRelease` mit `version` und `libraries`. `src/collections/DesignSystems.ts` (Zeile 27) bindet das Feld ein. `src/docs/editorial-page.tsx` (Zeile 15) rendert `ComponentReleaseMetadata` im Header; die Komponente (Zeilen 23–26) zeigt bei vorhandenen Bibliotheken ein `<details>` mit Bibliotheksanzahl.

Im Snapshot hat nur Bootstrap `componentRelease` (`5.3.9`, eine Bibliothek). shadcn hat kein `componentRelease`. Ergebnis: Bootstrap zeigt „Komponentenrelease 5.3.9 · 1 Bibliothek“ im Header, shadcn nichts. Einen gemeinsamen Fuss gibt es nicht.

## 7. System-Sonderfälle im Anwendungscode

Die folgende Liste ist der Ausgangspunkt für den geforderten Guard. Sie unterscheidet echte Systemverzweigungen von Contract-/Bibliothekskennungen und von redaktionellen Referenzinhalten.

### 7.1 Laufzeitverzweigungen und Systemauswahl

| Datei | Stelle | Befund | Geplante Behandlung |
| --- | --- | --- | --- |
| `src/app/(docs)/systems/[system]/[...section]/page.tsx` | 38–55, 86–101, 115–119 | `system === 'shadcn'`, Slug-Fälle, feste shadcn-Links, `content-layout-` | Durch Datenbindung und generischen Renderer ersetzen; feste Links in Seiteninhalte/Seed verschieben |
| `src/app/(docs)/systems/[system]/components/[component]/page.tsx` | 48–49 | `system === 'shadcn'`, `loadPageRework` | Komponentenroute auf denselben Struktur-Renderer umstellen |
| `src/docs/component-catalogue-data.ts` | 13, 115 | `curated`-Map, Pfadprüfung | Kategorien und Metadaten in CMS; Pfadprüfung entfernen |
| `src/docs/component-catalogue.tsx` | 14–29 | shadcn-Erkennung, Combobox-/Datums-/Link-Sonderfälle | Katalog generisch; Sonderhilfen als redaktionelle Blöcke oder Seitenfelder |
| `src/docs/component-next-steps-data.ts` | 50 | `system === 'shadcn'` | Zuordnung in CMS/Seed oder generische Regel |
| `src/docs/design-resources.ts` | 5 | `system: 'shadcn'`-Registry | Ressourcen an Seite/System binden |
| `src/docs/color-page.tsx` | 79 | feste `/systems/shadcn`-Ziele | Ziele aus Seite/Seed lesen |
| `src/modules/native/component-specimens.ts` | 14–17 | `system: 'shadcn'`-Optionen | Beispieloptionen als Modul-/Systemdaten |
| `src/docs/documentation-nav.tsx` | 14 | Array fester shadcn-Pfade | Ausblendung als Seitenfeld/Navigationsmetadatum |
| `src/docs/handbook-paths.ts` | 6 | shadcn-Regex in `canonicalHandbookHref` | Pfadnormalisierung generisch über System aufrufen |
| `src/docs/layout-examples.tsx` | 11, 25, 31 | feste `/systems/shadcn`-Pfade | Beispielziele aus Daten |
| `src/docs/content-layout-example.tsx` | 24 | feste `/systems/shadcn`-Pfade | Ziele aus Daten |
| `src/docs/component-studies.tsx` | 31 | feste `/systems/shadcn/components`-Pfade | System/Path als Eingabe |
| `src/docs/invoices/data.ts`, `src/app/(docs)/systems/shadcn/beispiele/rechnungen/layout.tsx` | gesamt | feste shadcn-Beispielroute | Beispiel als Daten/Modul oder redaktioneller Seed |
| `src/docs/arve-guide.tsx` | 35, 52 | feste shadcn-Referenzlinks | Referenzziel aus Konfiguration/Seite |
| `src/docs/demo.tsx` | 3, 24, 27 | direkte shadcn-Demo-Imports | Demos über Beispielregistry/Modul |
| `src/docs/foundation-studies.tsx`, `src/docs/color-page-values.ts` | 1–2 | direkte shadcn-Token-Imports | Tokens aus gebundenem Contract/System |
| `src/docs/page-reworks/` | 3 Dateien mit Pfaden, 48 Loader | redaktioneller Inhalt und Slug-Auswahl | Inhalte in Seeds/CMS; generische Renderer |
| `src/docs/site-menu.tsx` | 6 | Kommentar „shadcn’s Base UI“ | Kein Laufzeitfall; Kommentar bereinigen |
| `src/collections/page-presentation-card.ts` | 27 | Beispiel `shadcn-farben` in Beschreibung | Beispiel entpersonalisieren |

### 7.2 Contract-/Bibliothekskennungen und Setup-Auswahl (keine Systemverzweigung)

| Datei | Stelle | Befund | Abgrenzung |
| --- | --- | --- | --- |
| `src/contracts/catalog.ts` | 61 | `library: 'shadcn'` | Contract-Bibliothek, kein Design-System; generisch über Bibliotheksparameter |
| `src/contracts/mcp-library-skills.ts` | 23 | `library === 'shadcn'` | Bibliothekskennung; als Daten/Konstante belassen, nicht als Systembranch |
| `src/docs/component-comparison-data.ts` | 39 | `contract.library !== 'shadcn'` und feste Revision | Bibliothekskennung; Revision aus gebundenem Contract lesen |
| `src/docs/component-editorial.ts` | 10 | Typ `library: 'shadcn'` | Auf `string`/Bibliothekskennung verallgemeinern |
| `src/contracts/current-reference.ts` | 2 | `shadcnReferenceRevision` | Referenzrevision, keine Systemverzweigung |
| `src/modules/reference-selection.ts` | 1, 21 | `shadcn` in Auswahl `none|shadcn|bootstrap|both` | Nur vom Setup-Skript importiert; als Seed-/Setup-Ausnahme dokumentieren oder nach `scripts/` verschieben |

### 7.3 Redaktioneller Referenzinhalt

`src/docs/page-reworks/` (100 Dateien) und die shadcn-Beispielroute enthalten feste Texte, Layouts und Links. Sie sind kein Systembranch im engeren Sinn, aber sie machen shadcn zum impliziten Sonderfall. Der Entwurf behandelt sie als Inhalte, die in die Datenbank bzw. in exportierbare Seeds wandern; im Code bleiben nur generische Darsteller. Eine pauschale Löschung ist nicht vorgesehen.

## 8. Seeds, Export und Import

- `scripts/content/handbook-snapshot.json`: `format: 2`, zwei Systeme, `system.componentRelease` nur bei Bootstrap, Seiten mit `template`, `presentation`, `searchMetadata`, aber ohne Katalogfelder und ohne Kategorien.
- `scripts/bootstrap-handbook.ts`: akzeptiert Format 1 und 2 (`seedSystems`), `pageFields` enthalten `presentation`, `searchMetadata`, `template`, aber keine Katalogfelder; `skipExisting` erhält bestehende Systeme; Konflikte werden gesammelt statt überschrieben.
- `scripts/lib/system-template.ts`: akzeptiert Format 1 und 2, verweigert bestehende Systeme und vorhandene Seiten-Slugs; `prepareTemplate` löscht `componentRelease` bei einer Kopie.
- `scripts/lib/export-system.ts`: exportiert `format: 2`, inklusive `presentation`, `template` und `componentRelease`; keine Kategorien/Katalogfelder.
- `scripts/bootstrap-handbook-export.ts`: erzeugt den Mehrsystem-Snapshot (`format: 2`); `componentRelease` wird nur übernommen, wenn vorhanden.
- `scripts/setup-reference.ts`: `ARVE_REFERENCE_SYSTEMS` (`none|shadcn|bootstrap|both`) wählt Systeme; der Snapshot wird als Ganzes gebootstrappt.
- `scripts/lib/initial-content.ts`: schützt den Erstimport über `arve_bootstrap_imports` und erhält ein bereits importiertes System.

Damit fehlen heute: Kategorien, Katalogmetadaten, Abschnittswerte (auch leere), eine gemeinsame Hierarchie, ein gemeinsamer Format-3-Vertrag und ein Import, der Kategorien/Katalogfelder idempotent und ohne Überschreiben behandelt.

## 9. Widersprüche und offene Punkte

1. **Neun Komponentenabschnitte vs. fünf Vorlagenfelder.** `component-standard.ts` fordert neun stabile IDs; `page-templates.ts` hat fünf Felder; der Snapshot nutzt neun Blöcke. Der Entwurf schlägt die neun IDs als kanonische Komponentenstruktur vor und behandelt die fünf Felder als bestehende, zu erhaltende Legacy-Felder. Die genaue Aufteilung von `accessibility` auf `labels`, `keyboard`, `semantics` und von `verification` auf `sources` ist vor der Migration zu bestätigen.
2. **Verbindliche Struktur vs. optionale Inhalte.** Der bestehende Struktur-Audit `docs/handbook/structure-audit/2026-11-23-independent-content-model-challenge.md` warnt, neun Komponentenabschnitte pauschal als universelle inhaltliche Pflicht zu behandeln. Der Entwurf trennt deshalb Struktur und Inhalt: Felder und Reihenfolge sind verbindlich, Inhalte optional. Leere Felder sind gültig und werden nicht gerendert. Es gibt keine Nichtanwendbarkeits-Konvention.
3. **Struktur-Schema in Code vs. „alles datenbankgetrieben“.** Das Schema (welche Abschnitte ein Seitentyp hat) bleibt Produktvertrag im Code. Instanzen, Werte, Kategorien, Bindungen, Versionen und Navigation liegen in der Datenbank. Diese Grenze muss in der Umsetzung sichtbar bleiben.
4. **Contract-Bibliothek `shadcn` vs. Systemkennung `shadcn`.** Beide Strings sind heute teilweise identisch. Die Bibliothekskennung ist Daten und darf nicht als Systembranch behandelt werden. Der Guard muss `library`/`contract.library` von `system`/`designSystem` unterscheiden.
5. **Bestandsschutz vs. neue Struktur.** Die Migration darf bestehende veröffentlichte Fassungen, URLs, IDs und Freigaben nicht verändern. Neue Felder und Elternbeziehungen werden deshalb als Entwurf geschrieben; die veröffentlichte Fassung bleibt lesbar. Es gibt keine rückwirkende Inhalts- oder Hierarchieblockade. Ausnahme ist die ausdrücklich beschlossene Draft-Setzung der 50 vorläufigen Bootstrap-Seiten.
6. **Version optional vs. konsistenter Fuss.** shadcn hat keinen `componentRelease`. Der Entwurf macht die Version optional und zeigt im Fuss „Stand nicht deklariert“; es wird kein Wert erfunden und keine Veröffentlichung blockiert.
7. **Format 1 vs. Format 2 vs. Format 3.** `system-template.ts` spricht von Format 1/2, der Mehrsystem-Snapshot ist Format 2. Format 3 ist eine Erweiterung des Mehrsystem-Snapshots; Format 1/2 müssen weiter lesbar bleiben.
8. **Weiterleitungen und Startseiten.** Drei `layout-redirect`-Seiten und zwei Systemstartseiten sind Hierarchie-Sonderfälle. Die Startseite ist die einzige Wurzel; die Weiterleitung ist keine Inhaltsseite. Ihre Kennzeichnung kommt aus Daten, nicht aus dem Systemnamen.
9. **Fehlende Skripte `test:unit` und `lint`.** `package.json` enthält weder `test:unit` noch `lint`. Die Umsetzung verwendet die vorhandenen `npm`-Prüfungen (`typecheck`, `check:*`, `node --import tsx --test`) und ergänzt bei Bedarf ein eigenes `check:canonical-structure`.
10. **Abweichung zur Auftragsnotiz bei den Komponentenblöcken.** Die Notiz nennt für shadcn die Folge `usage,example,anatomy,variants,states,labels,keyboard,semantics,sources`. Der Snapshot enthält zusätzlich `extensionExample` nach `example`. Bootstrap hat 29 Seiten mit `usage,example,anatomy,states,accessibility,extensionExample` und eine Seite (`bootstrap-button`) mit `usage,example,variants,states,labels,extensionExample`. Diese Abweichung wird in der Migration berücksichtigt.
11. **Bestehende URLs/Freigaben vs. neue Strukturfelder.** Die Migration darf URLs, IDs und Freigaben nicht ändern; neue `template`-Werte und Elternbeziehungen verändern jedoch den Inhalts-Hash und können Pfade beeinflussen. Deshalb schreibt die Migration neue Fassungen als Entwurf und lässt die veröffentlichte Fassung unverändert; der Erhalt von URL, ID und Freigabe wird separat getestet, nicht aus der Hash-Gleichheit abgeleitet.
12. **Kanonische Hierarchie vs. bestehende Elternstruktur und URLs.** shadcn hat 13 Roots, Bootstrap nur eine. Die Vereinheitlichung ändert Elternbeziehungen; `src/docs/systems.ts` leitet `pagePath` heute nur für `layout`/`datenvisualisierung` aus der Hierarchie ab und würde bei einer naiven Verschiebung Layout-URLs verändern oder flach machen. Der Entwurf trennt Hierarchie (Eltern/Rollen) von URL-Bildung (datengetriebene Pfadsegmente) und fordert Tests für bestehende URLs. Wo eine Änderung unvermeidbar ist, braucht es eine Weiterleitung statt eines stillen Bruchs.
13. **Skill-Bindung vs. vorläufiger Bootstrap-Bestand.** Die 50 Bootstrap-Seiten wurden ohne Autoren-Skill und mit eigenen Annahmen geschrieben. Die Skill-Bindung ist optional und frei gestaltbar (geerbt, überschrieben, bewusst gelöst); sie ist kein Veröffentlichungszwang. Ein gesetzter, aber nicht installierter/unzulässiger Skill ist ein Fehler. Die inhaltliche Neuarbeitung ist eine eigene Welle, keine automatische Textänderung.
14. **System ohne veröffentlichte Startseite.** Die 50 Bootstrap-Seiten sind Entwurf (0 veröffentlicht); die Komponentenrouten liefern 404, `/systems/bootstrap` aber HTTP 200 mit leerer Hülle. Der Entwurf verlangt 404 oder Ausblenden aus Navigation/Suche/Statik/MCP und eine Admin-Sicht auf die Entwürfe. Nach der Neuarbeitung wird die Startseite wieder veröffentlicht.
15. **Produktschicht vs. Systemunabhängigkeit.** shadcn/ui ist eine UI-Bibliothek, kein dokumentiertes Design-System. Der Guard muss shadcn-UI-Imports erlauben, aber `system === 'shadcn'` und Pfad-/Slug-Sonderfälle weiter verbieten. Die Produktschicht ist Zielarchitektur, nicht Teil dieses Auftrags.
16. **Globale Leitfäden vs. Systembindung und URLs.** Viele shadcn-Guides sind inhaltlich allgemein, hängen aber heute unter `/systems/shadcn/...`. Ein Scope-Wechsel ändert den URL-Namensraum und die Navigation; Inhalte, IDs und Freigaben müssen erhalten bleiben. Der Entwurf überführt sie in eine Code-Registry, führt `/handbuch/wissen/<slug>` ein und fordert Redirects. Systemgebundene Chart-Paletten und Beispielkinder dürfen nicht global werden.
17. **Arve-Texte Code vs. Datenbank.** Arves `/handbuch`, Skills, Admin-Texte und Produkttexte liegen heute im Code/Dateisystem, nicht in der DB. Die allgemeinen shadcn-Guides sind die Ausnahme: Sie liegen als DB-Seiten vor, obwohl sie Arve-Texte sind. Der Entwurf verschiebt sie in eine Code-Registry, nicht in einen globalen DB-Seed. Kundeneditierbare Systeminhalte bleiben DB/Seed; eine spätere optionale Kopie eines globalen Leitfadens in die DB ist nicht Teil dieses Entwurfs.

## 10. Reproduzierbare Zählungen

Die Zahlen wurden mit einem einmaligen Node-Aufruf gegen `scripts/content/handbook-snapshot.json` ermittelt (Seitenzahl, `pageType`, leere `template`-Gruppen, Blockfolgen je Typ). Es wurden keine Seiten fachlich vollständig gelesen. Die Zählung der Katalogeinträge erfolgte über die 69 `add`-Zeilen in `src/docs/component-catalogue-data.ts`; die 100 Dateien in `src/docs/page-reworks/` und die 48 Loader in `registry.ts` wurden über das Dateisystem bzw. `grep` gezählt.
