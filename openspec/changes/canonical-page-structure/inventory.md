# Inventar: Seiten, Abschnitte und Abbauplan

Stand: 9. Dezember 2026. Grundlage: `src/`, `scripts/content/handbook-snapshot.json` (Format 2) und eine programmatische Auswertung. Kein Laufzeit-, Datenbank- oder Browser-Nachweis. Vollständige Befunde: [analysis.md](analysis.md).

## 1. Seitenbestand

| System | Seiten | `component` | `foundation` | `guide` | `layout` | `overview` | `pattern` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| shadcn | 132 | 69 | 9 | 20 | 26 | 4 | 4 |
| Bootstrap | 50 | 30 | 8 | 0 | 4 | 4 | 4 |
| **Summe** | **182** | **99** | **17** | **20** | **30** | **8** | **8** |

Alle 182 Seiten haben leere `template`-Gruppen; die eigene Gruppe und alle vier bestehenden Gruppen (`foundation`, `layout`, `pattern`, `component`) sind leer. Keine Seite nutzt heute ein kanonisches Abschnittsfeld. Das ist nach der neuen Leitentscheidung kein Mangel: Inhalte sind optional.

Sonderfälle:

| Fall | Seiten | Behandlung |
| --- | --- | --- |
| Weiterleitung (`layout-redirect`) | `shadcn-card-grid-3-columns`, `shadcn-page-type-create`, `shadcn-wide-single-card` | Als Datenmerkmal kennzeichnen; keine Inhaltsstruktur, keine URL-Änderung |
| Systemstartseite | `shadcn-uebersicht` (0 Blöcke), `bootstrap-uebersicht` (4 Blöcke) | Eigener Startseitenfall; keine Inhaltsstruktur |
| Leere Foundation | `shadcn-icons-bewegung` (nur `destinations`) | Feld leer lassen, Block als Bericht prüfen |
| Guide nur shadcn | 20 shadcn-Guides, 0 Bootstrap-Guides | Registry bleibt für alle Systeme; Bootstrap-Felder bleiben leer |
| Leere Abschnitte | alle 182 Seiten | Zulässig; werden nicht gerendert und nicht als Fehler behandelt |

## 1a. Seitenhierarchie

### Ist-Zustand

**shadcn (132 Seiten):** 13 Roots; nur `shadcn-uebersicht` ist Startseite. Die Kapitel sind eigene Roots:

```
shadcn-grundlagen (9 Kinder, u. a. shadcn-farben)
shadcn-komponenten (71 Kinder, u. a. shadcn-button)
shadcn-patterns (8 Kinder, u. a. shadcn-formulare-validierung)
shadcn-layout (5 Kinder; darunter shadcn-page-layouts mit shadcn-main-sidebar)
```

Weitere Roots: `shadcn-barrierefreiheit`, `shadcn-card-grid-3-columns`, `shadcn-content-design`, `shadcn-datenvisualisierung` (6 Kinder), `shadcn-gestaltungs-pilot`, `shadcn-mitwirken` (3 Kinder), `shadcn-page-type-create`, `shadcn-wide-single-card`. Die Guide-Seiten `shadcn-frameworks` und `shadcn-komponenten-auswahl` hängen unter `shadcn-komponenten`; `shadcn-auswahl-und-suche`, `shadcn-destruktive-aktionen`, `shadcn-felder-und-fehlermeldungen`, `shadcn-systemzustaende` und `shadcn-tabellen-und-listen` hängen unter `shadcn-patterns` und passen nicht zu deren Kapitelrolle.

**Bootstrap (50 Seiten):** genau ein Root (`bootstrap-uebersicht`). `bootstrap-komponenten`, `bootstrap-patterns` und `bootstrap-layouts` hängen unter der Startseite. Die acht Foundation-Seiten hängen direkt an der Startseite; ein Grundlagen-Kapitel fehlt.

### Kanonische Zielstruktur

```
home
├── foundation chapter
│   └── foundation pages
├── component chapter
│   └── component pages
├── pattern chapter
│   └── pattern pages
├── layout chapter
│   ├── layout pages
│   └── layout subchapter
│       └── layout pages
└── guide chapter (optional)
    └── guide pages
```

Rollen: `structureRole` (`home|chapter|subchapter|page`) und `chapterRole` (`foundation|component|pattern|layout|guide|other`). Titel sind redaktionell. Kapitel dürfen leer bleiben.

### Zuordnung der bestehenden Seiten

| System | Massnahme |
| --- | --- |
| shadcn | `shadcn-grundlagen`, `shadcn-komponenten`, `shadcn-patterns`, `shadcn-layout` unter `shadcn-uebersicht` hängen |
| shadcn | `shadcn-datenvisualisierung` als Guide-Kapitel (`chapterRole: guide`) verwenden; die 6 Kinder bleiben Guide-Seiten |
| shadcn | `shadcn-barrierefreiheit`, `shadcn-content-design`, `shadcn-gestaltungs-pilot` als Guide-Seiten unter das Guide-Kapitel; `shadcn-mitwirken` und seine 3 Kinder ebenfalls dorthin (Kinder direkt, nicht als Unterkapitel) |
| shadcn | Guide-Seiten unter Komponenten/Patterns (`shadcn-frameworks`, `shadcn-komponenten-auswahl`, `shadcn-auswahl-und-suche`, `shadcn-destruktive-aktionen`, `shadcn-felder-und-fehlermeldungen`, `shadcn-systemzustaende`, `shadcn-tabellen-und-listen`) unter das Guide-Kapitel |
| shadcn | Drei `layout-redirect`-Seiten bleiben Layout-Seiten unter `shadcn-layout` |
| Bootstrap | `bootstrap-grundlagen` wird Grundlagen-Kapitel (`structureRole: chapter`, `chapterRole: foundation`); die übrigen 7 Foundation-Seiten werden Kinder |
| Bootstrap | `bootstrap-komponenten`, `bootstrap-patterns`, `bootstrap-layouts` bleiben Kapitel unter der Startseite; kein Guide-Kapitel, solange keine Guide-Seiten existieren |
| beide | Keine zusätzlichen Roots; nicht zuordenbare Seiten werden berichtet, nicht gelöscht |

Die Seitenzahl bleibt 182: Bei shadcn wird `shadcn-datenvisualisierung` zum Guide-Kapitel; bei Bootstrap wird `bootstrap-grundlagen` zum Grundlagen-Kapitel. Es wird keine neue Kapitelseite mit erfundenem Inhalt angelegt.

### URL-Erhalt

`src/docs/systems.ts` leitet `pagePath` heute nur für die ersten Segmente `layout` und `datenvisualisierung` aus der Hierarchie ab. Nach dem Umhängen der Kapitel unter die Startseite würde eine naive Ableitung die shadcn-Layout-URLs verändern oder flach machen. Die Migration prüft deshalb alle bestehenden Pfade und führt eine datengetriebene Pfadregel (`pathMode`) ein; Abweichungen brauchen eine Weiterleitung. Komponenten-URLs (`/components/<component>`) bleiben unverändert.

## 1b. Seitentyp und Autoren-Skill

Die verbindliche Matrix steht in [docs/handbook/authoring/page-types-and-skills.md](../../../docs/handbook/authoring/page-types-and-skills.md) und wird hier nicht dupliziert. Jede Seite erhält genau einen Seitentyp. Die Skill-Bindung ist optional und frei gestaltbar: Das Kapitel/Thema kann einen Standard-Skill tragen; die Seite erbt ihn, überschreibt ihn begründet oder löst die Bindung bewusst. Die folgenden Tabellen ordnen die 182 Seiten dieser Matrix zu und nennen die mögliche Skill-Familie. Ein gesetzter, aber nicht installierter/unzulässiger Skill ist ein Fehler; keine Bindung ist keiner.

Skill-Quellen heute: 13 Built-ins in `.agents/skills/`, ein Paket in `skill-packages/dev.arve.reference-skills/1.0.0`, keine Datenbank-Skills. Ziel ist hybrid: Kunden können Datenbank-Skills anlegen/kopieren, im CMS bearbeiten und Seiten/Kapitel neu binden; Built-ins und Pakete bleiben schreibgeschützt. Details: [design.md](design.md) Abschnitt 1d und [specs/authoring-skill-sources/spec.md](specs/authoring-skill-sources/spec.md).

| Seitentyp | Seiten | Skill-Zuordnung | Status |
| --- | ---: | --- | --- |
| `overview` (Startseite/Kapitel) | 8 | Startseitenvorlage/Struktur, kein fachlicher Skill | shadcn/Bootstrap bestehend; Kapitelrollen migrieren |
| `component` | 99 | `arve-component-handbook` | shadcn bestehend; Bootstrap vorläufig |
| `pattern` | 8 | `arve-pattern-handbook` | shadcn bestehend; Bootstrap vorläufig |
| `layout` | 30 | `arve-page-layouts-handbook`; für Unterkapitel ergänzend `arve-content-layouts-handbook`/`arve-page-types-handbook` | shadcn bestehend; Bootstrap vorläufig |
| `foundation` | 17 | themenspezifisch (siehe unten) | shadcn bestehend; Bootstrap vorläufig, `bootstrap-grundlagen` wird Kapitel |
| `guide` | 20 | themenspezifisch (siehe unten) | nur shadcn; Bootstrap hat keine Guides |

**Kapitel-Defaults und Overrides:** `component` → `arve-component-handbook`, `pattern` → `arve-pattern-handbook`, `layout` → `arve-page-layouts-handbook`, `guide` → themenabhängig (`arve-data-visualization-handbook` für Datenvisualisierung, `arve-page-types-handbook`/`arve-content-layouts-handbook` für Seiten-/Layoutthemen), `overview` → kein fachlicher Skill. Das Grundlagen-Kapitel hat keinen einzelnen Default; die Themenknoten bzw. Seiten tragen den Themenskill (Farbe, Typografie, Abstände, Form/Ebenen, Icons, Animation, Interaktion) als Override.

### Foundations

| Seite | Skill |
| --- | --- |
| `shadcn-abstaende`, `bootstrap-abstaende` | `arve-spacing-handbook` |
| `shadcn-bewegung`, `bootstrap-bewegung` | `arve-animation-handbook` |
| `shadcn-farben`, `shadcn-themes-und-zustaende`, `bootstrap-farben` | `arve-color-handbook` |
| `shadcn-form-und-ebenen`, `bootstrap-form-und-ebenen` | `arve-shape-layers-handbook` |
| `shadcn-icons`, `shadcn-icons-bewegung`, `bootstrap-icons` | `arve-icons-handbook` |
| `shadcn-interaktion`, `bootstrap-interaktion` | `arve-interaction-handbook` |
| `shadcn-typografie`, `bootstrap-typografie` | `arve-typography-handbook` |
| `bootstrap-grundlagen` | Kein fachlicher Skill: wird Grundlagen-Kapitel (`chapterRole: foundation`) |

### Guides (nur shadcn)

| Seite | Vorgeschlagener Skill | Bemerkung |
| --- | --- | --- |
| `shadcn-datenvisualisierung-*` (6 Seiten) | `arve-data-visualization-handbook` | eindeutig |
| `shadcn-auswahl-und-suche` | `arve-pattern-handbook` | pattern-nah |
| `shadcn-barrierefreiheit` | `arve-interaction-handbook` | Fokus/Tastatur |
| `shadcn-content-design` | `arve-pattern-handbook` | Formulare/Meldungen |
| `shadcn-destruktive-aktionen` | `arve-pattern-handbook` | Pattern-nah |
| `shadcn-felder-und-fehlermeldungen` | `arve-pattern-handbook` | Formular-Pattern |
| `shadcn-frameworks` | `arve-page-types-handbook` | Seiten-/Plattformthema |
| `shadcn-gestaltungs-pilot` | `arve-page-types-handbook` | Projekt-/Seitenthema |
| `shadcn-komponenten-auswahl` | `arve-component-handbook` | komponentennah, zu bestätigen |
| `shadcn-mitwirken` | `arve-page-types-handbook` | Beitrag/Struktur |
| `shadcn-referenz-pflegen` | `arve-page-types-handbook` | Struktur/Pflege |
| `shadcn-release-stand` | `arve-page-types-handbook` | Struktur/Version |
| `shadcn-systemzustaende` | `arve-pattern-handbook` | Zustände/Pattern |
| `shadcn-tabellen-und-listen` | `arve-content-layouts-handbook` | Inhaltsanordnung |
| `shadcn-technische-anbindung` | `arve-page-types-handbook` | Struktur/Technik |

Die Zuordnungen für pattern-/komponentennahe Guides sind Vorschläge; die Redaktion bestätigt sie vor der Neuarbeitung. Keine Seite bleibt ohne Zuordnung; `overview`-Startseiten und Kapitel haben bewusst keinen fachlichen Skill.

### Bootstrap als vorläufiger Bestand

Die 50 Bootstrap-Seiten (30 Komponenten) sind ohne Skill-Zuordnung und mit eigenen Annahmen entstanden. Das ist ein Prozessfehler, kein Muster. Sie werden in [analysis.md](analysis.md) belegt und in einer eigenen Welle (Aufgaben 10) über die Skills neu erarbeitet.

Bis zur Neuarbeitung werden alle 50 Bootstrap-Seiten auf `_status: draft` gesetzt. Sie bleiben im Admin sichtbar, erscheinen aber nicht in Portal, Suche, MCP oder statischer Ausgabe. Der veröffentlichte Referenz-Seed/Statik darf sie nicht als veröffentlicht enthalten; die lokale Autorendatenbank behält sie als Entwürfe. Die technische Strukturmigration (Aufgaben 4–6) füllt keine Inhalte auf; sie ordnet nur Seitentyp, Skill und kanonische Felder zu und lässt fehlende Konzepte leer. Nach der Skill-Neuarbeitung werden die Seiten einzeln geprüft und wieder veröffentlicht.

**Befund Systemhülle:** Mit 0 veröffentlichten Bootstrap-Seiten liefern die Komponentenrouten 404, `/systems/bootstrap` aber HTTP 200 mit leerer Hülle. Ursache: `src/app/(docs)/systems/[system]/page.tsx` prüft nur System und Dokumentationsobjekt, nicht die veröffentlichte Startseite. Die Migration muss ein System ohne veröffentlichte Startseite öffentlich unsichtbar machen (404 oder Ausschluss aus Navigation/Suche/Statik/MCP) und die Entwürfe nur im Admin zeigen.

Der analysierte Snapshot führt die 50 Bootstrap-Seiten noch als `published`, obwohl die Autorendatenbank/Vorschau 0 veröffentlicht. Er ist veraltet und muss vor der Statik-/MCP-Ausgabe neu erfasst werden, damit die vorläufigen Inhalte nicht als Referenz erscheinen.

**Erststart-Entscheidung:** Für `ARVE_REFERENCE_SYSTEMS=bootstrap|both` bis zur Neubearbeitung: (a) nicht verfügbar, (b) leeres Bootstrap-System, (c) Entwürfe als Autorenbestand importieren. Empfehlung: (a) oder (b), damit keine vorläufigen Inhalte als Referenz erscheinen; keine stillen Entwürfe im Erststart.

## 1d. Arves Produktschicht

| Befund | Wert |
| --- | --- |
| Tailwind/Radix/shadcn in `package.json` | keine |
| Eigene UI | custom CSS/React |
| shadcn | Contract-Bibliothek/Beispiele, nicht App-UI |
| Komponentensuche | eigene React-Suche in `src/docs/component-catalogue.tsx` |

Die Produktschicht ist als Zielarchitektur dokumentiert, aber **nicht beauftragt**. Keine Abhängigkeiten, keine UI-Migration, keine Änderung an Admin/Portal. Ein späterer Pilot (Komponentensuche) und die Guard-Anpassung sind in [tasks.md](tasks.md) unter „Später / nicht beauftragt“ geführt.

## 1e. Globale Arve-Leitfäden

Viele shadcn-Guides sind allgemein. Sie werden aus dem DB-/Seed-Bestand in eine mitgelieferte Code-Registry überführt; `pageScope: global` beschreibt diese Code-Einträge, nicht DB-Seiten. Systemgebundene Seiten bleiben im System. Arves eigene Texte (`/handbuch`, Skills, Admin-/Produkttexte) bleiben generell Code/Dateisystem.

| Kandidat | Heutige URL | Ziel |
| --- | --- | --- |
| `shadcn-gestaltungs-pilot` | `/systems/shadcn/gestaltungs-pilot` | Code-Registry, Kapitel `method` |
| `shadcn-barrierefreiheit` | `/systems/shadcn/barrierefreiheit` | Code-Registry, Kapitel `accessibility` |
| `shadcn-content-design` | `/systems/shadcn/content-design` | Code-Registry, Kapitel `method` |
| `shadcn-mitwirken` | `/systems/shadcn/mitwirken` | Code-Registry, Kapitel `contribute` |
| `shadcn-komponenten-auswahl` | `/systems/shadcn/komponenten-auswahl` | Code-Registry, Kapitel `method` |
| `shadcn-auswahl-und-suche` | `/systems/shadcn/auswahl-und-suche` | Code-Registry, Kapitel `method` |
| `shadcn-destruktive-aktionen` | `/systems/shadcn/destruktive-aktionen` | Code-Registry, Kapitel `method` |
| `shadcn-felder-und-fehlermeldungen` | `/systems/shadcn/felder-und-fehlermeldungen` | Code-Registry, Kapitel `method` |
| `shadcn-systemzustaende` | `/systems/shadcn/systemzustaende` | Code-Registry, Kapitel `method` |
| `shadcn-tabellen-und-listen` | `/systems/shadcn/tabellen-und-listen` | Code-Registry, Kapitel `method` |
| `shadcn-frameworks` | `/systems/shadcn/frameworks` | Code-Registry, Kapitel `operations` |
| `shadcn-referenz-pflegen` | `/systems/shadcn/referenz-pflegen` | Code-Registry, Kapitel `operations` |
| `shadcn-release-stand` | `/systems/shadcn/release-stand` | Code-Registry, Kapitel `operations` |
| `shadcn-technische-anbindung` | `/systems/shadcn/technische-anbindung` | Code-Registry, Kapitel `operations` |
| `shadcn-datenvisualisierung-beschriftung-achsen-legenden` | `/systems/shadcn/datenvisualisierung/beschriftung-achsen-legenden` | Code-Registry, Kapitel `method` |
| `shadcn-datenvisualisierung-chart-typen` | `/systems/shadcn/datenvisualisierung/chart-typen` | Code-Registry, Kapitel `method` |
| `shadcn-datenvisualisierung-charts-einordnen` | `/systems/shadcn/datenvisualisierung/charts-einordnen` | Code-Registry, Kapitel `method` |
| `shadcn-datenvisualisierung-interaktion-und-kleine-ansichten` | `/systems/shadcn/datenvisualisierung/interaktion-und-kleine-ansichten` | Code-Registry, Kapitel `method` |
| `shadcn-datenvisualisierung-zugaenglichkeit` | `/systems/shadcn/datenvisualisierung/zugaenglichkeit` | Code-Registry, Kapitel `method` |
| `shadcn-datenvisualisierung-chart-paletten` | `/systems/shadcn/datenvisualisierung/chart-paletten` | systemgebunden (Tokens/Paletten) |
| `shadcn-page-types` | `/systems/shadcn/layout/page-types` | Prüffall: Methodik Code, Beispielkinder systemgebunden |
| `shadcn-content-layouts` | `/systems/shadcn/layout/content-layouts` | Prüffall: Methodik Code, Beispielkinder systemgebunden |

Die Code-Registry enthält eine Wurzel „Arve-Handbuch“ plus Kapitel `method`, `accessibility`, `operations`, `contribute`, optional `other` sowie die mitgelieferten Seiten. Die bestehenden `/handbuch`-Seiten (`autoren-skills`, `rechte-und-freigabe`, …) bleiben unverändert; globale Leitfäden liegen unter `/handbuch/wissen/<slug>`. Keine DB-Pages, kein globaler Seed.

Seitenzahl: 182 bestehende Seiten. Die verschobenen Kandidaten verlassen den DB-Bestand und werden Code-Einträge; dadurch sinkt die DB-Seitenzahl, die Gesamtzahl der Inhalte bleibt erhalten. `shadcn-datenvisualisierung-chart-paletten` bleibt systemgebunden und braucht einen System-Parent; `shadcn-page-types`/`shadcn-content-layouts` werden vor der Überführung in Methodik und Beispielkinder getrennt.

**Sidebar-Befund:** `src/docs/documentation-nav.tsx` rendert heute einen einzigen Systembaum und filtert drei feste shadcn-Pfade; es gibt keine Scope-Kennzeichnung und keine kuratierte Guidance-Zuordnung. Ziel ist eine Sidebar mit primärem Bereich „Design-System“ und sekundärem, einklappbarem Bereich „Arbeitshilfen aus Arve“. `system.guidance` verweist auf IDs der Code-Registry; die Inhalte selbst bleiben Code.

## 2. Blockfolgen heute

### Komponenten

| System | Seiten | Folge |
| --- | ---: | --- |
| shadcn | 69 | `usage,example,extensionExample,anatomy,variants,states,labels,keyboard,semantics,sources` |
| Bootstrap | 29 | `usage,example,anatomy,states,accessibility,extensionExample` |
| Bootstrap | 1 (`bootstrap-button`) | `usage,example,variants,states,labels,extensionExample` |

Die Auftragsnotiz nennt für shadcn neun Blöcke ohne `extensionExample`; tatsächlich sind es zehn. `extensionExample` wird dem kanonischen Abschnitt `example` zugeordnet. Bootstrap hat keinen einheitlichen Komponentenstandard; 29 Seiten folgen sechs Blöcken, eine Seite weicht ab. Fehlende Abschnitte bleiben nach der Migration leer.

### Foundations

| System | Seiten | Verschiedene Folgen | Beispiele |
| --- | ---: | ---: | --- |
| shadcn | 9 | 9 | `col-*`, `type-*`, `space-*`, `shape-*`, `icon-*`, `anm-*`, `interaction-*`, `destinations` |
| Bootstrap | 8 | 8 | `roles,contrast,subtle,grays,modes`; `scale,grouping,layout,density,responsive`; `stack,scale,weights,helpers,checks` |

Die Folgen sind seitenindividuell. Eine Zuordnung über Präfixe allein reicht nicht; die Migration braucht eine Tabelle je Seite und einen Bericht für nicht zuordenbare Blöcke. Nicht vorhandene Konzepte bleiben leer.

### Patterns

| System | Seiten | Folge |
| --- | ---: | --- |
| shadcn | 4 | vier unterschiedliche Folgen (`catalog-*`, `states-*`, `search-*`, `forms-history-*`) |
| Bootstrap | 4 | identisch `task,flow,states,accessibility` |

### Layouts

| System | Seiten | Verschiedene Folgen | Beobachtung |
| --- | ---: | ---: | --- |
| shadcn | 26 | 21 | überwiegend `layout-guide,guide-visual-*,guide-rules,guide-adapt,guide-related,guide-evidence`; drei Weiterleitungen |
| Bootstrap | 4 | 2 | `purpose,regions|grid,responsive,accessibility` |

### Overviews und Guides

| System | Typ | Seiten | Beobachtung |
| --- | --- | ---: | --- |
| shadcn | overview | 4 | `grundlagen` (Karten/Studien), `komponenten` (Katalog/Previews), `datenvisualisierung` (dv-*), `uebersicht` (leer, Startseite) |
| Bootstrap | overview | 4 | `uebersicht` (`intro,start,examples,boundaries`), drei Katalogseiten (`intro,list`) |
| shadcn | guide | 20 | 20 unterschiedliche Folgen; viele `*-example,*-rules,*-evidence` |
| Bootstrap | guide | 0 | keine; Felder bleiben leer |

## 3. Kanonische Zuordnung

Zielstruktur aus [design.md](design.md). Alle inhaltlichen Abschnitte sind optional; `notes` gilt universell. Fehlt ein Konzept, bleibt das Feld leer.

| Seitentyp | Kanonische Abschnitte |
| --- | --- |
| `foundation` | `purpose`, `roles`, `source`, `accessibility` |
| `layout` | `purpose`, `regions`, `grid`, `responsive`, `accessibility` |
| `pattern` | `task`, `usage`, `flow`, `states`, `accessibility` |
| `component` | `usage`, `example`, `anatomy`, `variants`, `states`, `labels`, `keyboard`, `semantics`, `sources` |
| `overview` | `purpose`, `start`, `examples`, `boundaries`, `sources` |
| `guide` | `task`, `example`, `rules`, `states`, `sources` |
| **universell** | `notes` („Weitere Hinweise“) |

Zuordnungsregeln für die Migration:

- **Komponenten:** `usage` → `usage`; `example`/`extensionExample` → `example`; `anatomy` → `anatomy`; `variants` → `variants`; `states` → `states`; `labels` → `labels`; `keyboard` → `keyboard`; `semantics` → `semantics`; `sources` → `sources`. Das bestehende Feld `accessibility` wird auf `labels`/`keyboard`/`semantics` aufgeteilt; `verification` wird `sources`. Wenn eine Aufteilung nicht eindeutig ist, wird der Block als Bericht ausgegeben; das Zielfeld bleibt leer.
- **Foundations:** `col-*`/`type-*`/`space-*`/`shape-*`/`icon-*`/`anm-*` werden anhand der Seitenüberschrift und des Blockinhalts den vier Feldern zugeordnet. `*-sources`/`*-evidence` → `source`; `*-checks`/`*-review`/`access-*` → `accessibility`; Einleitungen → `purpose`; Rollen-/Anwendungsblöcke → `roles`. Nicht vorhandene Konzepte bleiben leer.
- **Patterns:** `task`/`goals` → `task`; `usage`/`rules` → `usage`; `flow`/`connections`/`steps` → `flow`; `states`/`*-state-*` → `states`; `accessibility`/`a11y` → `accessibility`.
- **Layouts:** `purpose`/`layout-guide` → `purpose`; `regions`/`guide-visual-*` → `regions`; `grid`/`scale`/`container` → `grid`; `responsive`/`adapt` → `responsive`; `accessibility`/`evidence` → `accessibility`.
- **Overviews:** `intro`/`scope` → `purpose`; `start`/`catalog-intro` → `start`; `examples`/`preview-*`/`list`/`study` → `examples`; `boundaries`/`limits` → `boundaries`; `sources`/`evidence` → `sources`.
- **Guides:** `*-intro`/`goals`/`task` → `task`; `*-example`/`demo` → `example`; `*-rules`/`checks`/`limits` → `rules`; `*-states`/`state-*` → `states`; `*-sources`/`evidence` → `sources`.
- **Allgemeiner Freitext:** Nicht zuordenbare, aber fachlich wichtige Besonderheiten können nach redaktioneller Prüfung in `notes` übernommen werden. Sie werden nicht automatisch dorthin verschoben.
- **Nicht zuordenbar:** historische `original-*`, `*-history-*`, `*-archive-*`, doppelte Studien und freie Textblöcke ohne eindeutigen Abschnitt. Sie werden im Bericht mit Seite, Blockname, Blocktyp und Textanfang ausgegeben, nicht gelöscht. Die Redaktion entscheidet über Übernahme, `notes`, Archiv oder Löschung. Es werden keine Inhalte erfunden.

## 4. Migrationswellen

| Welle | Umfang | Inhalt | Prüfung |
| --- | ---: | --- | --- |
| 0a | 5 | Drei Weiterleitungen und zwei Startseiten als Sonderfälle markieren | Keine Inhaltsstruktur; URLs bleiben |
| 0b | 182 | Hierarchie: shadcn-Kapitel unter die Startseite, Guide-Kapitel, Bootstrap-Grundlagen-Kapitel | Eine Wurzel, Kapitelrollen, Unterkapitel nur für Layouts, URL-Vergleich |
| 0c | 20+ | Globale Leitfäden klassifizieren; Code-Registry mit Wurzel/Kapiteln aufbauen; DB-Seiten entfernen; Redirects | Keine Systemkennung, Inhalte/IDs/Freigaben erhalten, `/handbuch/wissen/<slug>` |
| 1 | 2 | Pilot: je eine Komponentenseite in shadcn und Bootstrap | Gleiche Abschnittsfolge, gleicher Fuss, Seitentyp/Skill, leere Felder zulässig |
| 2 | 99 | Komponenten (shadcn 69, Bootstrap 30) | Neun Abschnitte als Struktur, optionaler Skill-Bindungszustand, Inhalte soweit vorhanden; fehlende Felder leer |
| 3 | 38 | Patterns 8 + Layouts 30 | Abschnittsfolge, optionaler Skill-Bindungszustand, `layout-redirect`-Sonderfall, `content-layout-*` |
| 4 | 45 | Foundations 17 + Guides 20 + Overviews 8 | Abschnittsfolge, Themenskill optional, Startseiten-Sonderfall, Bericht |
| 5 | — | Katalogkategorien und Katalogmetadaten für 99 Komponenten | Katalogfilter, optionaler Fallback „Weitere Komponenten“ |
| 6 | — | `componentRelease` und Fuss | Header/Fuss, Version optional, „Stand nicht deklariert“ |
| 6b | 50 | Bootstrap auf Entwurf setzen | 0 veröffentlicht; System ohne Startseite öffentlich unsichtbar; Admin zeigt Entwürfe |
| 7 | — | Seeds/Format 3, Statik/MCP | Export/Import, Idempotenz, leere Werte, Hierarchie, Bindungszustand |
| 8 | 50 | Bootstrap-Inhalte über Skills neu erarbeiten | Eigene redaktionelle Welle; vorläufige Texte ersetzen, keine shadcn-Texte übernehmen; danach veröffentlichen |

Die Wellen 2–4 erfassen zusammen 182 Seiten (99 + 38 + 45). Darin sind die fünf Sonderfälle enthalten: drei Weiterleitungen und zwei Startseiten werden markiert, aber nicht als Inhaltsseiten migriert; effektiv werden 177 Inhaltsseiten bearbeitet. Die zwei Pilotseiten sind Teil der 99 Komponenten und keine zusätzliche Welle. Welle 0b ändert nur die Elternstruktur und Rollen, nicht die Inhalte. Welle 0c überführt die globalen Kandidaten aus DB/Seed in die Code-Registry; von den 20 shadcn-Guides bleiben `shadcn-datenvisualisierung-chart-paletten` und ggf. Prüffälle systemgebunden, die übrigen werden Code-Einträge. Welle 6b setzt die 50 Bootstrap-Seiten auf Entwurf und macht das System ohne veröffentlichte Startseite öffentlich unsichtbar. Welle 8 ist eine redaktionelle Neuarbeitung der 50 Bootstrap-Seiten und keine technische Migration. Die Redaktion kann Wellen zusammenlegen, aber nicht die Reihenfolge „Pilot vor Masse“ überspringen. In keiner technischen Welle werden fehlende Inhalte aufgefüllt.

## 5. System-Sonderfälle: Abbauplan

### 5.1 Laufzeitcode

| Datei | Zeilen/Stelle | Typ | Abbau |
| --- | --- | --- | --- |
| `src/app/(docs)/systems/[system]/[...section]/page.tsx` | 38–55, 86–101, 115–119 | Systembranch, feste Links, `section === 'komponenten'`/Slug-Fälle | Durch Datenbindung/Renderer ersetzen; `related`-Map in Seiteninhalt/Seed |
| `src/app/(docs)/systems/[system]/components/[component]/page.tsx` | 48–49 | Systembranch, Rework-Auswahl | Gemeinsamer Renderer; Rework als gebundene Darstellung oder Inhalt |
| `src/docs/component-catalogue-data.ts` | 13, 115 | Kuratierte Map, Pfadprüfung | Kategorien/Metadaten in CMS; Pfadprüfung entfernen; fehlende Kategorie → „Weitere Komponenten“ |
| `src/docs/component-catalogue.tsx` | 14–29 | shadcn-Erkennung, Sonderhilfen | Generischer Katalog; Hilfe als redaktioneller Block/Seitenfeld |
| `src/docs/component-next-steps-data.ts` | 50 | `system === 'shadcn'` | Zuordnung in CMS/Seed oder generische Regel |
| `src/docs/design-resources.ts` | 5 | `system: 'shadcn'`-Registry | Ressourcen an Seite/System binden |
| `src/docs/color-page.tsx` | 79 | feste shadcn-Ziele | Ziele aus Seite/Seed |
| `src/modules/native/component-specimens.ts` | 14–17 | `system: 'shadcn'`-Optionen | Beispieloptionen als Modul-/Systemdaten |
| `src/docs/documentation-nav.tsx` | 14 | Pfad-Array | Ausblendung als Seitenfeld/Navigationsmetadatum |
| `src/docs/handbook-paths.ts` | 6 | shadcn-Regex | Normalisierung mit Systemparameter |
| `src/docs/layout-examples.tsx` | 11, 25, 31 | feste shadcn-Pfade | Beispielziele aus Daten |
| `src/docs/content-layout-example.tsx` | 24 | feste shadcn-Pfade | Ziele aus Daten |
| `src/docs/component-studies.tsx` | 31 | feste shadcn-Komponentenpfade | System/Path als Eingabe |
| `src/docs/arve-guide.tsx` | 35, 52 | feste shadcn-Referenzlinks | Referenzziel aus Konfiguration/Seite |
| `src/docs/invoices/data.ts`, `src/app/(docs)/systems/shadcn/beispiele/rechnungen/layout.tsx` | gesamt | feste shadcn-Beispielroute | Beispiel als Daten/Modul oder Seed |
| `src/docs/demo.tsx` | 3, 24, 27 | direkte shadcn-Demo-Imports | Beispielregistry/Modul |
| `src/docs/foundation-studies.tsx`, `src/docs/color-page-values.ts` | 1–2 | direkte shadcn-Token-Imports | Tokens aus gebundenem Contract/System |
| `src/docs/page-reworks/` | 3 Dateien mit Pfaden, 48 Loader | redaktioneller Inhalt, Slug-Auswahl | Inhalte in Seeds/CMS; generische Renderer |
| `src/docs/site-menu.tsx` | 6 | Kommentar | Bereinigen |
| `src/collections/page-presentation-card.ts` | 27 | Beispieltext | Entpersonalisieren |

### 5.2 Contract-/Bibliothekskennungen und Setup-Auswahl

Diese Stellen sind keine Systembranches und werden nicht mit dem System-Guard verfolgt; sie werden aber als Bibliotheksdaten dokumentiert und, wo nötig, generisch parametrisiert:

| Datei | Stelle | Behandlung |
| --- | --- | --- |
| `src/contracts/catalog.ts` | 61 | `library: 'shadcn'` bleibt Contract-Daten; generischer Bibliotheksparameter |
| `src/contracts/mcp-library-skills.ts` | 23 | `library === 'shadcn'` bleibt Bibliothekskennung |
| `src/docs/component-comparison-data.ts` | 39 | Revision aus gebundenem Contract, nicht fest |
| `src/docs/component-editorial.ts` | 10 | `library: 'shadcn'` zu `string` verallgemeinern |
| `src/contracts/current-reference.ts` | 2 | Referenzrevision bleibt Konstante |
| `src/modules/reference-selection.ts` | 1, 21 | Nur Setup-Skript; nach `scripts/lib/` verschieben, keine Laufzeitausnahme |

### 5.3 Guard-Regeln

`scripts/check-system-independence.ts` prüft Laufzeitcode unter `src/` auf:

- `system`/`designSystem`/`systemSlug`/`pageSystem` gegen String-Literale,
- `section`/`slug`/`rendererKey` gegen bekannte Seitenslugs,
- `/systems/<slug>`-Literale in Laufzeit-UI-Dateien,
- Arrays fester `/systems/...`-Pfade,
- feste `page-reworks`-Slug-Maps.

Ausnahmen: `scripts/**` und `**/*.test.ts`. `library`/`contract.library` sind keine Ausnahme, sondern per Definition keine Systemkennung; der Guard prüft sie nicht als Systembranch. Kein „erstes System“-Fallback. Der Guard wird mit einer absichtlich fehlerhaften Fixture getestet.

## 6. Page-Reworks

| Kennzahl | Wert |
| --- | ---: |
| Dateien in `src/docs/page-reworks/` | 100 |
| Loader in `registry.ts` | 48 |
| Dateien mit `/systems/shadcn` | 3 (`main-sidebar.tsx`, `suchen-filtern.tsx`, `tabellen-und-listen.tsx`) |
| Systemauswahl | `src === 'shadcn'` in der Route, Slug-Map im Registry |

Überführung:

1. Reine Text-/Tabelleninhalte → `page.template` oder Blöcke mit `sectionKey`, Export als Seed. Fehlende Konzepte bleiben leer.
2. Layoutspezifische Darsteller → generische, versionierte Präsentationen (z. B. `arve.layout-guide`, `arve.content-layout`), in der Datenbank gebunden.
3. Feste shadcn-Referenzen → Beispielpaket/Seed-Inhalt, nicht Laufzeitbranch.

Die 48 Loader werden nicht pauschal gelöscht. Jeder Eintrag erhält eine Klassifikation (Inhalt/Darstellung/Referenz) und einen Nachweis, dass keine URL und kein freigegebener Inhalt verloren geht.

## 7. Katalog

| Kennzahl | Wert |
| --- | ---: |
| Hartkodierte Gruppen | 6 (`choose`, `write`, `data`, `feedback`, `navigate`, `talk`) |
| Kuratierte Einträge | 69 |
| Pfadprüfung | `catalogueMeta()` nur `/systems/shadcn/components/` |
| Fallback | `group: 'other'` |
| shadcn-Sonderfälle | Combobox/Select/Native Select, Datum, Auswahl-Links, Framework-Link |

Ziel:

- `catalogue-categories` als CMS-Sammlung (Titel, Hinweis, Reihenfolge).
- `page.catalogue` mit `category`, `description`, `keywords`, `shape`; alle Felder optional.
- 99 Komponenten erhalten Kategorie/Beschreibung/Suchbegriffe/Miniaturform, soweit vorhanden; fehlende Kategorien bleiben ohne Fehler.
- `catalogueMeta()` liest Seitenfelder; kein Pfadcheck, kein systemabhängiger Fallback. Fehlt die Kategorie, erscheint der Eintrag unter „Weitere Komponenten“ (`other`).
- Der Katalog wird über `arve.component-catalogue@1.0.0` gebunden; der Pattern-Katalog über `arve.pattern-catalog@1.0.0`.
- Die bisherigen shadcn-Hilfen werden redaktionelle Blöcke/Seitenfelder.
- `src/docs/component-catalogue-data.test.ts` erwartet den `other`-Fallback für unbekannte Pfade. Der Test wird auf „fehlende Kategorie → `other`/Weitere Komponenten“ umgestellt; `scripts/check-component-catalog.ts` prüft heute nur shadcn und wird um ein System ohne shadcn ergänzt.

## 8. Seeds und Export

| Datei | Heute | Änderung |
| --- | --- | --- |
| `scripts/content/handbook-snapshot.json` | Format 2, zwei Systeme, keine Kategorien | Format 3 mit `catalogueCategories`, `page.catalogue`, `template`-Werten (auch leer), `notes`, `componentRelease` (optional) |
| `scripts/bootstrap-handbook.ts` | Format 1/2, `pageFields` ohne Katalog | Format 3, Kategorien, Katalogfelder; Konflikte statt Überschreiben; leere Werte zulässig |
| `scripts/lib/system-template.ts` | Format 1/2, `prepareTemplate` löscht `componentRelease` bei Kopie | Format 3 lesen; Kopie behält bewusst keinen fremden Release; leere Felder zulässig |
| `scripts/lib/export-system.ts` | Format 2, `pick` ohne Katalog | Format 3, Kategorien/Katalogfelder/Release; leere Werte zulässig |
| `scripts/bootstrap-handbook-export.ts` | Format 2, `componentRelease` nur wenn vorhanden | Format 3, Kategorien, Katalogfelder; fehlender Release wird als leer exportiert |
| `scripts/setup-reference.ts` | `ARVE_REFERENCE_SYSTEMS` | unverändert; Kategorien systemunabhängig |
| `scripts/lib/initial-content.ts` | Erstimport-Schutz | unverändert; Format 3 unterstützen |

Export-/Import-Tests:

- beide Systeme exportieren und in eine leere Datenbank importieren,
- nur ein System (`ARVE_REFERENCE_SYSTEMS=bootstrap` bzw. `shadcn`) importieren,
- Seed ohne Kategorien (Format 2) bleibt lesbar,
- Seed mit ausschliesslich leeren Abschnitten/Kategorien importieren,
- wiederholter Import erhält bestehende Inhalte und meldet Konflikte,
- Kategorien werden nicht überschrieben,
- bestehende URLs, IDs und Freigaben bleiben.

## 9. Reihenfolge des Abbaus

1. Guard und Inventar scharf stellen; Hotspots als „bekannt“ markieren (kein Verhalten ändern).
2. Globale Struktur-Registry, `page.template` inklusive `notes`, `sectionKey`, `structureRole`/`chapterRole`, `authoringSkill`, Strukturprüfung (nur bekannte Felder/Seitentyp/Hierarchie/Skill) und Admin-Panel.
3. Hierarchie migrieren: eine Wurzel, Kapitelrollen, Bootstrap-Grundlagen-Kapitel, shadcn-Guide-Kapitel, URL-Vergleich; keine Inhaltsänderung.
4. Pilotseiten; danach Komponenten, Patterns/Layouts, Foundations/Guides/Overviews. Leere Felder bleiben leer.
5. Katalog und Fuss/Version (Version optional, Kategorie optional).
6. Reworks in Seeds/Präsentationen überführen; Systembranches entfernen.
7. Format-3-Export/Import; Statik/MCP/Suche.
8. Guard ohne Ausnahmen für Systemkennungen.
9. Eigene Welle: Bootstrap-Inhalte über Skills neu erarbeiten; keine shadcn-Texte übernehmen.
10. Redaktionelle UX-Überarbeitung der übrigen Seiten als Folgeauftrag.
