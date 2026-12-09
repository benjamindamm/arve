# Offene Umsetzung in Etappen

Nur nach eigenem Implementierungsauftrag beginnen. Alle Aufgaben bleiben bis zur tatsächlichen Umsetzung und Prüfung offen. Keine Aufgabe autorisiert eine Veröffentlichung, einen Commit oder einen Schema-Push. Prüfungen mit Datenbank nur auf einer ausdrücklich isolierten Testdatenbank; die laufende Redaktion ist keine Testdatenbank. Das Repository hat kein `test:unit` und kein `lint`; verwendet werden `npm run typecheck` und die vorhandenen `npm run check:*`-Skripte. Neue Prüfungen werden als `npm run check:canonical-structure`, `npm run check:page-hierarchy` und `npm run check:system-independence` ergänzt.

**Etappenregeln:** Jede Etappe endet mit Tests, einer eigenen Browser-Abnahme und einem möglichen Commit nur auf Auftrag. Keine Etappe setzt eine spätere Etappe voraus. Der Legacy-Fallback bleibt bis Etappe I bestehen. Veröffentlichte shadcn-Inhalte werden nicht still umgebaut: Änderungen laufen über Entwurf/Fassung und bewusste Veröffentlichung. Bootstrap bleibt bis Etappe H Entwurf. Die Produkt-UI bleibt „später / nicht beauftragt“.

## Etappe A – Fundament

**Ziel:** Struktur-Registry, Inhaltsmodell, beratende Strukturprüfung, Admin-Strukturpanel und Guard-Gerüst. Keine Massenmigration, keine Renderer-Umstellung.

### Vorbereitung

- [ ] 0.1 Bestätigten Auftrag, [analysis.md](analysis.md), [design.md](design.md) und [inventory.md](inventory.md) mit dem Produktverantwortlichen durchgehen; offene Fragen zu `notes`-Speicherort, `pathMode`, Guide-Skill-Zuordnungen, Rich-Text vs. Textarea und `accessibility`/`verification` entscheiden.
- [ ] 0.2 Die verbindliche Skill-Matrix aus `docs/handbook/authoring/page-types-and-skills.md` als Referenz übernehmen; keine Skill-Datei in den Laufzeitcode duplizieren.
- [ ] 0.3 Sicherungspunkt der Datenbank und des Snapshots anlegen; Migrationsfenster und Rückfallweg dokumentieren. Keine laufende Redaktionsdatenbank als Testziel verwenden.
- [ ] 0.4 Bestehende URLs, IDs, Freigaben und Felder als Bestandsliste erfassen; die 182 Seiten, fünf Hierarchie-Sonderfälle und die 50 vorläufigen Bootstrap-Seiten in [inventory.md](inventory.md) abgleichen.
- [ ] 0.5 Die Abgrenzung Contract-Bibliothek `shadcn` vs. Design-System `shadcn` schriftlich festhalten; `library`/`contract.library` bleiben Daten.

### Struktur-Registry und Inhaltsmodell

- [ ] 1.1 `src/docs/page-structure.ts` als einzige globale Registry mit `key`, `label`, Kurzhilfe und `required` für alle sechs Seitentypen anlegen; `required` nur für Identitäts-/Strukturfelder, nicht für Inhalte.
- [ ] 1.2 `src/docs/page-types.ts` und die Registry zusammenschliessen, sodass Collection, Admin, API, Renderer und Tests dieselben Schlüssel verwenden; bestehende Schlüssel unverändert lassen.
- [ ] 1.3 `page.template` additiv erweitern: `overview`- und `guide`-Gruppen, Komponentenfelder `example`, `variants`, `labels`, `keyboard`, `semantics`, `sources`; bestehende Felder `accessibility` und `verification` erhalten.
- [ ] 1.4 Das universelle Feld `page.template.notes` („Weitere Hinweise“) ergänzen; die Registry führt `notes` als universellen optionalen Abschnitt.
- [ ] 1.5 `sectionKey` als optionales Feld an freien Blöcken ergänzen (additiv, exportierbar); bestehende `blockName`-Werte nicht verändern.
- [ ] 1.6 `readCanonicalSections(page)` implementieren: liefert alle kanonischen Abschnitte mit `key`, `label`, `required` und Text; leere Abschnitte werden für die Ausgabe als leer markiert, nicht als Fehler.
- [ ] 1.7 `readTemplate` als Kompatibilitätsweg erhalten, bis alle Aufrufer umgestellt sind; leere Ausgabe bleibt zulässig.
- [ ] 1.8 Unit-Tests: gleiche Abschnittsfolge für zwei Systeme; `overview`/`guide` vorhanden; `notes`; leere Abschnitte; `legacyKeys`-Zuordnung; `required` nur für Identitätsfelder. Ausführen mit `node --import tsx --test <neue Testdatei>`.
- [ ] 1.9 `authoringSkillMode` (`inherit|override|detached`) und optionales `authoringSkill` additiv an `pages` ergänzen; Default `inherit`; noch keine Datenbank-Skill-Quelle (Etappe F).

### Strukturprüfung und Admin (beratend)

- [ ] 2.1 `validatePageStructure(page)` implementieren: gültiger `pageType`, nur bekannte `template`-Felder/Gruppen und `notes`, `sectionKey` gehört zum Seitentyp; unbekannte Felder werden abgelehnt. Inhaltsleere wird nicht geprüft.
- [ ] 2.2 Identitäts-/Strukturfelder `title`, `slug`, `designSystem` und `pageType` als Pflicht absichern; fehlende Identität ist ein Strukturfehler, fehlender Inhalt nicht.
- [ ] 2.3 Die Prüfung im Veröffentlichungszweig von `src/access/publication.ts` aufrufen; Entwürfe speicherbar lassen; bestehende veröffentlichte Fassungen nicht rückwirkend sperren.
- [ ] 2.5 Skill-Bindung optional validieren: `authoringSkillMode` (`inherit|override|detached`), Kapitel-Standard (soweit vorhanden) und Seiten-Override auflösen; fehlende Bindung ist gültig, nur ein gesetzter, nicht installierter oder für den Seitentyp unzulässiger Skill ist ein Fehler. Seitentyp bleibt Pflicht.
- [ ] 2.6 Admin-Strukturpanel (`canonical-structure-panel`) mit Seitentyp, Skill-Zustand (geerbt/überschrieben/nicht gebunden), beratendem Füllstand („leer“, nicht „Fehler“), Kurzhilfe und Sprunglink implementieren.
- [ ] 2.8 Skill-Auswahl im Admin nur aus installierten Skills (`authoringSkills()`/Skill-Pakete) anbieten, nach Seitentyp gefiltert; Aktionen „Skill ändern“, „Override entfernen“ und „Bindung lösen“ ergänzen; Profilempfehlungen (`profile.chapters[].skills`) weiterhin nutzbar machen.
- [ ] 2.10 Tests: leere Abschnitte veröffentlichbar; unbekanntes Feld abgelehnt; fehlende Identität abgelehnt; geerbte/überschriebene/bewusst gelöste Skill-Bindung gültig; fehlender Skill blockiert nicht; nicht installierter/unzulässiger Skill wird abgelehnt. `npm run typecheck` und die neuen Tests ausführen.

### Guard-Gerüst

- [ ] 11.7 `scripts/check-system-independence.ts` implementieren: System-/DesignSystem-Vergleiche, `/systems/<slug>`-Literale, Pfadarrays, Slug-Auswahlmaps, Skill-Zuordnung über Systemkennung; Contract-`library` unterscheiden. Im Etappengerüst nur als Warnung/Report, noch nicht scharf.
- [ ] 11.8 `npm run check:system-independence` in `package.json` ergänzen; Fixture mit absichtlicher Verzweigung und erlaubter Ausnahme testen.

### Gate A

- [ ] A.T Etappen-Tests: `npm run typecheck`, neue Struktur-/Admin-Tests, `npm run check:canonical-structure` (Gerüst), `openspec validate --all --strict --no-interactive`.
- [ ] A.G **Browser-Abnahme:** Admin-Seite öffnen, Strukturpanel mit Seitentyp/Skill/leeren Feldern prüfen; Entwurf speichern; unbekanntes Feld/ungültige Identität als Fehler prüfen. Keine Massenmigration, keine Renderer-Umstellung.

## Etappe B – Hierarchie und URLs

**Ziel:** `pathMode` zuerst implementieren und testen, danach `structureRole`/`chapterRole`-Datenmigration, Kapitel unter Startseite, Bootstrap-Grundlagen-Kapitel, verstreute Roots zuordnen, Redirects, System ohne veröffentlichte Startseite.

### Hierarchie-Grundlage

- [ ] 2.4 `validatePageHierarchy` erweitern: genau eine `home`-Wurzel, `chapter` unter `home`, `subchapter` nur unter Layout, `page` unter passendem `chapterRole`, keine zusätzlichen Roots. Leere Kapitel zulassen.
- [ ] 2.7 Elternauswahl nach `structureRole`, `chapterRole`, `pageType` und zulässiger Tiefe filtern; unzulässige Parents serverseitig ablehnen.
- [ ] 3.1 `pathMode` (`flat|chapter|ancestry`) zuerst implementieren und testen; danach `structureRole` (`home|chapter|subchapter|page`), `chapterRole` (`foundation|component|pattern|layout|guide|method|accessibility|operations|contribute|other`) additiv an `pages` ergänzen; Bestandsdaten mit Default/Inferenz migrieren.
- [ ] 3.2 Genau eine Wurzel pro System sicherstellen: `designSystem.home` ist `structureRole: home` und hat keinen Parent; alle anderen Seiten haben einen Parent im selben System.
- [ ] 3.3 shadcn-Hierarchie migrieren: `shadcn-grundlagen`, `shadcn-komponenten`, `shadcn-patterns`, `shadcn-layout` unter `shadcn-uebersicht` hängen.
- [ ] 3.4 shadcn-Guide-Kapitel bilden: `shadcn-datenvisualisierung` als `chapterRole: guide`; die übrigen Guide-Roots und die Guide-Seiten unter Komponenten/Patterns dorthin verschieben; `shadcn-mitwirken` und seine Kinder direkt unter das Guide-Kapitel hängen.
- [ ] 3.5 shadcn-Layout-Unterkapitel erhalten (`shadcn-beispiele`, `shadcn-content-layouts`, `shadcn-page-layouts`, `shadcn-page-types`, `shadcn-seitenrahmen`); die drei `layout-redirect`-Seiten unter dem Layout-Kapitel führen.
- [ ] 3.6 Bootstrap-Hierarchie migrieren: `bootstrap-grundlagen` als Grundlagen-Kapitel (`chapterRole: foundation`); die übrigen sieben Foundation-Seiten als Kinder; `bootstrap-komponenten`, `bootstrap-patterns`, `bootstrap-layouts` bleiben Kapitel unter der Startseite.
- [ ] 3.7 `pagePath` von System-/Slug-Sonderfällen lösen und datengetrieben über `chapterRole`/`structureRole` plus `pathMode` bilden; bestehende URLs vor/nach der Migration vergleichen.
- [ ] 3.8 Nicht zuordenbare Seiten oder Parents berichten, nicht löschen; keine erfundenen Kapitel oder Inhalte anlegen.

### Bootstrap-Entwurf und System ohne Startseite

- [ ] 10.1 Alle 50 Bootstrap-Seiten (30 Komponenten) auf `_status: draft` setzen; im Admin sichtbar lassen, aus Portal, Suche, MCP und statischer Ausgabe entfernen.
- [ ] 10.2 Den veröffentlichten Referenz-Seed/Statik so ändern, dass die vorläufigen Bootstrap-Inhalte nicht mehr als veröffentlicht enthalten sind; die lokale Autorendatenbank behält sie als Entwürfe.
- [ ] 10.3 System ohne veröffentlichte Startseite korrigieren: `/systems/bootstrap` liefert 404 oder wird aus Navigation/Suche/Statik/MCP ausgeblendet; keine leere Systemhülle. Test: System mit ausschliesslich Entwürfen ist öffentlich nicht erreichbar, im Admin sichtbar.
- [ ] 10.4 Erststart-Verhalten für `ARVE_REFERENCE_SYSTEMS=bootstrap|both` entscheiden und umsetzen: (a) nicht verfügbar, (b) leeres Bootstrap-System, (c) Entwürfe als Autorenbestand; Empfehlung (a) oder (b), keine stillen Entwürfe.

### Gate B

- [ ] 3.9 Tests: beide Systeme haben genau eine Wurzel; dieselben Kapitelrollen; leeres Kapitel gültig; Unterkapitel nur unter Layout; unzulässiger Parent blockiert; drittes System ohne Codeänderung; System ohne veröffentlichte Startseite liefert 404 oder ist ausgeblendet; bestehende URLs stabil oder weitergeleitet. `npm run check:page-hierarchy`.
- [ ] B.G **Browser-Abnahme:** Seitenbaum beider Systeme, Kapitelrollen, verschobene Seiten, bestehende URLs und Redirects prüfen; `/systems/bootstrap` und Komponentenrouten prüfen (öffentlich nicht erreichbar, Admin behält Entwürfe). Keine Inhaltsmigration.

## Etappe C – Renderer und Pilot

**Ziel:** Generischer Abschnittsrenderer mit Legacy-Fallback, Pilot je eine Komponentenseite in shadcn und Bootstrap, Fuss/Version. Keine Massenmigration vor diesem Gate.

### Renderer

- [ ] 11.1 `CanonicalPageSections` implementieren: Abschnittsfolge aus der Registry, stabile Anker, leere Abschnitte auslassen, Platz für gebundene Darstellungen.
- [ ] 11.2 Abschnittsroute `src/app/(docs)/systems/[system]/[...section]/page.tsx` um den generischen Renderer für kanonische Seiten erweitern; bestehende `const shadcn`, `related`-Map, `ContentLayoutExample`, `section.startsWith('content-layout-')` und System-/Slug-Fälle als Legacy-Fallback erhalten. Entfernen erst in Etappe I.
- [ ] 11.3 `foundationsOverview`, `colorPage`, `patternCatalog` und `componentCatalogue` für den neuen Pfad über die Darstellungsbindung auswählen; Legacy-Auswahl als Fallback erhalten.
- [ ] 11.4 Komponentenroute `src/app/(docs)/systems/[system]/components/[component]/page.tsx` um den gemeinsamen Renderer erweitern; `system === 'shadcn'`/`loadPageRework` als Legacy-Fallback erhalten. Entfernen erst in Etappe I.

### Fuss/Version

- [ ] 2.9 `componentRelease` als optional kennzeichnen; fehlende Version als „Stand nicht deklariert“ behandeln, nicht als Blockade.
- [ ] 9.1 `EditorialPage` entlasten: `ComponentReleaseMetadata` aus dem Header entfernen; Header zeigt nur redaktionellen Stand, Notiz/Zuständigkeit und externe Quellen.
- [ ] 9.2 `ReleaseFooter` als festen Abschnitt am Seitenende implementieren: Systemname, Systemversion, Bibliotheken/Plattformen kompakt; kein `<details>`, keine Anzahl.
- [ ] 9.3 Fehlt `componentRelease`, an derselben Stelle „Stand nicht deklariert“ anzeigen; keine Sonderzeile, keine Blockade. Bestehende Werte übernehmen; keinen Wert erfinden.
- [ ] 9.4 Tests: gleicher Fuss in beiden Systemen; keine Version im Header; keine Bibliotheksanzahl; fehlende Version zeigt den neutralen Text und blockiert nicht.

### Pilot

- [ ] 4.1 Eine shadcn-Komponentenseite (z. B. `shadcn-button`) und eine Bootstrap-Komponentenseite (z. B. `bootstrap-button`) auf die neun kanonischen Abschnitte abbilden; `extensionExample` → `example`.
- [ ] 4.2 Beide Pilotseiten mit Seitentyp, geerbtem Skill (`arve-component-handbook` am Komponenten-Kapitel) und kanonischer Hierarchie versehen; fehlende Konzepte leer lassen.
- [ ] 4.3 Beide Pilotseiten mit demselben generischen Renderer und demselben Fuss rendern; Abschnittsfolge, Anker, leere Abschnitte und Fuss vergleichen.
- [ ] 4.4 Test: beide Systeme liefern dieselbe Abschnittsfolge und dieselbe Skill-Familie; leere Felder werden nicht gerendert; keine Systemkennung im Renderpfad.
- [ ] 4.5 Pilot im Browser prüfen (breit/schmal, Tastatur, Fokus, Fuss, Navigation); nur tatsächlich ausgeführte Prüfungen protokollieren.

### Gate C

- [ ] C.G **Browser-Abnahme:** `shadcn-button` und `bootstrap-button` öffnen; gleiche Abschnittsfolge, keine Duplikate, leere Felder ausgelassen, Fuss/Version korrekt, Tastatur/Fokus und schmale Ansicht. Keine Massenmigration.

## Etappe D – Migration der Inhalte

**Ziel:** Komponenten, Patterns/Layouts, Foundations/Guides/Overviews in Batches; Migration als Entwurf/Fassung, keine automatische Veröffentlichung; Prüfung und bewusste Freigabe je Batch.

### Migrationswerkzeug

- [ ] 5.1 Migrationsskript `db:canonical-page-structure` (Vorschau/`--apply`) für `page.template`, `notes`, `sectionKey`, `structureRole`/`chapterRole`, `authoringSkill` und optionale Katalogfelder anlegen; additiv, ohne Schema-Push.

### Komponenten (99 Seiten)

- [ ] 5.2 shadcn: 69 Komponentenseiten von den neun Blöcken auf `template.component` abbilden; `accessibility`/`verification` auf `labels`/`keyboard`/`semantics`/`sources` aufteilen; nicht eindeutige Fälle berichten, Zielfeld leer lassen.
- [ ] 5.3 Bootstrap: 30 Komponentenseiten auf neun Abschnitte abbilden, `authoringSkillMode: inherit` mit `arve-component-handbook` am Komponenten-Kapitel setzen; fehlende Inhalte leer lassen, keine shadcn-Texte übernehmen. Die abweichende `bootstrap-button`-Folge gesondert prüfen.
- [ ] 5.4 Bericht für nicht zuordenbare Blöcke (Seite, `blockName`, `blockType`, Textanfang) erzeugen; keine Löschung, kein Erfinden.
- [ ] 5.5 Migrationsergebnis gegen den Snapshot prüfen: 99 Seiten, keine verlorene URL/ID/Freigabe, keine automatische Veröffentlichung, leere Felder erlaubt.
- [ ] 5.6 Tests: Strukturprüfung für alle 99; Skill-Bindungszustand vorhanden (geerbt/überschrieben/nicht gebunden); `template`-Werte (auch leer) im Export; `npm run check:canonical-structure`.

### Patterns und Layouts (38 Seiten)

- [ ] 6.1 8 Pattern-Seiten (shadcn 4, Bootstrap 4) auf `task`, `usage`, `flow`, `states`, `accessibility` abbilden; Skill-Bindung optional, Standard `arve-pattern-handbook` am Pattern-Kapitel; fehlende Konzepte leer lassen.
- [ ] 6.2 30 Layout-Seiten auf `purpose`, `regions`, `grid`, `responsive`, `accessibility` abbilden; Skill-Bindung optional, Standard `arve-page-layouts-handbook` am Layout-Kapitel (Unterkapitel ergänzend `arve-content-layouts-handbook`/`arve-page-types-handbook`).
- [ ] 6.3 Drei `layout-redirect`-Seiten als Layout-Sonderfälle kennzeichnen; ihre Navigation/URLs prüfen.
- [ ] 6.4 `content-layout-*`-Sonderfälle als generische Darstellung oder Inhalt überführen; `section.startsWith('content-layout-')` entfernen.
- [ ] 6.5 Tests: 38 Seiten mit korrekter Folge und optionalem Bindungszustand; Weiterleitungen nicht blockiert; URLs/IDs erhalten; leere Felder zulässig.

### Foundations, Guides und Overviews (45 Seiten)

- [ ] 7.1 17 Foundation-Seiten auf `purpose`, `roles`, `source`, `accessibility` abbilden; Themenskill gemäss [inventory.md](inventory.md) als Kapitel-/Themen-Standard oder Seiten-Override setzen; Bindung darf bewusst gelöst bleiben; `bootstrap-grundlagen` als Kapitel ohne fachlichen Skill.
- [ ] 7.2 20 shadcn-Guide-Seiten auf `task`, `example`, `rules`, `states`, `sources` abbilden; Themenskill gemäss [inventory.md](inventory.md) als Standard/Override setzen oder bewusst lösen; vorgeschlagene Zuordnungen redaktionell bestätigen. Globale Kandidaten werden erst in Etappe E aus dem DB-Bestand überführt.
- [ ] 7.3 8 Overview-Seiten auf `purpose`, `start`, `examples`, `boundaries`, `sources` abbilden; Startseiten/Kapitel ohne fachlichen Skill; zwei Startseiten ausnehmen.
- [ ] 7.4 Nicht zuordenbare `original-*`/`*-history-*`/`*-archive-*`-Blöcke berichten; keine Löschung.
- [ ] 7.5 Tests: 45 Seiten mit korrekter Folge und optionalem Bindungszustand; Startseiten nicht blockiert; leere Felder zulässig; Bootstrap-Seiten als Entwurf markiert.

### Gate D

- [ ] D.G **Browser-Abnahme:** Stichproben je Batch (Komponenten, Patterns, Layouts, Foundations, Guides, Overviews) in breit/schmal, Navigation und Suche prüfen; keine URL-/ID-/Freigabeverluste; Migration bleibt Entwurf/Fassung ohne automatische Veröffentlichung.

## Etappe E – Katalog und globale Leitfäden

**Ziel:** Katalog-CMS/Kategorien und generische Katalogseite; globale Arve-Leitfäden als mitgelieferte Code-Registry (nicht DB), System-Guidance in zweiter Sidebar-Sektion, MCP/Statik.

### Katalog

- [ ] 8.1 CMS-Sammlung `catalogue-categories` mit `slug`, `title`, `hint`, `order` anlegen; Rechte und Admin-Beschreibung ergänzen.
- [ ] 8.2 Seitengruppe `catalogue` mit `category`, `description`, `keywords`, `shape` anlegen; alle Felder optional.
- [ ] 8.3 99 Komponenten mit Kategorie, Beschreibung, Suchbegriffen und Miniaturform migrieren, soweit vorhanden; die 69 bisher kuratierten Einträge als Daten übernehmen; fehlende Kategorien leer lassen.
- [ ] 8.4 `catalogueMeta()` auf Seitenfelder und Kategorien-Sammlung umstellen; Pfadprüfung entfernen; fehlende Kategorie → „Weitere Komponenten“ (`other`), fehlende Beschreibung → `summary`, fehlende Form → generische Form.
- [ ] 8.5 `component-catalogue.tsx` generisch machen: shadcn-Erkennung, Combobox-/Datums-/Link-Sonderfälle entfernen oder als redaktionelle Blöcke/Seitenfelder abbilden.
- [ ] 8.6 Katalogseite an `arve.component-catalogue@1.0.0` binden; Route-Renderzweig über die Bindung statt über `system`/`section`; Pattern-Katalog analog `arve.pattern-catalog@1.0.0`.
- [ ] 8.7 Tests: Katalog filtert nach Kategorie; fehlende Kategorie erscheint unter „Weitere Komponenten“; beide Systeme; drittes System ohne Codeänderung; `component-catalogue-data.test.ts` an den legitimen `other`-Fallback anpassen; `npm run check:component-catalog` um ein System ohne shadcn erweitern.

### Globale Code-Registry

- [ ] 2c.1 Kandidaten inventarisieren und klassifizieren: 20 shadcn-Guides plus `page-types`/`content-layouts`; systemgebunden bleiben Chart-Paletten/Tokens, Foundations, Komponenten, Patterns/Layouts mit Systembeispielen, Startseiten/Kapitel. Nicht zuordenbare Seiten berichten.
- [ ] 2c.2 Code-Registry für globale Arve-Leitfäden anlegen: Einträge mit denselben Seitentypen/Feldern/`notes`/Skill-Bindungen, `pageScope: global`, ohne `designSystem`/Systemversion/-module; keine DB-Pages.
- [ ] 2c.3 Registry-Hierarchie: genau eine Wurzel „Arve-Handbuch“, Kapitelrollen `method`, `accessibility`, `operations`, `contribute`, optional `other`; leere Kapitel gültig; keine gemischten DB-/Registry-Parents.
- [ ] 2c.4 `chapterRole` um globale Rollen erweitern und für Registry/DB getrennt validieren; Systemrollen bleiben unverändert.
- [ ] 2c.5 Route `/handbuch/wissen/<slug>` (`src/app/(docs)/handbuch/wissen/[...section]/page.tsx`) aus der Registry implementieren; bestehendes `/handbuch` und `autoren-skills`/`rechte-und-freigabe` nicht überschreiben.
- [ ] 2c.6 Migration: Kandidaten aus DB/Seed in die Registry überführen, DB-Seiten entfernen, alte `/systems/shadcn/...`-URLs per Redirect erhalten, Inhalte/IDs/Freigaben/Fassungen vorher sichern; Systemseiten-Links anpassen.
- [ ] 2c.7 `page-types`/`content-layouts` trennen: Methodik in die Registry, systemgebundene Beispielkinder im System belassen oder neu zuordnen; `chart-paletten` bleibt systemgebunden.
- [ ] 2c.8 Suche/MCP/Statik: Registry-Einträge mit `scope: global|system` mischen; unabhängig von `ARVE_REFERENCE_SYSTEMS`; statische Ausgabe ohne DB; MCP ohne Datenbank.
- [ ] 2c.9 Admin: keine globalen DB-Seiten; nur `system.guidance` pflegen; globale Inhalte bleiben Arve-Code. Keine Scope-Auswahl für Arve-Texte, keine Systemfelder.
- [ ] 2c.10 Seeds: keine globalen Seiten im Seed; Format 3 enthält nur `system.guidance`-Verweise; idempotent, keine Duplikate, Systemseeds unverändert.
- [ ] 2c.11 Tests: globale Registry-Seite ohne System/DB; Systemseite bleibt System; gleiche Struktur/Skills; Redirects; Suche/MCP ohne Systeme; Seed ohne globale Seiten; keine Systemkennung; drittes System unverändert.

### System-Guidance in Sidebar, MCP und Statik

- [ ] 2d.1 `guidance` als geordnetes Array an Design-Systemen ergänzen: Verweis auf Registry-ID, Reihenfolge, optionaler Anzeigetext; Duplikate verhindern.
- [ ] 2d.2 Admin-Auswahl pro System: Registry-Leitfäden auswählen, sortieren, Anzeigetext pflegen, entfernen, Sidebar-Vorschau; System-Herausgeber dürfen die Auswahl pflegen, globale Inhalte bleiben Arve-Redaktion.
- [ ] 2d.3 Sidebar: primärer Bereich „Design-System“, sekundärer einklappbarer Bereich „Arbeitshilfen aus Arve“; nur bei Einträgen sichtbar; aktiver Scope/Breadcrumb eindeutig; keine Kopie/URL-Duplikation.
- [ ] 2d.4 MCP `list_documentation_tree`: Systembaum plus getrennter Bereich `guidance`/`shared` mit `scope: global`, kanonischem Pfad und Tool-Hinweis.
- [ ] 2d.5 MCP `get_documentation_page`/`get_page`: globale Leitfäden über kanonischen Pfad aus der Registry lesen; Systemkontext nicht voraussetzen.
- [ ] 2d.6 Suche im Systemkontext: verknüpfte globale Leitfäden als eigene Treffer mit `scope: global`, keine Duplikate.
- [ ] 2d.7 Statik: Registry-Leitfäden einmal exportieren; Systemnavigation nur Verweise; fehlende Ziele ausblenden.
- [ ] 2d.8 Seeds: `system.guidance` in Format 3; idempotent, System ohne Zuordnung gültig, Standardprofile dürfen vorbefüllen.
- [ ] 2d.9 Tests: zwei Sidebar-Bereiche; kuratierte Auswahl; leere Auswahl; globale Seite im Systemkontext; MCP `guidance`; Suche mit Scope; Statik; drittes System ohne Codeänderung; keine toten Links/Duplikate.

### Gate E

- [ ] E.G **Browser-Abnahme:** Katalogsuche/-filter mit/ohne Kategorie; globale Seite unter `/handbuch/wissen/<slug>`; Systemsidebar mit zweitem Bereich; aktiver Scope; MCP/Statik-Stichprobe; keine Duplikate/toten Links.

## Etappe F – Skill-Quellen

**Ziel:** DB-Skills anlegen/kopieren/bearbeiten/veröffentlichen, Bindung erben/überschreiben/lösen, Admin-Bibliothek, MCP/Statik.

- [ ] 2b.1 CMS-Sammlung `authoring-skills` anlegen: `skillId` (`db.`-Namespace), `title`, `description`, `source` (fix `database`), `baseSkillId`, `scope` (global/Design-System), `version`/`revision`, `files` (Markdown, Pfad, Inhalt, SHA-256), `contentHash`, Entwurf/Veröffentlichung, Audit-Felder.
- [ ] 2b.2 Sicherheitsprüfung für Datenbank-Skills: nur `.md`, relative POSIX-Pfade, 20 Dateien/256 KB pro Datei/2 MB pro Skill, Hashprüfung, keine Skripte/Frames/Event-Handler/Code-Uploads.
- [ ] 2b.3 Skill-Auflösung über alle Quellen implementieren: Seiten-Override → Kapitel-/Themen-Standard → Seitentyp-Standard (`component`/`pattern`/`layout`) → `detached`; `foundation`/`guide` ohne generischen Standard; builtin/package/database gleich behandeln.
- [ ] 2b.4 Kopieren: neuer Datenbank-Skill mit eigener `skillId` und `baseSkillId`; Built-in-/Paket-IDs unveränderlich, keine stillen Überschreibungen.
- [ ] 2b.5 Löschschutz: veröffentlichten, gebundenen Datenbank-Skill nicht löschen; Löschung blockieren oder Neubindung verlangen.
- [ ] 2b.6 Admin-Skill-Bibliothek: Herkunft, Namespace/Version, Revision, Scope, Bindungsstatus; Aktionen Anlegen, Kopieren, Bearbeiten, Vorschau, Veröffentlichen, Binden, Override entfernen, Bindung lösen; nur Administratoren/Herausgeber, Audit über Versionierung.
- [ ] 2b.7 `list_authoring_skills`/`get_authoring_skill` um Quelle, Revision, Namespace/Version und exakte Fassung erweitern; statische Ausgabe exportiert Datenbank-Skills und Bindungen, MCP liest sie ohne Datenbank.
- [ ] 2b.8 Seed-Format 3 um `authoringSkills` (Datenbank-Skills) und Bindungen erweitern; Built-ins/Pakete bleiben Code; Import idempotent, keine Überschreibung von Built-ins, Konflikte melden.
- [ ] 2b.9 Bestehende Seitenbindungen migrieren: Seitentyp-Standard für component/pattern/layout, Kapitel-/Themen-Standard für foundation/guide, `overview` ohne fachlichen Skill; bestehende Bindungen nicht überschreiben.
- [ ] 2b.10 Tests: Standardbindung, Kapitelbindung, Override, detached, Kopie mit Herkunft, unveränderliche Built-ins, Löschschutz, Export/Import, MCP/Statik, drittes System ohne Codeänderung, ungültige/nicht installierte Skills.

### Gate F

- [ ] F.G **Browser-Abnahme:** Skill anlegen/kopieren/bearbeiten/veröffentlichen; Seite binden, Override setzen/entfernen, Bindung lösen; Seite neu laden; Herkunft/Bindung sichtbar; MCP/Statik-Stichprobe.

## Etappe G – Seeds und Statik

**Ziel:** Format 3, Export/Import idempotent, statische Ausgabe und MCP-Parität.

- [x] 12.1 `normalizeSnapshot` für Format 1/2/3 implementieren; Format 3 schreiben, Format 1/2 lesen und um leere Kategorien/Katalogfelder/Abschnitte/Hierarchie/Skill-Bindungszustände ergänzen.
- [ ] 12.2 `scripts/content/handbook-snapshot.json` auf Format 3 erweitern: `catalogueCategories`, `authoringSkills` (Datenbank-Skills mit Revision/Scope/files), `system.guidance` (Registry-Verweise), `page.catalogue`, `template`-Werte (auch leer), `notes`, `structureRole`/`chapterRole`, `pathMode`, `parent`, `authoringSkillMode`, Kapitel-Standard, Seiten-Override, `presentation`, `componentRelease` (optional), `sectionKey`, `_status`. Keine globalen Seiten/`global`-Seed.
- [ ] 12.3 `scripts/bootstrap-handbook.ts` und `scripts/lib/system-template.ts` um Format 3, Kategorien, Katalogfelder, `authoringSkills`, Hierarchie und Skill-Bindungszustand erweitern; bestehende Systeme/Seiten nicht überschreiben; Bootstrap-Entwürfe nicht als veröffentlicht importieren; Built-in-/Paket-IDs nicht überschreiben.
- [ ] 12.4 `scripts/lib/export-system.ts` und `scripts/bootstrap-handbook-export.ts` auf Format 3 umstellen; `componentRelease`, Kategorien, Katalogfelder, `authoringSkills`, `system.guidance`, Hierarchie, `authoringSkillMode`/Standard/Override und `_status` exportieren; leere Werte zulassen.
- [x] 12.5 `scripts/setup-reference.ts` und `ARVE_REFERENCE_SYSTEMS` (`none|shadcn|bootstrap|both`) für Format 3 prüfen; Seeds ohne eines der Systeme importierbar halten; Erststart-Option für Bootstrap-Entwürfe umsetzen.
- [ ] 12.6 Tests: Export/Import beider Systeme; nur Bootstrap; nur shadcn; Format 2 ohne Kategorien; Format 1; Seed mit ausschliesslich leeren Feldern; wiederholter Import; Kategorie-Konflikt; Bindungszustand geerbt/überschrieben/nicht gebunden bleibt erhalten; Datenbank-Skills und exakte Revisionen werden exportiert/importiert; Built-in-/Paket-IDs werden nicht überschrieben; `system.guidance` wird idempotent exportiert/importiert; keine globalen Seiten im Seed; fehlende Bindung ist gültig; Bootstrap-Entwürfe erscheinen nicht als veröffentlicht; bestehende Freigaben/URLs/IDs erhalten. `npm run check:reference` und die neuen Export-/Import-Tests ausführen.
- [ ] 13.1 `templateSections` in `src/docs/published-documentation.ts`, `src/docs/component-pages.ts` und `src/docs/mcp-model.ts` auf `readCanonicalSections` umstellen; nur gefüllte Abschnitte ausgeben, leere nicht rendern.
- [ ] 13.2 Seitentyp, Skill-Bindungszustand (`authoringSkillMode`, geerbt/override/nicht gebunden), `structureRole`/`chapterRole`, Hierarchie und Registry-Leitfäden in der Projektion verfügbar machen; Entwürfe und Systeme ohne veröffentlichte Startseite ausschliessen.
- [ ] 13.3 Suche über gefüllte kanonische Abschnitte und Registry-Leitfäden indexieren; leere Abschnitte nicht indexieren.
- [ ] 13.4 Statische Ausgabe und MCP mit denselben Abschnittstexten/Ankern wie live prüfen; `npm run check:static` und `npm run check:mcp:static` ausführen.
- [ ] 13.5 Tests: Statik/MCP enthalten `templateSections`, Skill, Hierarchie und Registry-Leitfäden; Entwurf erscheint nicht; URLs/Anker stabil; Katalog und Fuss in der Projektion.

### Gate G

- [ ] G.G **Browser-Abnahme:** statische Seite ohne DB öffnen; MCP-Abfrage ohne DB; Import in isolierte DB und Wiederholungsimport; bestehende Inhalte/URLs/IDs/Freigaben erhalten; keine globalen DB-Seiten.

## Etappe H – Bootstrap-Neuarbeit

**Ziel:** 50 Entwurfsseiten über die geerbten Skills neu erarbeiten, prüfen, veröffentlichen.

- [x] 10.5 Für jede Seite Seitentyp und Skill-Bindung aus [inventory.md](inventory.md) übernehmen (geerbt, Override oder bewusst gelöst); fehlende/unklare Guide-Zuordnungen redaktionell bestätigen.
- [x] 10.6 Pro Seite den `SKILL.md` des effektiven Skills lesen, Quellen und offene Entscheidungen klären, die kanonischen Felder neu füllen; nicht vorhandene Konzepte leer lassen. Keine shadcn-Texte übernehmen und keine Regeln erfinden.
- [ ] 10.7 Jede überarbeitete Seite als Entwurf speichern, prüfen und erst nach Freigabe veröffentlichen; die Startseite zuletzt wieder veröffentlichen.
- [ ] 10.8 Tests/Stichproben: Entwürfe nicht in Portal/MCP/Statik; Admin sieht sie; keine versehentliche Veröffentlichung; Skill-Bindungszustand korrekt; Struktur kanonisch; leere Felder zulässig; keine Systemkennung; Bootstrap nicht als Referenzmuster.

### Gate H

- [ ] H.G **Browser-Abnahme:** alle Bootstrap-Seiten, Beispiele, schmale Ansicht, Tastatur; Startseite zuletzt veröffentlichen; keine shadcn-Texte; keine toten Links; Entwürfe vor Freigabe nicht öffentlich.

## Etappe I – Aufräumen und Abschluss

**Ziel:** System-Sonderfälle und Page-Reworks entfernen, Guard scharf, Doku, Abschlussbericht. Legacy-Fallback wird erst hier entfernt.

- [ ] 11.5 Page-Reworks klassifizieren und überführen: Inhalt in `template`/Blöcke, Darstellung als versionierter Deskriptor, Referenz als Seed; `registry.ts`-Slug-Map abbauen.
- [ ] 11.6 Feste shadcn-Bezüge und -Pfade in `layout-examples.tsx`, `content-layout-example.tsx`, `component-studies.tsx`, `color-page.tsx`, `documentation-nav.tsx`, `handbook-paths.ts`, `design-resources.ts`, `component-next-steps-data.ts`, `component-specimens.ts`, `demo.tsx`, `foundation-studies.tsx`, `color-page-values.ts`, `invoices/data.ts` und der shadcn-Beispielroute durch Daten ersetzen.
- [ ] 11.11 System-Sonderfälle aus Etappe C entfernen: `const shadcn`, `related`-Map, `ContentLayoutExample`, `content-layout-*`, `system === 'shadcn'` und `loadPageRework` aus den Routen nehmen, sobald alle Seiten migriert sind. Legacy-Fallback erst jetzt löschen.
- [ ] 11.9 `src/modules/reference-selection.ts` nach `scripts/lib/` verschieben, damit keine Laufzeitausnahme nötig ist; Guard ohne Laufzeitausnahmen scharf schalten.
- [ ] 11.10 Test: beide Systeme rendern dieselbe Folge; jede gebundene Darstellung lässt leere Abschnitte aus; drittes System ohne Codeänderung; Katalog ohne shadcn; symmetrische Regel ohne «erstes System».
- [x] 14.1 `docs/contracts/canonical-page-structure.md` (oder eine passende bestehende Contract-Seite) mit Struktur, optionalen Inhalten, `notes`, Hierarchie, Skill-Bindung, Code-Registry, Fuss, Katalog und Format 3 ergänzen.
- [x] 14.2 `docs/deployment/initial-content-import.md` und `docs/deployment/system-export.md` um Format 3, Kategorien, Hierarchie, Skills, `system.guidance` und Idempotenz aktualisieren.
- [x] 14.3 `docs/handbook/authoring/page-types-and-skills.md` als verbindliche Matrix referenzieren; nicht duplizieren.
- [x] 14.4 Agenteneinstieg `AGENTS.md` und `openspec/README.md` auf den neuen Entwurf verweisen; keine Implementierung vortäuschen.
- [ ] 14.5 Abschlussprüfungen ausführen: `npm run typecheck`, `npm run check:canonical-structure`, `npm run check:page-hierarchy`, `npm run check:system-independence`, `npm run check:component-catalog`, `npm run check:static`, `npm run check:mcp:static`, `npm run check:reference`, `openspec validate --all --strict --no-interactive`. Datenbankprüfungen nur isoliert.
- [ ] 14.6 Die redaktionelle Neuarbeitung der Bootstrap-Seiten als eigene Welle dokumentieren; nicht als Teil der technischen Migration ausgeben.
- [ ] 14.7 Releasefolgen gesondert beurteilen. Commit, Push und Veröffentlichung nur auf Nutzerauftrag.
- [ ] Legacy-Fallback entfernen (nur nach erfolgreicher Etappe C–H): alte shadcn-/Slug-/Blocknamen-Auswahl aus dem Renderpfad nehmen; verbleibende Legacy-Pfade dokumentieren.

### Gate I

- [ ] I.G **Browser-Abnahme:** beide Systeme, Admin, Suche, MCP, statische Ausgabe; keine Systemkennung im Laufzeitcode; keine toten Links; Legacy-Fallback entfernt; Abschlussbericht mit tatsächlichen Prüfungen und Grenzen.

## Etappe J – Abnahme-Nachbesserung

**Ziel:** Die in der Abnahme vom 2026-12-09 belegten Lücken schliessen. Keine neuen Fähigkeiten; die bereits spezifizierten Anforderungen werden durchgesetzt. Etappe J ist Voraussetzung für die Abnahme der Etappen A–G.

### J.1 Format 3 im Kundenformat (Blocker)

- [x] J.1.1 `scripts/lib/bootstrap-format.ts` validiert Format 3 (ein oder mehrere Systeme, Kategorien, Autoren-Skills, Medien) und liest Format 1/2 weiter; Seiten-, Eltern-, Home- und Contract-Prüfungen gelten je System, Slugs sind über alle Systeme eindeutig.
- [x] J.1.2 `scripts/lib/system-template.ts` liest Format 1/2/3 und erzeugt eine Format-3-Vorlage mit genau einem System; Kategorien und Skill-Verweise bleiben erhalten.
- [x] J.1.3 `scripts/lib/export-system.ts` schreibt Format 3 mit `structureRole`, `chapterRole`, `pathMode`, `authoringSkillMode`, `authoringSkill`, `catalogue`, `componentRelease`, `guidance`, Kategorien und Datenbank-Skills.
- [x] J.1.4 `scripts/validate-bootstrap.ts`, Admin-Download, Beispiel `docs/deployment/examples/system.json` und `scripts/admin-system-export.integration.ts` auf Format 3 umstellen; `npm run check:bootstrap` ist grün.
- [x] J.1.5 Tests: Format-3-Export wird akzeptiert, Format 1/2 bleiben gültig, alle Felder überstehen Export/Import, Kategorie- und Skill-Referenzen werden aufgelöst, Wiederimport ist idempotent.

### J.2 Struktur und Hierarchie durchsetzen

- [x] J.2.1 Strukturprüfung im Laufzeitpfad: unbekannter `pageType`, unbekannte Felder/Abschnitte und fremde `sectionKey` werden abgelehnt; Aufruf in `src/access/publication.ts` und in der Seitenvalidierung.
- [x] J.2.2 `pageType` als Pflichtfeld prüfen; Bestand migrieren oder begründet ausnehmen; fehlender Typ blockiert die Veröffentlichung mit klarer Meldung.
- [x] J.2.3 `validatePageHierarchy` prüft genau eine Startseite, Kapitelrollen, Unterkapitel nur unter Layout und die zulässige Tiefe; die Admin-Elternauswahl folgt denselben Regeln.
- [x] J.2.4 `contentHash` um `structureRole`, `chapterRole`, `pathMode`, `authoringSkillMode`, `authoringSkill`, `catalogue` und `template` erweitern, damit Strukturänderungen eine neue Freigabe verlangen.
- [x] J.2.5 `sectionKey` für freie Blöcke einführen und im Renderer nutzen; Blöcke ohne `sectionKey` als Legacy kennzeichnen, `blockName`-Heuristik nur als Fallback.
- [x] J.2.6 Tests: leere Abschnitte bleiben gültig; unbekannter Typ/Feld wird abgelehnt; Hierarchieverstoss wird abgelehnt; bestehende Seiten bleiben veröffentlichbar.

### J.3 Systemunabhängigkeit scharf

- [x] J.3.1 Guard um Pfadarrays, Slug-Maps, `slug === 'shadcn'` und `library`-Zuordnungen erweitern; `--enforce` in `check:system-independence` und `check:release`.
- [x] J.3.2 Gemeldete Laufzeitstellen abbauen: Abschnitts-/Komponentenroute, `handbook-paths`, `documentation-nav`, `component-catalogue-data`, `reference-selection`, `design-resources`, `invoices`, Layout-/Color-/Component-Studien, `component-next-steps-data`.
- [x] J.3.3 `check:canonical-structure` und `check:page-hierarchy` als Skripte anlegen oder die Tasks 14.5 auf bestehende Prüfungen umstellen.
- [x] J.3.4 Test: drittes System ohne Codeänderung; Katalog ohne shadcn; beide Systeme rendern dieselbe Folge; jede Darstellung lässt leere Abschnitte aus.

### J.4 Globale Leitfäden kanonisch

- [x] J.4.1 `pageScope: global|system`, `pageType`, `notes`, kanonische Abschnitte und Skill-Bindung für Registry-Einträge einführen.
- [x] J.4.2 Registry als Hierarchie (Wurzel und Kapitel) statt flacher Liste; die 14 bestehenden Leitfäden zuordnen.
- [x] J.4.3 System-/referenzspezifische Inhalte aus globalen Leitfäden entfernen (z. B. Button-Revisionen in `arve.komponenten-auswahl`).
- [x] J.4.4 Redirects generisch aus Daten ableiten statt `/systems/shadcn/`-Regex.
- [x] J.4.5 Suche, `list_documentation_tree` und MCP um globale Einträge mit `scope` ergänzen; `guidance`/`shared` ausweisen.
- [x] J.4.6 Admin: `system.guidance` als geordnete Auswahl mit Vorschau und Duplikatschutz; fehlende IDs melden statt still verwerfen.

### J.5 Autoren-Skills

- [x] J.5.1 Entwurf/Veröffentlichung und Lesezugriff: öffentlich nur veröffentlichte Datenbank-Skills; Entwürfe nur im Admin.
- [x] J.5.2 Version/Revision, Grössen- und Dateilimits sowie SHA-256-Prüfung gegen den Inhalt einführen.
- [x] J.5.3 Löschschutz für gebundene veröffentlichte Skills.
- [x] J.5.4 „Built-in kopieren“ mit `baseSkillId`; Built-in-IDs bleiben unveränderlich.
- [x] J.5.5 Kapitel-Standard im Laufzeitpfad auflösen, nicht nur im Admin-Panel; Admin-Auswahl installierter Skills je Seitentyp.
- [x] J.5.6 Datenbank-Skills in Statik/MCP exportieren; MCP mit Revision.

### J.6 Datenintegrität

- [x] J.6.1 Seed-Konflikte auf Katalogfelder, Template, Rollen und Bindungen ausdehnen; abweichende Kategorien/Skills melden statt still übernehmen.
- [x] J.6.2 Page-Reworks als Daten überführen und Legacy-Fallback entfernen (Etappe I).

### J.7 Abnahme

- [x] J.7.1 DB-Matrix in isolierten Schemas, frischer Statik-/MCP-Build und Browser-Abnahme A–G in einem echten Browser.
- [x] J.7.2 Abschlussbericht mit tatsächlichen Prüfungen, Grenzen und offenen Punkten.

### Gate J

- [ ] J.G **Abnahme:** `check:bootstrap` grün; Struktur- und Hierarchieprüfung im Veröffentlichungszweig aktiv; Guard scharf ohne Laufzeitverstösse; Format 3 verlustfrei; keine Entwürfe in Portal/Statik/MCP; Browser-Beleg für beide Systeme und globale Leitfäden.

## Etappe K – Nachprüfung Etappe J

**Ziel:** Die in der zweiten Abnahme belegten Lücken schliessen. Keine neuen Fähigkeiten.

### K.1 Guard und Laufzeitcode

- [x] K.1.1 Guard um `slug === '<system>'`, Objekt-Literale (`{system:'<system>'}`), JSX-Systemtexte, Slug-Maps und `designResources`-Zuordnungen erweitern; Arve-eigene Produkttexte (z. B. `arve-guide.tsx`) als klar begrenzte Ausnahme kennzeichnen.
- [x] K.1.2 Alle danach gemeldeten Laufzeitstellen abbauen: `reference-selection` nach `scripts/lib`, `design-resources` als Daten, `related`-Map durch Seiten-`externalLinks` ersetzen, `patterns`-Slugbranch durch `presentation`, Pilot-Map und Komponenten-Sondertexte neutralisieren.
- [x] K.1.3 Test: ein drittes System rendert ohne Systemlinks und ohne Pilot-/Katalog-Sonderfälle; Guard meldet 0 im Enforce-Modus.

### K.2 Format 3 verlustfrei

- [x] K.2.1 `authoringSkillSchema` um `status` und `revision` erweitern; Export/`exportSystem` und Capture schreiben beide Felder.
- [x] K.2.2 `importTemplate` importiert `authoringSkills` (anlegen/abweichen melden) und bindet Seiten korrekt.
- [x] K.2.3 `scripts/system-template.ts` (reference:export/import) akzeptiert Format 3 und normalisiert auf ein System; `docs/handbook/reference-template.md` angleichen.
- [x] K.2.4 Tests: Format-3-Roundtrip mit DB-Skill, Validator akzeptiert Skillstatus/-revision, Import ohne Skills bleibt gültig, Reference-CLI läuft.

### K.3 Kapitel-Skills

- [x] K.3.1 `resolvePageAuthoringSkill` liest einen Kapitel-Standard unabhängig von `authoringSkillMode` (ausser bewusst gelöst); Test nutzt echte Seed-Kapitel mit `inherit`.
- [x] K.3.2 Admin-Panel zeigt den geerbten Kapitel-Standard korrekt oder benennt ihn als beim Lesen aufgelöst; keine irreführende Anzeige.

### K.4 Globale Leitfäden

- [x] K.4.1 Restliche System-/Revisionsinhalte aus `arve.technische-anbindung` und `arve.release-stand` entfernen; Framework-Nennungen nur als Produktinformation belassen.
- [x] K.4.2 Test: globale Leitfäden enthalten keine Systempfade, keine Contract-Revisionen und keine systemgebundenen Regeln.

### K.5 Grenzen und Konflikte

- [x] K.5.1 Skill-Limits an `skillPackageLimits` angleichen (20 Dateien, 256 KB je Datei, 2 MB gesamt).
- [x] K.5.2 Seed-Skill-Konflikt revisionstolerant: fehlende Revision aus Dateien berechnen, sonst idempotenter Re-Import.
- [x] K.5.3 Tests für Limits, Revision und wiederholten Import.

### K.6 Hierarchie und Legacy-Felder

- [x] K.6.1 Entscheidung und Umsetzung zu Standalone-Seiten ohne Parent (Design: keine zusätzlichen Roots) sowie `chapterRole`/`pageType`-Prüfung; bestehende Seiten und Tests anpassen oder Abweichung begründet dokumentieren.
- [x] K.6.2 Legacy-Felder `accessibility`/`verification` prüfen: erhalten oder belegten Split migrieren; Ergebnis dokumentieren.

### Gate K

- [x] K.G **Abnahme:** Guard erkennt die neuen Muster und meldet 0; Format-3-Roundtrip inklusive Skills; Kapitel-Standard wirkt; globale Leitfäden systemfrei; Limits/Konflikte grün; Statik/MCP/Browser unverändert.

## Später / nicht beauftragt

**Nicht beauftragt; keine Umsetzung ohne eigenen Auftrag.** Die folgenden Schritte sind Zielarchitektur für eine spätere Produktschicht, keine offenen Aufgaben dieses Änderungssatzes.

- Entscheidung „inkrementell vs. volle Migration“ der Produkt-UI; Empfehlung inkrementell.
- Einführung von Radix/Tailwind/shadcn/ui, Abhängigkeits- und Bundle-Prüfung, CSS-Isolation, Dark Mode, Fokus/Screenreader.
- Gemeinsame Produkt-UI-Bausteine (Input, Button, Dialog, Tabs, Toast, Command Search) und Pilot Komponentensuche.
- Guard-Anpassung für erlaubte shadcn-UI-Imports; Systemkennungen bleiben verboten.
- Tests für Systemwechsel, UI-Import, Pilot-Suche und unveränderte CSS-Seiten.
- Dokumentation der Produktschicht und der Grenze zu dokumentierten Systemen.

## Offene Fragen und Reserven

- **Pflicht vs. leer:** Inhaltliche Abschnitte bleiben optional; nur Identitäts-/Strukturfelder sind Pflicht. Vor Etappe A bestätigen, dass keine fachliche Mindestpflicht eingeführt wird.
- **Rich-Text vs. Textarea:** `page.template` nutzt heute Textareas; Rich-Text für einzelne Abschnitte ist nicht entschieden und nicht Voraussetzung für die Etappen.
- **Redaktionsfreigabe:** Migration erzeugt Entwürfe/Fassungen, keine automatische Veröffentlichung; die Freigabe je Batch bleibt redaktionell.
- **Skill-Bindung:** optional und frei gestaltbar; kein Veröffentlichungszwang. DB-Skills sind Etappe F, globale Arve-Leitfäden Etappe E.
- **Globale Leitfäden:** Code-Registry, keine DB-Pages/kein globaler Seed; `system.guidance` ist Daten.
- **URL-Erhalt:** `pathMode` zuerst in Etappe B implementieren; Redirects statt stiller Brüche.
- **Bootstrap:** bis Etappe H Entwurf; keine vorläufigen Inhalte als Referenz.
- **Produkt-UI:** Zielarchitektur, nicht beauftragt.
