# Kanonischer Seitenaufbau und Systemunabhängigkeit

## Context

Geprüft am 9. Dezember 2026 im Arve-Repository, Arbeitsstand Commit `0b5b6bb08749adcf6580e01b189841e5a1aaafcf`. Der Snapshot `scripts/content/handbook-snapshot.json` lag als geänderte Arbeitskopie vor. Beobachtungen sind Quellbefunde und eine programmatische Auswertung, kein Laufzeitnachweis. Die vollständige Zahlengrundlage steht in [analysis.md](analysis.md).

| Quelle | Beobachtung |
| --- | --- |
| [src/docs/page-templates.ts](../../../src/docs/page-templates.ts) | Vier optionale Seitentypen; `overview` und `guide` fehlen; keine Pflicht-/Reihenfolge-Metadaten; `readTemplate()` liefert für alle 182 Seiten `[]`. |
| [src/collections/Pages.ts](../../../src/collections/Pages.ts) | `template` ist eine optionale Gruppe; kein Hook prüft Abschnittsstruktur oder Seitentyp; keine Katalogfelder, keine Hierarchierollen, kein `authoringSkill`. |
| [src/docs/component-standard.ts](../../../src/docs/component-standard.ts) | Neun stabile Komponentenabschnitte, die bereits als redaktioneller Standard dokumentiert sind. |
| [src/app/(docs)/systems/[system]/[...section]/page.tsx](../../../src/app/%28docs%29/systems/%5Bsystem%5D/%5B...section%5D/page.tsx) | `system === 'shadcn'`, Slug-Fälle, feste shadcn-Links, `content-layout-`-Sonderfall; kein Renderzweig für die Katalogbindung. |
| [src/app/(docs)/systems/[system]/components/[component]/page.tsx](../../../src/app/%28docs%29/systems/%5Bsystem%5D/components/%5Bcomponent%5D/page.tsx) | Eigene shadcn-Sonderfälle und `loadPageRework`. |
| [src/docs/component-catalogue-data.ts](../../../src/docs/component-catalogue-data.ts) | Sechs Gruppen, 69 kuratierte Einträge, Pfadprüfung nur für shadcn. |
| [src/docs/editorial-page.tsx](../../../src/docs/editorial-page.tsx) | Version im Header, Bibliotheksanzahl als `<details>`, kein gemeinsamer Fuss. |
| [scripts/content/handbook-snapshot.json](../../../scripts/content/handbook-snapshot.json) | Format 2, 182 Seiten, leere `template`-Gruppen, `componentRelease` nur bei Bootstrap. |

## Goals / Non-Goals

Ziel ist eine gemeinsame, verbindliche Basisstruktur pro Seitentyp in allen dokumentierten Design-Systemen. Die Struktur (Felder und Reihenfolge) ist verbindlich; der Inhalt ist freiwillig. Systeme unterscheiden sich nur durch Inhalte, Tokens, Beispiele, Kategorien und Versionen, nicht durch Codeverzweigungen oder systemspezifische Felder. Der Komponentenkatalog wird Teil derselben Struktur und ist datengetrieben. Versionen erscheinen optional in einem festen Fuss, nicht im Header. Struktur- und Katalogdaten sind exportierbar und idempotent importierbar.

Nicht Ziel ist eine redaktionelle Neufassung aller Seiten oder das Auffüllen leerer Felder mit erfundenen Inhalten. Die redaktionelle Neuarbeitung der Bootstrap-Seiten über die Autoren-Skills ist eine eigene Welle und wird nicht durch die Strukturmigration ersetzt; die bisherigen Texte bleiben vorläufig. Ebenfalls nicht Ziel: eine zweite Plugin-Architektur, neue Seitentypen, ein Schema-Push, das Entfernen bestehender Felder/URLs/IDs/Freigaben, das Umbenennen der Contract-Bibliothek `shadcn` oder eine automatische Veröffentlichung migrierter Inhalte.

## Decisions

### 1. Struktur-Registry je Seitentyp – global und für alle Systeme gleich

Die Struktur ist ein Produktvertrag und darf als Code in `src/docs/page-structure.ts` liegen. Sie beschreibt je `pageType` eine geordnete Liste von Abschnitten mit `key`, `label`, optionaler Kurzhilfe und `required`. Die Registry ist global: shadcn, Bootstrap und jedes weitere System verwenden exakt dieselben Seitentypen und Felder. Es gibt keine systemabhängigen Felder, Renderer oder Pflichtlisten.

`required` ist ausschliesslich für die Identitäts- und Strukturfelder `title`, `slug`, `designSystem` und `pageType` wahr. Alle inhaltlichen Abschnitte sind optional. Ein Framework, das ein Konzept nicht kennt (z. B. kein „Carousel“, keine „Verification“), lässt das Feld leer.

Vorgeschlagene Abschnitte (alle inhaltlichen Abschnitte optional; `notes` gilt universell für jeden Seitentyp):

| Seitentyp | Kanonische Abschnitte |
| --- | --- |
| `foundation` | `purpose`, `roles`, `source`, `accessibility` |
| `layout` | `purpose`, `regions`, `grid`, `responsive`, `accessibility` |
| `pattern` | `task`, `usage`, `flow`, `states`, `accessibility` |
| `component` | `usage`, `example`, `anatomy`, `variants`, `states`, `labels`, `keyboard`, `semantics`, `sources` |
| `overview` | `purpose`, `start`, `examples`, `boundaries`, `sources` |
| `guide` | `task`, `example`, `rules`, `states`, `sources` |
| **universell** | `notes` („Weitere Hinweise“) |

Für `component` werden die neun bereits dokumentierten IDs aus `component-standard.ts` verwendet, nicht die fünf älteren Vorlagenfelder. Die fünf Felder `usage`, `anatomy`, `states`, `accessibility`, `verification` bleiben als bestehende Felder erhalten. `usage`, `anatomy` und `states` werden direkt weiterverwendet; `accessibility` wird auf `labels`, `keyboard` und `semantics` aufgeteilt; `verification` wird zu `sources`. Die Aufteilung ist vor der Migration an den bestehenden Inhalten zu prüfen und im Migrationsbericht zu belegen. Für `overview` und `guide` werden neue Felder additiv ergänzt. Die genaue Aufteilung bleibt eine offene Frage, blockiert aber keine Veröffentlichung.

`notes` ist ein einzelnes, universelles Textfeld unter `page.template.notes` (nicht pro Seitentyp dupliziert). Die Registry führt es als universellen Abschnitt am Ende jeder Abschnittsfolge. Es ist der einzige allgemeine Zusatzabschnitt; systemspezifische Zusatzfelder sind unzulässig.

### 1a. Kanonische Seitenhierarchie

Auch die Elternstruktur ist für alle Systeme gleich. Die harte Bedingung aus `AGENTS.md` («ein Systemstart, darunter dieselben Kapitelrollen, darunter die Seiten; Kapitel dürfen leer bleiben; keine systemspezifischen Elternstrukturen») wird hier umgesetzt.

**Baum:**

```
Systemstart (home, genau eine Wurzel)
├── Grundlagen (chapterRole: foundation)
│   └── Inhaltsseiten (pageType: foundation)
├── Komponenten (chapterRole: component)
│   └── Inhaltsseiten (pageType: component)
├── UX-Patterns (chapterRole: pattern)
│   └── Inhaltsseiten (pageType: pattern)
├── Seitenlayouts (chapterRole: layout)
│   ├── Inhaltsseiten (pageType: layout)
│   └── Unterkapitel (subchapter, chapterRole: layout, höchstens eine Ebene)
│       └── Inhaltsseiten (pageType: layout)
└── Weitere Themen/Guides (chapterRole: guide, optional)
    └── Inhaltsseiten (pageType: guide)
```

- Genau eine Wurzel pro System: die Startseite (`structureRole: home`, kein Parent, `designSystem.home`).
- Kapitel sind direkte Kinder der Startseite (`structureRole: chapter`) mit fester `chapterRole`: `foundation`, `component`, `pattern`, `layout`, `guide` oder `other`. Titel und Sprache sind redaktionell; Rolle und Position sind verbindlich.
- Inhaltsseiten (`structureRole: page`) hängen unter dem Kapitel, das zu ihrem `pageType` passt. `guide`-Seiten hängen unter dem Guide-Kapitel; `component`-Seiten unter dem Komponenten-Kapitel usw.
- Unterkapitel sind nur unter dem Layout-Kapitel erlaubt (`structureRole: subchapter`, `chapterRole: layout`, höchstens eine Ebene). Layout-Inhaltsseiten dürfen direkt oder unter einem Unterkapitel hängen.
- Kapitel dürfen leer bleiben. Ein leeres Kapitel ist gültig und wird nicht mit erfundenen Inhalten gefüllt.
- Es gibt keine zusätzlichen Roots. Weitere Inhalte wie Datenvisualisierung, Mitwirken oder Gestaltungs-Pilot werden dem Guide-Kapitel zugeordnet oder als Guide-Seiten darunter geführt. Weiterleitungen bleiben Layout-Seiten unter dem Layout-Kapitel.
- Die Rollen kommen aus Daten (`structureRole`, `chapterRole`) und aus dem Seitenbaum, nicht aus Slug-Präfixen oder Systemnamen.

**Datenmodell:** Additive Felder an `pages`:

- `pageScope`: `system | global` (Default `system`; DB-Seiten sind `system`, globale Einträge sind Code-Registry-Einträge nach Abschnitt 1f).
- `structureRole`: `home | chapter | subchapter | page` (optional mit Default/Inferenz für Bestandsdaten; nach Migration gesetzt).
- `chapterRole`: `foundation | component | pattern | layout | guide | method | accessibility | operations | contribute | other` (nur für Kapitel/Unterkapitel relevant; systembezogene Rollen und globale Rollen werden je Scope validiert).
- `pathMode`: `flat | chapter | ancestry` (optional; steuert die URL-Bildung datengetrieben, ohne Systemkennung).
- `parent` bleibt das bestehende Feld. `designSystem.home` bleibt die Startseite für `pageScope: system`; die globale Wurzel ist eine eigene `pageScope: global`-Seite ohne `designSystem`.

**Validierung:** `validatePageHierarchy` wird erweitert und prüft nur Struktur, nicht Inhalt:

- genau eine `home`-Seite pro System, ohne Parent, identisch mit `designSystem.home`,
- jedes andere Seite hat einen Parent im selben System,
- `chapter` nur direkt unter `home`; `chapterRole` bekannt,
- `subchapter` nur unter dem Layout-Kapitel, `chapterRole: layout`, maximal eine Ebene,
- `page` unter einem Kapitel/Unterkapitel, dessen `chapterRole` zum `pageType` passt,
- keine zusätzlichen Roots, keine systemfremden Parents.

Leere Kapitel und leere Inhaltsseiten sind gültig. Ein unbekannter `chapterRole`, ein zusätzlicher Root oder ein falscher Parent ist ein Strukturfehler.

**Admin:** Die Elternauswahl filtert nach Rolle, `chapterRole`, `pageType` und zulässiger Tiefe. Das Strukturpanel zeigt die kanonische Position und den Parent; ein Verschieben in eine unzulässige Ebene wird verhindert. Die Anzeige ist beratend, nicht inhaltlich blockierend.

**Rendering/Navigation:** Navigation und Breadcrumbs entstehen generisch aus dem Seitenbaum. `src/docs/systems.ts` (`pagePath`) wird von System-/Slug-Sonderfällen gelöst. Die URL-Bildung wird datengetrieben:

- Komponenten behalten `/components/<component>`.
- Das Layout-Kapitel kann seine Kapitel- und Unterkapitel-Segmente in der URL führen (heutiges shadcn-Verhalten).
- Andere Kapitel behalten flache Seiten-URLs (heutiges Bootstrap-/shadcn-Verhalten).
- Ein Kapitel-/Seitenfeld `pathMode` (`flat | chapter | ancestry`) oder eine gleichwertige Datenregel steuert dies; es enthält keine Systemkennung.

So bleibt die Hierarchie für alle Systeme gleich, während bestehende URLs stabil bleiben. Wo eine Migration einen Pfad unvermeidbar ändert, wird eine Weiterleitung angelegt; ein stiller Bruch ist unzulässig.

**Migration:**

- **shadcn:** `shadcn-grundlagen`, `shadcn-komponenten`, `shadcn-patterns` und `shadcn-layout` werden Kinder von `shadcn-uebersicht`. `shadcn-datenvisualisierung` wird das Guide-Kapitel (`chapterRole: guide`); seine sechs Kinder bleiben Guide-Seiten. Die übrigen Guide-Roots (`shadcn-barrierefreiheit`, `shadcn-content-design`, `shadcn-gestaltungs-pilot`, `shadcn-mitwirken`) werden Guide-Seiten unter diesem Kapitel; die Kinder von `shadcn-mitwirken` werden ebenfalls direkt unter das Guide-Kapitel gehängt. Die Guide-Seiten unter Komponenten/Patterns (`shadcn-frameworks`, `shadcn-komponenten-auswahl`, `shadcn-auswahl-und-suche`, `shadcn-destruktive-aktionen`, `shadcn-felder-und-fehlermeldungen`, `shadcn-systemzustaende`, `shadcn-tabellen-und-listen`) wandern ebenfalls dorthin. Die drei Weiterleitungen bleiben Layout-Seiten unter `shadcn-layout`.
- **Bootstrap:** `bootstrap-grundlagen` wird das Grundlagen-Kapitel (`structureRole: chapter`, `chapterRole: foundation`); die übrigen sieben Foundation-Seiten werden seine Kinder. Die bestehenden Kapitel `bootstrap-komponenten`, `bootstrap-patterns` und `bootstrap-layouts` bleiben direkte Kinder der Startseite. Ein Guide-Kapitel ist optional und entfällt, solange Bootstrap keine Guide-Seiten hat.
- **Seeds:** Hierarchie und Rollen sind Teil von Format 3; der Import ist idempotent. Ein System mit leeren Kapiteln bleibt importierbar.
- **URLs:** Vor und nach der Migration werden alle bestehenden Pfade verglichen. `pagePath` wird mit beiden Systemen getestet; Abweichungen brauchen eine Weiterleitung.

### 1b. Seitentyp und Autoren-Skill

Jede Seite folgt einem festen Seitentyp. Die Autoren-Skill-Bindung ist optional und frei gestaltbar: geerbt, überschrieben oder bewusst gelöst. Die verbindliche Matrix steht in [docs/handbook/authoring/page-types-and-skills.md](../../../docs/handbook/authoring/page-types-and-skills.md) und wird hier nicht dupliziert. Die Bindung gilt für shadcn, Bootstrap und jedes weitere System gleich.

- `foundation`: themenspezifischer Skill (`arve-color-handbook`, `arve-typography-handbook`, `arve-spacing-handbook`, `arve-shape-layers-handbook`, `arve-icons-handbook`, `arve-animation-handbook`, `arve-interaction-handbook`).
- `component`: `arve-component-handbook`.
- `pattern`: `arve-pattern-handbook`.
- `layout`: `arve-page-layouts-handbook`, ergänzend `arve-content-layouts-handbook` oder `arve-page-types-handbook`.
- `guide`: themenspezifisch (`arve-page-types-handbook`, `arve-content-layouts-handbook`, `arve-data-visualization-handbook`; für pattern-/komponentennahe Guides können die jeweiligen Fachskills ergänzend verwendet werden).
- `overview`: gemeinsame Startseitenvorlage bzw. Struktur, kein fachlicher Skill.

Die sichtbaren Abschnittstitel dürfen redaktionell sein; Felder, Reihenfolge und Skill-Bindung sind verbindlich.

**Freie, zweistufige Bindung:** Der Seitentyp bestimmt die Struktur (Felder, Reihenfolge). Das Kapitel/Thema kann einen Standard-Skill hinterlegen: „Grundlagen > Farben“ → `arve-color-handbook`, „Komponenten“ → `arve-component-handbook`, „Datenvisualisierung“ → `arve-data-visualization-handbook`. Die Seite kann den Skill erben, begründet überschreiben oder die Bindung bewusst lösen. Die Skill-Bindung ist eine Autorenhilfe, kein Struktur- oder Veröffentlichungszwang.

**Datenmodell:** `authoringSkill` existiert additiv an Kapitel-/Themenseiten als Standard. An Inhaltsseiten existieren `authoringSkillMode` (`inherit|override|detached`, Default `inherit`) und optional `authoringSkill` als Override. Der effektive Skill wird in dieser Reihenfolge aufgelöst:

1. Seiten-Override (`authoringSkillMode: override` + `authoringSkill`),
2. Kapitel-/Themen-Standard (`authoringSkill` am Kapitel/Thema),
3. Seitentyp-Standard aus der Registry (`component` → `arve-component-handbook`, `pattern` → `arve-pattern-handbook`, `layout` → `arve-page-layouts-handbook`; `foundation`/`guide` haben keinen generischen Standard und werden über Kapitel/Thema gebunden; `overview` → keiner),
4. `detached` → bewusst keine Bindung; `null`/leer ist gültig.

Es gibt keine Systemkennung in der Skill-Auswahl. Die Matrix in [docs/handbook/authoring/page-types-and-skills.md](../../../docs/handbook/authoring/page-types-and-skills.md) beschreibt die Vererbung bereits und wird nicht dupliziert.

**Admin:** Die Skill-Auswahl bietet nur installierte Skills aus `authoringSkills()` bzw. den Skill-Paketen an und filtert nach Seitentyp. Das Strukturpanel zeigt den Zustand „geerbt von <Kapitel/Thema>“, „überschrieben“ oder „nicht gebunden“ und bietet „Skill ändern“, „Override entfernen“ und „Bindung lösen“. Profilempfehlungen (`profile.chapters[].skills`) bleiben nutzbar und werden nicht durch eine zweite Skill-Liste ersetzt.

**Validierung:** Der Seitentyp bleibt Pflicht; ohne Seitentyp entsteht keine neue Referenzseite. Die Skill-Bindung ist optional. Nur ein gesetzter, aber nicht installierter oder für den Seitentyp unzulässiger Skill ist ein Fehler. Ein Override soll begründet werden. Inhaltliche Felder bleiben optional. Bestehende Seiten werden migriert; es gibt keine rückwirkende Sperre und keine Veröffentlichungsblockade wegen fehlender Bindung.

**Seeds (Format 3):** Jede Seite enthält `pageType`, `authoringSkillMode` und den Kapitel-/Themen-Skill; bei Override zusätzlich den Seiten-Skill. Der Bindungszustand (geerbt/überschrieben/nicht gebunden) und die Kapitelzuordnung werden mitgeführt. Der Import ist idempotent. Ohne Bindung bleibt der Import möglich und gültig.

**Guard:** Der Systemunabhängigkeits-Guard prüft zusätzlich, dass keine Skill-Zuordnung über eine Systemkennung erfolgt. Skills bleiben Dateien/Pakete; im Laufzeitcode wird keine Skill-Datei dupliziert.

### 1c. Vorläufiger Bootstrap-Bestand als Entwurf

Die 50 Bootstrap-Seiten (30 Komponenten) sind ohne Skill-Zuordnung und mit eigenen Annahmen entstanden. Das ist ein Prozessfehler und in [analysis.md](analysis.md) belegt. Sie gelten als **vorläufig** und sind kein Muster. Bis zur Neuarbeitung werden sie **nicht veröffentlicht**, sondern bleiben als Entwurf im Admin sichtbar. Portal, Suche, MCP und statische Ausgabe zeigen sie nicht. Das ist die ausdrücklich beschlossene Ausnahme vom Bestandsschutz für bereits veröffentlichte Fassungen.

Der veröffentlichte Referenz-Seed und die Statik dürfen die vorläufigen Bootstrap-Inhalte nicht mehr als veröffentlicht enthalten. Die lokale Autorendatenbank behält sie als Entwürfe. Der analysierte Snapshot führt sie noch als `published` und muss vor der Statik-/MCP-Ausgabe neu erfasst werden. Die Neuarbeitung erfolgt in einer eigenen Welle: pro Seite den geerbten Skill lesen, Quellen und Entscheidungen klären, kanonische Felder neu füllen, fehlende Konzepte leer lassen; keine erfundenen Regeln, keine Übernahme von shadcn-Texten.

**System ohne veröffentlichte Startseite:** Mit 0 veröffentlichten Bootstrap-Seiten liefern die Komponentenrouten 404, `/systems/bootstrap` aber HTTP 200 mit leerer Hülle. Ursache: `src/app/(docs)/systems/[system]/page.tsx` prüft nur System und Dokumentationsobjekt, nicht die veröffentlichte Startseite. Ein System ohne veröffentlichte Startseite MUSS öffentlich 404 liefern oder aus Navigation, Suche, Statik und MCP ausgeblendet werden. Die Entwürfe bleiben nur im Admin sichtbar. Nach der Neuarbeitung wird die Bootstrap-Startseite wieder veröffentlicht; bis dahin bleibt das System öffentlich unsichtbar.

**Offene Entscheidung für den Erststart:** Soll `ARVE_REFERENCE_SYSTEMS=bootstrap|both` bis zur Neubearbeitung (a) nicht verfügbar sein, (b) ein leeres Bootstrap-System anlegen, oder (c) die Entwürfe als Autorenbestand importieren? Empfehlung: (a) oder (b), damit neue Nutzer keine vorläufigen Inhalte als Referenz sehen; keine stillen Entwürfe im Erststart. Die Entscheidung wird vor der Seed-/Erststartumsetzung getroffen.

### 1d. Hybride Autoren-Skill-Quellen

Das Skill-Modell ist hybrid. Die verbindliche Beschreibung steht in [docs/handbook/authoring/page-types-and-skills.md](../../../docs/handbook/authoring/page-types-and-skills.md); hier stehen die technischen Entscheidungen.

| Quelle | Ort | Eigenschaften |
| --- | --- | --- |
| `builtin` | `.agents/skills/` | mit Arve ausgeliefert, versioniert, schreibgeschützt, feste IDs |
| `package` | `skill-packages/` bzw. `ARVE_SKILL_PACKAGES` | versioniert, schreibgeschützt, Namespace/Version |
| `database` | CMS-Sammlung `authoring-skills` | im CMS erstellt/kopiert, Markdown, versioniert, veröffentlichbar |

**Datenmodell `authoring-skills`:** `skillId` (stabil, eigenes Namespace-Präfix `db.`), `title`, `description`, `source` (fix `database`), `baseSkillId` (nur bei Kopie), `scope` (`global` oder Relationship auf ein Design-System), `version`/`revision`, `files` (Markdown-Dateien mit Pfad, Inhalt, SHA-256), `contentHash`, `publishedAt`/`publishedBy`, redaktionelle Notiz. Payload-Versionierung mit Entwurf/Veröffentlichung; eine veröffentlichte Revision ist unveränderlich, Änderungen erzeugen eine neue Revision. `baseSkillId` und `source` sind nach dem Anlegen unveränderlich.

**Sicherheit:** Nur Markdown-Dateien; dieselben Grenzen wie Skill-Pakete (maximal 20 Dateien pro Skill, 256 KB pro Datei, 2 MB pro Skill), relative POSIX-Pfade, SHA-256-Prüfung, keine Pfad-Ausbrüche. `<script>`, `<iframe>`, `<object>`, `<embed>`, `javascript:`, Event-Handler und ausführbare Anhänge sind verboten. Keine Code-Uploads, keine stillen Fallbacks.

**Auflösung:** Ein gesetzter Skill wird über alle drei Quellen aufgelöst. Built-in- und Paket-IDs sind unveränderlich und werden nie still überschrieben. „Kopieren“ erzeugt einen Datenbank-Skill mit eigener `skillId` und `baseSkillId`; das Original bleibt unverändert. Ein Datenbank-Skill kann gelöscht werden, solange keine veröffentlichte Seite ihn bindet; sonst wird die Löschung blockiert oder eine Neubindung verlangt.

**Admin:** Eine Skill-Bibliothek zeigt Herkunft (`builtin`/`package`/`database`), Namespace/Version, Revision, Scope und Bindungsstatus. Aktionen: Anlegen, Kopieren, Bearbeiten, Vorschau, Veröffentlichen, Binden, Override entfernen, Bindung lösen. Nur Administratoren/Herausgeber; Änderungen werden über die vorhandene Versionierung/Audit-Spur nachvollzogen. Der Seiten-Editor bietet nur installierte, zum Seitentyp passende Skills an und zeigt die Herkunft.

**MCP/Statik:** `list_authoring_skills` liefert Quelle, Revision, Namespace/Version und Bindungsstatus; `get_authoring_skill` liest die exakte Fassung. Die statische Ausgabe exportiert Datenbank-Skills und Bindungen; MCP liest sie ohne Datenbankzugriff. Entwürfe von Datenbank-Skills erscheinen nicht öffentlich.

**Seeds (Format 3):** Datenbank-Skills und Bindungen sind Teil des Snapshots; Built-ins/Pakete bleiben Code. Der Import ist idempotent, überschreibt keine Built-ins und meldet Konflikte bei gleicher `skillId` mit abweichendem Inhalt. Fehlende Datenbank-Skills werden berichtet, nicht still ersetzt.

**Migration:** Bestehende Seiten erhalten zunächst den Seitentyp-Standard (component/pattern/layout) bzw. den Kapitel-/Themen-Standard (foundation/guide); `overview` bleibt ohne fachlichen Skill. Bestehende Bindungen werden nicht überschrieben. Built-ins bleiben unverändert. Bootstrap bleibt bis zur Neuarbeitung Entwurf.

### 1e. Zwei Ebenen: Arve-Produktschicht und dokumentierte Systeme

Arves eigene Produktoberfläche und die dokumentierten Design-Systeme sind getrennte Ebenen. Die harte Bedingung aus `AGENTS.md` wird hier umgesetzt. **Status: konzeptionelle Zielarchitektur, nicht beauftragt.** Es werden keine Tailwind-/Radix-/shadcn-Abhängigkeiten eingeführt, keine UI migriert und keine Admin-/Portalflächen geändert; eine Umsetzung braucht einen eigenen Auftrag.

| Ebene | Umfang | Erlaubte Abhängigkeiten |
| --- | --- | --- |
| **Arve-Produktschicht** | Admin, Portalrahmen, Navigation, Suche, Dialoge, Formulare, gemeinsame UI-Bausteine | neutral; darf shadcn/ui (Radix + Tailwind) als interne Bibliothek nutzen |
| **Dokumentierte Systeme** | Inhalte, Tokens, Beispiele, Kataloge, Systemrenderer | Systemtokens und -beispiele; keine Kontrolle über die Produktschicht |

Regeln:

- Die Produktschicht ist produktweit und konsistent; sie hängt nicht von einem dokumentierten System ab. Ein Wechsel des dokumentierten Systems ändert nie Admin-/Portalchrome.
- Dokumentierte Systeme dürfen die Produktschicht nicht stylen oder ersetzen. Umgekehrt dürfen Produkt-UI-Entscheidungen nicht als Systemregel in Dokumentationsinhalte einfliessen.
- Gemeinsame UI-Bausteine (Input, Button, Dialog, Tabs, Toast, Command Search) werden produktweit verwendet, nicht pro Seite neu gebaut.
- Eine spätere Einführung wäre inkrementell: zuerst neue oder umgebaute UI, Pilot wäre die Komponentensuche (`src/docs/component-catalogue.tsx`). Bestehende CSS-Seiten würden nicht pauschal migriert; die offene Entscheidung „volle Migration vs. inkrementell“ wird mit Empfehlung **inkrementell** geführt. In diesem Auftrag wird nichts davon umgesetzt.
- shadcn/ui ist eine UI-Bibliothek, kein dokumentiertes Design-System. `library: 'shadcn'` in Contracts bleibt Daten; `system === 'shadcn'` bleibt verboten.
- Keine Dokumentationsinhalte in der Produktschicht; keine shadcn-UI in Beispielpaketen als Ersatz für die dokumentierten Systeme.
- Vor der Einführung prüfen: Abhängigkeiten/Bundle-Grösse, CSS-Isolation (Tailwind-Preflight gegen bestehendes CSS), Fokus/Screenreader, Dark Mode und Server-/Client-Grenzen.

**Guard-Abgrenzung:** Der Systemunabhängigkeits-Guard erlaubt shadcn-UI-Imports (z. B. `src/components/ui/**`, `@radix-ui/*`, Tailwind-Klassen) und verbietet weiterhin Systemkennungen, feste `/systems/<slug>`-Pfade, slugbasierte Auswahl und Skill-Zuordnung über Systemnamen. Die UI-Bibliothek ist keine Systemkennung.

### 1f. Globale Arve-Leitfäden als Code-Registry

Arves eigene Texte bleiben im Code/Dateisystem, versioniert mit Arve, nicht in der Datenbank und nicht im System-Seed. Das gilt für die Produktoberfläche, Admin-Hilfen, Fehlermeldungen, `/handbuch`-Kapitel, Autoren-Skills und allgemeine globale Arve-Leitfäden. In der Datenbank liegen nur kundeneditierbare Design-System-Inhalte und deren Seeds.

**Code-Registry:** Globale Leitfäden werden als strukturierte, mitgelieferte Inhalte in einer Code-Registry (Dateien/Module) geführt. Sie verwenden dieselben kanonischen Seitentypen, Felder, `notes`, `sectionKey` und optionalen Skill-Bindungen wie Systemseiten. `pageScope: global` beschreibt diese Code-Einträge, nicht DB-Pages. Es gibt keine DB-Sammlung für Arve-Texte und keinen globalen DB-Seed.

**Globale Hierarchie:** Die Registry enthält genau eine Wurzel „Arve-Handbuch“ und feste Kapitelrollen `method`, `accessibility`, `operations`, `contribute`, `other`. Titel sind redaktionell. Die Einträge sind keine DB-Pages; die Hierarchie ist Teil der Registry. Leere Kapitel sind gültig. `chapterRole` wird um die globalen Rollen erweitert; systembezogene Rollen bleiben unverändert.

**URL-Namensraum:** Globale Leitfäden liegen unter `/handbuch/wissen/<slug>`. Das bestehende `/handbuch` bleibt Arve-Einstieg und behält `autoren-skills`, `rechte-und-freigabe` usw.; `/handbuch/wissen` ist ein eigener Teilbaum. Die Alternative `/handbuch/wissen/<chapter>/<slug>` ist dokumentiert, aber nicht gewählt. Alte `/systems/shadcn/...`-URLs migrierter Seiten werden per Redirect erhalten.

**Routing:** Eine neue Route `src/app/(docs)/handbuch/wissen/[...section]/page.tsx` löst globale Leitfäden aus der Code-Registry auf. Sie verwendet keinen Systemnamen und keine Systemversion; die Systemroute bleibt für DB-Seiten zuständig.

**Suche/MCP/Statik:** Globale Leitfäden werden aus der Code-Registry in Suche, MCP und statische Ausgabe aufgenommen, unabhängig von `ARVE_REFERENCE_SYSTEMS`. Suchtreffer und MCP-Einträge führen `scope: global|system` mit. `get_documentation_page`/`get_page` lesen sie über den kanonischen Pfad; es gibt keinen Datenbankzugriff. Systemseiten dürfen auf globale Leitfäden verlinken, ohne Inhalte zu duplizieren.

**Admin/Rechte:** Globale Leitfäden selbst sind Arve-Redaktion und werden im Code gepflegt, nicht im CMS. Der Admin pflegt nur `system.guidance` (Verweise). Eine spätere optionale Kopie eines globalen Leitfadens in die DB ist nicht Teil dieses Entwurfs; ohne Kopie bleiben Arve-Leitfäden unveränderlich.

**Migration:** Die allgemeinen shadcn-Guide-Seiten werden aus dem DB-/Seed-Bestand in die Code-Registry überführt; Inhalte, IDs und Freigaben werden vor der Entfernung gesichert. Alte URLs werden weitergeleitet; Systemseiten, die darauf verlinken, werden angepasst. Keine Inhaltsduplikate. `shadcn-datenvisualisierung-chart-paletten` bleibt systemgebunden (Chart-Paletten mit Systemtokens); `shadcn-page-types`/`shadcn-content-layouts` sind Prüffälle: Methodik in die Registry, systemgebundene Beispielkinder bleiben im System.

**Seeds:** Format 3 enthält nur `system.guidance` als Verweise auf Registry-IDs; keine globalen Seiten und kein globaler Seed. Der Import ist idempotent; ein System ohne Zuordnung bleibt gültig.

### 1g. System-Guidance in Sidebar und MCP

Globale Arve-Leitfäden werden im jeweiligen Design-System sichtbar, aber nicht dupliziert. Die kanonische URL bleibt `/handbuch/wissen/<slug>`; die Systemsidebar verlinkt dorthin.

**Datenmodell:** Die Design-System-Sammlung erhält ein geordnetes Feld `guidance` (Array) mit Verweis auf eine ID der Code-Registry, optionalem Anzeigetext und Reihenfolge. Es ist eine kuratierte Zuordnung, keine automatische Volldarstellung. Keine Systemkennung im Code; die Auflösung erfolgt über Registry-IDs aus Daten. Ein System ohne `guidance` ist gültig.

**Sidebar:** Zwei Bereiche: primär „Design-System“ (Kapitel/Seiten des Systems), darunter „Arbeitshilfen aus Arve“ (globale Leitfäden aus der Code-Registry). Der zweite Bereich ist einklappbar, visuell zurückgenommen und nur sichtbar, wenn Einträge vorhanden sind. Der aktive Zustand und der Breadcrumb zeigen `scope: global`; die globale Seite bleibt unter ihrer kanonischen URL. Keine Kopie, keine zweite URL.

**Admin:** Pro System Registry-Leitfäden auswählen, sortieren, Anzeigetext pflegen und entfernen; Vorschau der Sidebar; keine Inhaltsduplikation. System-Herausgeber dürfen die Auswahl pflegen; die globalen Inhalte selbst bleiben Arve-Redaktion im Code. Fehlende oder entfernte Registry-IDs werden im Admin gemeldet und nicht verlinkt.

**MCP:** `list_documentation_tree` liefert weiterhin den Systembaum und zusätzlich einen klar getrennten Bereich `guidance`/`shared` mit den verknüpften Registry-Leitfäden, inklusive `scope: 'global'`, kanonischem Pfad und Tool-Hinweis. `get_documentation_page`/`get_page` lesen globale Leitfäden über ihren kanonischen Pfad aus der Registry. Die Suche im Systemkontext liefert verknüpfte globale Leitfäden als eigene Treffer mit Scope-Kennzeichnung, ohne sie zu duplizieren.

**Statik:** Die Code-Registry wird einmal in die statische Ausgabe aufgenommen; die Systemnavigation enthält nur Verweise. Fehlende IDs werden ausgeblendet, keine toten Links.

**Seeds:** `system.guidance` ist Teil von Format 3; Import idempotent; ein System ohne Zuordnung bleibt gültig. Standardprofile/Seeds dürfen eine sinnvolle Auswahl vorbefüllen, aber nicht erzwingen. Keine globalen Seiten im Seed. Keine Sonderfälle für shadcn; ein drittes System funktioniert ohne Codeänderung.

### 2. Ein Inhaltsmodell mit optionalen Feldern

Inhalte liegen in der bestehenden Gruppe `page.template`. Die Registry und die Payload-Felder werden gemeinsam erweitert:

- `page.template[pageType][sectionKey]` enthält den Abschnittstext. Bestehende Feldnamen und Pfade bleiben erhalten; neue Felder sind additiv.
- `page.template.notes` enthält den allgemeinen Freitext für Besonderheiten eines Frameworks oder einer Seite.
- `overview` und `guide` erhalten eigene Untergruppen in `page.template`.
- `component` erhält zusätzlich `example`, `variants`, `labels`, `keyboard`, `semantics`, `sources`; `accessibility` und `verification` bleiben als Legacy-Felder bestehen und werden nicht gelöscht.
- Freie Blöcke bleiben für Beispiele, Proben, Studien, Darstellungen und externe Embeds. Sie erhalten ein optionales Feld `sectionKey`. Der Renderer ordnet sie über `sectionKey` zu; `blockName` bleibt als redaktionelle Kennung und für bestehende Daten erhalten, ist aber nicht mehr die Strukturquelle.
- Leere Felder sind zulässig. Sie werden nicht gerendert, erzeugen keine leeren Überschriften und sind kein Qualitäts- oder Veröffentlichungsfehler.
- Bestehende `blockName`-Folgen werden über eine dokumentierte Zuordnung migriert. Nicht zuordenbare Blöcke werden berichtet, nicht gelöscht. Fehlende Konzepte bleiben leer; es werden keine Inhalte erfunden.
- Drei `layout-redirect`-Seiten und die beiden Systemstartseiten werden als Sonderfälle gekennzeichnet. Die Kennzeichnung kommt aus Daten, nicht aus dem Systemnamen; sie ist keine inhaltliche Pflichtprüfung.

### 3. Strukturprüfung statt Inhaltsblockade

Eine gemeinsame Funktion `validatePageStructure(page)` prüft nur:

1. `pageType` ist einer der bekannten sechs Schlüssel,
2. `template` enthält nur bekannte Gruppen/Felder und `notes`,
3. jeder gesetzte `content[].sectionKey` gehört zu einem bekannten Abschnitt des Seitentyps,
4. die Identitätsfelder `title`, `slug`, `designSystem` und `pageType` sind gesetzt.

Die Prüfung prüft **nicht**, ob inhaltliche Abschnitte gefüllt sind. Fehlende Inhalte werden im Admin beratend angezeigt („leer“, nicht „Fehler“). Unbekannte Abschnitte/Felder und ein ungültiger Seitentyp sind Strukturfehler und werden abgelehnt. Eine leere Seite mit gültigem Seitentyp und gültigen Identitätsfeldern ist veröffentlichbar.

`componentRelease` ist optional. Fehlt es, zeigt der Fuss „Stand nicht deklariert“; die Veröffentlichung wird nicht blockiert. Eine Katalogkategorie ist optional; ohne Kategorie erscheint die Komponente unter „Weitere Komponenten“. Auch das ist kein Fehler und kein Veröffentlichungsblocker.

Die Prüfung wird im Veröffentlichungszweig von `src/access/publication.ts` aufgerufen. Entwürfe bleiben speicherbar; bestehende veröffentlichte Fassungen bleiben lesbar. Die Prüfung wird nicht rückwirkend auf den Lesepfad angewandt.

### 4. Ein generischer Renderer

Die Route löst nur noch Daten auf:

```
page.pageType        -> Struktur-Registry
page.template        -> Abschnittswerte (auch leer)
page.template.notes  -> allgemeiner Freitext
page.content         -> Blöcke mit sectionKey
page.presentation    -> registrierter Deskriptor (ID + exakte Version)
page.catalogue       -> optionale Katalogmetadaten
designSystem.componentRelease -> optionaler Fuss
```

Der Renderer `CanonicalPageSections` gibt die Abschnittsfolge als `<section>`-Elemente mit stabilen Ankern aus, lässt aber Abschnitte ohne Inhalt aus. Gebundene Darstellungen erhalten die Abschnittswerte und dürfen den Inhalt eines Abschnitts ersetzen, nicht die Struktur. Sie dürfen keine zusätzlichen systemspezifischen Abschnitte erfinden und müssen leere Felder ebenfalls auslassen. Der Katalog (`arve.component-catalogue`) und der Pattern-Katalog (`arve.pattern-catalog`) werden über die Bindung eingebunden; die Route hat keinen separaten `bound === 'component-catalogue'`-Zweig mehr, sondern einen generischen Darsteller-Lookup. `relatedEntries`, feste shadcn-Links und `ContentLayoutExample` werden zu Seiteninhalten oder Darstellungsdaten.

Die Komponentenroute wird auf denselben Renderer umgestellt. `loadPageRework` und die shadcn-Sonderfälle entfallen. Während der Migration darf ein ausdrücklich gebundener Legacy-Adapter bestehen; er wird über die Darstellungsbindung und nicht über `system === 'shadcn'` ausgewählt und nach der Migration entfernt. Ein automatischer Test prüft, dass jede gebundene Darstellung dieselbe Struktur verwendet und leere Abschnitte auslässt.

### 5. Fuss „Quelle und Stand“ – Version optional

`EditorialPage` zeigt im Header nur noch redaktionellen Stand, redaktionelle Notiz/Zuständigkeit und externe Quellen. Die Version wandert in einen festen Abschnitt am Seitenende:

```
Quelle und Stand
System: <Name> · <Version oder „Stand nicht deklariert“>
Bibliotheken: <Bibliothek> <Version> · <Plattform> (oder „keine deklariert“)
```

Der Fuss ist für alle Systeme gleich aufgebaut, kompakt und ohne `<details>` und ohne Bibliotheksanzahl. `componentRelease` ist optional. Fehlt die Version, steht an derselben Stelle „Stand nicht deklariert“; es gibt keine Sonderzeile und keinen Veröffentlichungsblocker. Die Systemversion und die Bibliotheksstände sind Systemfelder und werden im Export mitgeführt, auch wenn sie leer sind.

### 6. Komponentenkatalog als Standard – Kategorie optional

- Neue CMS-Sammlung `catalogue-categories` mit `slug`, `title`, `hint`, `order`. Die Kategorien sind Daten, nicht Code.
- Neue Seitengruppe `catalogue` für Komponentenseiten: `category` (Relationship), `description` (Textarea), `keywords` (Text), `shape` (Select aus einem festen Darsteller-Enum). Alle Felder sind optional.
- `catalogueMeta()` liest ausschliesslich Seitenfelder und die Kategorien-Sammlung. Es gibt keine Pfadprüfung. Fehlt eine Kategorie, erscheint der Eintrag unter „Weitere Komponenten“; das ist ein gültiger Fall, kein Fehler. Eine gelöschte oder unbekannte Kategorie fällt ebenfalls auf „Weitere Komponenten“ zurück und wird im Admin beratend gemeldet.
- Fehlt eine Katalogbeschreibung, wird die Seitenzusammenfassung verwendet. Fehlt eine Miniaturform, verwendet der Renderer die generische Form (`content`). Fehlende Suchbegriffe schränken nur die Suche ein.
- Der Katalogeintrag wird über den vorhandenen Deskriptor `arve.component-catalogue@1.0.0` gebunden. Die Katalogseite ist eine `overview`-Seite; ihre Abschnitte bleiben sichtbar, der Katalog erscheint im Abschnitt `examples` (oder als eigener Darstellungsbereich, ohne die Struktur zu verändern).
- Die bisherigen shadcn-Sonderhilfen (Combobox/Select/Native Select, Datumsfall, Auswahl-Links) werden zu optionalen redaktionellen Blöcken oder Seitenfeldern (`catalogueHelp`). Kein Codezweig prüft mehr den Systemnamen oder den Pfad.
- Der Pattern-Katalog wird analog über `arve.pattern-catalog@1.0.0` gebunden; die Pattern-Seite bleibt `pageType: pattern`.

### 7. Systemunabhängigkeit und Guard

Systemunterschiede kommen ausschliesslich aus Daten:

| Entscheidung | Datenquelle |
| --- | --- |
| Abschnittsfolge | `pageType` + globale Struktur-Registry (Code-Vertrag) |
| Abschnittswerte | `page.template` (auch leer) |
| Allgemeiner Freitext | `page.template.notes` |
| Darstellung | `page.presentation` (ID + exakte Version) |
| Katalogkategorie/-metadaten | `page.catalogue` + `catalogue-categories` (beides optional) |
| Systemversion | `designSystem.componentRelease` (optional) |
| Module/Beispiele | `page.demo`, Modulkonfiguration, Beispielregistry |
| Navigation | Seitenbaum/Elternbeziehungen, nicht Pfadlisten |

Der Code darf die Struktur und generische Renderer enthalten. Er darf keine Design-System-Kennung verzweigen und keine systemspezifischen Felder definieren. Der Guard `scripts/check-system-independence.ts` (Aufruf `npm run check:system-independence`) prüft den Laufzeitcode unter `src/` auf:

- Vergleiche von `system`, `designSystem`, `systemSlug`, `pageSystem` mit String-Literalen,
- Vergleiche von `section`, `slug` oder `rendererKey` mit festen Seitenslugs,
- String-Literale mit `/systems/<slug>` in Laufzeit-UI-Dateien,
- Arrays fester `/systems/...`-Pfade und Filterlisten,
- feste `page-reworks`-Slug-Maps.

Ausnahmen sind nur `scripts/**` (Migration/Seed) und `**/*.test.ts`. `library`/`contract.library` sind keine Ausnahme, sondern per Definition keine Systemkennung; der Guard prüft diese Bezeichner nicht als Systembranch. `src/modules/reference-selection.ts` wird nach `scripts/lib/` verschoben, weil sie nur vom Setup-Skript importiert wird; damit entfällt eine Laufzeitausnahme. Es gibt keinen „erstes System“-Fallback; die Regel gilt symmetrisch für shadcn, Bootstrap und ein drittes System.

Redaktionelle Inhalte aus `src/docs/page-reworks/` (100 Dateien, 48 Loader) werden in drei Klassen überführt:

1. **Inhalt:** Texte, Tabellen und Studien wandern in `page.template` oder in Blöcke mit `sectionKey` und werden als Seed exportiert. Fehlende Konzepte bleiben leer.
2. **Darstellung:** layoutspezifische Renderer werden generische, versionierte Darstellungsdeskriptoren (z. B. `arve.layout-guide@1.0.0`) und in der Datenbank gebunden.
3. **Referenz:** feste shadcn-Beispiele bleiben als Beispielpaket/Seed-Inhalt erhalten, nicht als Laufzeitbranch.

Die drei Rework-Dateien mit `/systems/shadcn`-Pfaden (`main-sidebar.tsx`, `suchen-filtern.tsx`, `tabellen-und-listen.tsx`) werden dabei besonders geprüft. Die shadcn-Beispielroute `src/app/(docs)/systems/shadcn/beispiele/rechnungen/` und `src/docs/invoices/data.ts` werden als redaktioneller Beispielinhalt behandelt und aus dem generischen Laufzeitcode gelöst.

### 8. Exportierbare Seeds, Format 3

Der Mehrsystem-Snapshot wird auf Format 3 erweitert. Vorschlag:

```json
{
  "format": 3,
  "sourceCommit": "…",
  "capturedAt": "…",
  "catalogueCategories": [
    {"slug": "choose", "title": "Werte auswählen", "hint": "Land, Datum, Optionen", "order": 10}
  ],
  "authoringSkills": [
    {"skillId": "db.example-component", "title": "Beispiel-Komponenten-Skill", "source": "database", "baseSkillId": "arve-component-handbook", "version": "1.0.0", "revision": 1, "scope": "global", "files": [{"path": "SKILL.md", "content": "…", "sha256": "…"}]}
  ],
  "systems": [
    {
      "system": {"slug": "shadcn", "name": "shadcn", "componentRelease": {"version": null, "libraries": []}, "guidance": [{"guideId": "gestaltungs-pilot", "order": 10, "label": "Gestaltungs-Pilot"}]},
      "pages": [
        {
          "slug": "shadcn-button",
          "pageType": "component",
          "structureRole": "page",
          "chapterRole": null,
          "pathMode": "flat",
          "authoringSkillMode": "inherit",
          "authoringSkill": null,
          "template": {"component": {"usage": "…", "example": ""}, "notes": ""},
          "catalogue": {"category": null, "description": "", "keywords": "", "shape": null},
          "presentation": {"key": "arve.component-catalogue", "version": "1.0.0"},
          "_status": "draft",
          "content": [{"blockType": "text", "sectionKey": "example", "blockName": "example"}]
        }
      ],
      "implementations": [],
      "moduleConfiguration": {}
    }
  ],
  "media": []
}
```

Regeln:

- Format 3 ist die neue Schreibform; Format 1 und 2 bleiben lesbar. Ein Normalisierer (`normalizeSnapshot`) erzeugt aus 1/2 eine Struktur mit leeren Kategorien/Katalogfeldern und leeren Abschnittswerten, ohne den Import abzubrechen.
- Leere Abschnitte, leere Kategorien und fehlende Versionen sind gültige Werte und werden exportiert, nicht als Fehler behandelt.
- Der Import erhält bestehende Inhalte. `skipExisting` überspringt vorhandene Systeme; vorhandene Seiten, Kategorien und Katalogfelder werden verglichen und als Konflikt gemeldet, nicht überschrieben. Der Erstimport-Schutz `arve_bootstrap_imports` bleibt.
- Kategorien werden nur angelegt, wenn sie fehlen; vorhandene Kategorien mit abweichendem Titel/Hinweis/Reihenfolge sind ein Konflikt.
- Datenbank-Skills werden nur angelegt, wenn ihre `skillId` fehlt; vorhandene Datenbank-Skills mit abweichendem Inhalt/Revision sind ein Konflikt. Built-in-/Paket-IDs werden nie überschrieben; ein Seed mit einer solchen ID wird abgelehnt.
- `ARVE_REFERENCE_SYSTEMS` (`none|shadcn|bootstrap|both`) bleibt gültig. Kategorien und Katalogdaten sind unabhängig von der Systemauswahl importierbar; ein Seed ohne eines der Systeme bleibt gültig. Ein System mit nur einer Startseite und ohne Kapitel ist ebenfalls importierbar.
- Globale Arve-Leitfäden sind Code und werden nicht in Format 3 exportiert. Format 3 enthält nur `system.guidance`-Verweise; der Import erzeugt keine globalen Seiten und keine Duplikate.
- Keine Schema-Push-Migration. Die neuen Felder und die Kategorien-Sammlung kommen über additive Migrationen; bestehende Felder, URLs, IDs und Freigaben bleiben.
- Export und Import werden für beide Systeme, für ein System ohne Kategorien, für ein System mit ausschliesslich leeren Feldern und für einen wiederholten Import getestet.

### 9. Admin-Führung

- Ein Strukturpanel je Seite zeigt die kanonischen Abschnitte mit Kurzhilfe, Füllstand und Sprunglink. Es ist eine beratende UI-Komponente, keine zweite Datenstruktur und kein Veröffentlichungsblocker.
- Die Identitätsfelder `title`, `slug`, `designSystem` und `pageType` werden als Pflicht gekennzeichnet. Inhaltliche Abschnitte erscheinen als optional; „leer“ ist ein neutraler Zustand.
- Die Kategorienverwaltung ist eine normale CMS-Sammlung mit Titel, Hinweis und Reihenfolge; die Kategorie an der Seite ist optional.
- Die Skill-Bibliothek zeigt Quelle (`builtin`/`package`/`database`), Namespace/Version, Revision, Scope und Bindung; Aktionen Anlegen, Kopieren, Bearbeiten, Vorschau, Veröffentlichen, Binden, Override entfernen, Bindung lösen. Nur Administratoren/Herausgeber; Audit über Versionierung.
- Das Systemfeld `componentRelease` erhält einen optionalen Hinweis; fehlt die Version, zeigt der Fuss „Stand nicht deklariert“.
- Kurze Infoboxen erklären optionale Inhalte, den allgemeinen Freitext und den Fuss. Bestehende Rechte, Felder, URLs, IDs und Freigaben bleiben unverändert; Admin-Ausblendung ersetzt keine Serverprüfung.

## Zielarchitektur

```
Arve-Produktschicht (neutral, produktweit)
  Admin / Portalrahmen / Navigation / Suche / Dialoge
  gemeinsame UI-Bausteine; optional shadcn/ui (Radix + Tailwind)
  keine Systemkennung, keine System-Themes

Globale Arve-Leitfäden (pageScope: global, Code-Registry)
  Arve-Handbuch-Wurzel / Kapitel method/accessibility/operations/contribute/other
  URL: /handbuch/wissen/<slug>; keine DB-Pages, kein globaler Seed
  system.guidance verweist auf Registry-IDs

Page (DB)                         System (DB)
  title, slug, designSystem         componentRelease (optional)
  pageType ─────────┐               moduleConfiguration
  authoringSkill ───┤               home / pages
  pageScope ────────┤               guidance (globale Verweise)
  structureRole ────┤
  chapterRole ──────┤
  parent ───────────┤
  template ─────────┤
  template.notes ───┤
  content[].sectionKey
  presentation ─────┤
  catalogue ────────┤ (optional)
                    ▼
        Globale Struktur-Registry (Code-Vertrag)
        + Skill-Matrix (docs/handbook/authoring)
        + Skill-Quellen builtin / package / database
                    │
        CanonicalPageSections (generischer Renderer)
          ├─ leere Abschnitte werden ausgelassen
          └─ gebundene Darstellung (nur Inhalt je Abschnitt)
                    │
        ReleaseFooter „Quelle und Stand“ (Version optional)

Seeds (Format 3) ── export/import ──> Page/System/Categories
```

Die Hierarchie (`structureRole`, `chapterRole`, `parent`) ist Teil jeder Seite; der Skill-Bindungszustand (`authoringSkillMode`, Kapitel-Standard, optionaler Override) wird ebenfalls im Export mitgeführt.

## Migration Plan

Die Etappen A–I sind die verbindliche Reihenfolge. Jede Etappe endet mit Tests, einer eigenen Browser-Abnahme und einem möglichen Commit nur auf Auftrag. Keine Etappe setzt eine spätere voraus; der Legacy-Fallback bleibt bis Etappe I. Veröffentlichte shadcn-Inhalte werden nicht still umgebaut, sondern als Entwurf/Fassung geführt und bewusst veröffentlicht. Die Detailaufgaben stehen in [tasks.md](tasks.md).

**Etappe A – Fundament:** globale Struktur-Registry, `page.template` inklusive `notes`, `sectionKey`, neue Felder, additive Migrationen, Admin-Strukturpanel, beratende Strukturprüfung und Guard-Gerüst. Keine Massenmigration, keine Renderer-Umstellung. Gate: Admin zeigt Struktur und leere Felder; Speichern/Entwurf möglich; Typecheck/Tests.

**Etappe B – Hierarchie und URLs:** `pathMode` zuerst implementieren und testen, danach `structureRole`/`chapterRole` migrieren. Kapitel unter Startseite, Bootstrap-Grundlagen-Kapitel, verstreute Roots zuordnen, Redirects. System ohne veröffentlichte Startseite öffentlich 404/ausgeblendet, Admin behält Entwürfe. Gate: Seitenbaum, bestehende URLs, Redirects, Bootstrap-Entwurf nicht öffentlich.

**Etappe C – Renderer und Pilot:** generischer Abschnittsrenderer mit Legacy-Fallback; Pilot je eine Komponentenseite in shadcn und Bootstrap; Fuss/Version. Keine Massenmigration vor diesem Gate. Gate: beide Pilotseiten gleiche Abschnittsfolge, keine Duplikate, Fuss/Version korrekt.

**Etappe D – Migration der Inhalte:** Komponenten, Patterns/Layouts, Foundations/Guides/Overviews in Batches; Migration als Entwurf/Fassung, keine automatische Veröffentlichung; Prüfung und bewusste Freigabe je Batch. Gate: Stichproben je Batch, Navigation, Suche, keine URL-/ID-/Freigabeverluste.

**Etappe E – Katalog und globale Leitfäden:** Katalog-CMS/Kategorien und generische Katalogseite; globale Arve-Leitfäden als mitgelieferte Code-Registry (nicht DB), System-Guidance in zweiter Sidebar-Sektion, MCP/Statik. Gate: Katalogsuche/Filter, globale Seite unter kanonischer URL, Sidebar-Sektion, keine Duplikate.

**Etappe F – Skill-Quellen:** DB-Skills anlegen/kopieren/bearbeiten/veröffentlichen, Bindung erben/überschreiben/lösen, Admin-Bibliothek, MCP/Statik. Gate: Skill anlegen/kopieren/binden, Seite neu laden, Bindung sichtbar.

**Etappe G – Seeds und Statik:** Format 3, Export/Import idempotent, statische Ausgabe und MCP-Parität. Gate: statische Seite und MCP ohne DB; Import erhält Bestand.

**Etappe H – Bootstrap-Neuarbeit:** 50 Entwurfsseiten über die geerbten Skills neu erarbeiten, prüfen, veröffentlichen. Gate: alle Bootstrap-Seiten, Beispiele, schmale Ansicht, Tastatur.

**Etappe I – Aufräumen und Abschluss:** System-Sonderfälle und Page-Reworks entfernen, Guard scharf, Doku, Abschlussbericht. Gate: beide Systeme, Admin, Suche, MCP, keine Systemkennung im Laufzeitcode.

**Nicht beauftragt:** Die Produktschicht aus Abschnitt 1e ist nur Zielarchitektur. shadcn/ui/Radix/Tailwind werden nicht eingeführt, die Komponentensuche wird nicht umgebaut, und Admin/Portal bleiben unverändert. Ein späterer Produktschicht-Pilot braucht einen eigenen Auftrag.

## Alternatives

- **Inhaltliche Pflichtabschnitte und Veröffentlichungsblockade.** Würde Systeme mit anderen Konzepten bestrafen und leere Pflichtabsätze erzwingen. Verworfen.
- **Begründete Nichtanwendbarkeit (`Nicht zutreffend: …`).** Würde zusätzliche Prosa und eine Konvention einführen, obwohl leere Felder bereits zulässig sind. Verworfen.
- **Systemspezifische Zusatzfelder.** Würden die Struktur pro System verändern und ein drittes System ausschliessen. Verworfen; stattdessen ein universelles `notes`.
- **Version als Pflicht im Header.** Würde Systeme ohne deklarierte Version asymmetrisch behandeln. Verworfen; optionaler Fuss.
- **Kuratierte Katalog-Map behalten und um Bootstrap erweitern.** Würde Redaktionsdaten im Code duplizieren und ein drittes System wieder ausschliessen. Verworfen.
- **Format 3 als separates Sidecar neben Format 2.** Würde zwei Snapshot-Quellen und zwei Importpfade schaffen. Verworfen; Format 3 erweitert den bestehenden Mehrsystem-Snapshot.
- **Neue Plugin-Architektur für Seitentypen.** Würde die bestehende Modulregistry duplizieren. Verworfen.
- **„Erstes System“ als Fallback.** Würde die Regel «keine Systemkennung im Code» nur verschieben. Verworfen.
- **Volle Migration der Produkt-UI auf shadcn/ui.** Würde den laufenden Betrieb und bestehende CSS-Seiten unnötig belasten. Verworfen; inkrementelle Einführung mit Pilot Komponentensuche.
- **Produkt-UI an dokumentierte Systeme koppeln.** Würde den Admin-/Portalchrome bei jedem Systemwechsel verändern. Verworfen; die Produktschicht bleibt neutral.

## Risks / Trade-offs

- **Leere Inhalte als Qualitätsrisiko.** Die Struktur ist vollständig, aber eine Seite kann inhaltlich dünn sein. Das Admin-Panel zeigt den Füllstand beratend; eine redaktionelle Mindestqualität wird nicht technisch erzwungen.
- **Keine inhaltliche Abnahme durch die Strukturprüfung.** Die Prüfung garantiert nur bekannte Felder und einen gültigen Seitentyp. Fachliche Vollständigkeit bleibt redaktionelle Aufgabe.
- **Grosse Migration.** 182 Seiten, 99 Komponenten, 48 Reworks. Die Migration erzeugt viele Berichte und braucht redaktionelle Abnahme. Sie darf Inhalte nicht löschen und nicht automatisch veröffentlichen.
- **Guard-Fehlalarme.** `library: 'shadcn'`, Demo-Imports und Produktlinks sehen wie Systembranches aus. Die Unterscheidung muss dokumentiert und getestet werden; zu breite Ausnahmen untergraben den Guard.
- **Legacy-Felder.** `accessibility`/`verification` bleiben neben den neuen Feldern. Die Migration muss die Werte eindeutig zuordnen und Doppelpflege verhindern.
- **Format-Kompatibilität.** Format 1/2 müssen weiter lesbar bleiben; der Normalisierer und Tests verhindern stille Datenverluste.
- **Katalog ohne Kategorie.** „Weitere Komponenten“ ist ein gültiger Auffangbereich, kann aber unübersichtlich werden. Die Redaktion soll Kategorien pflegen, ohne dass der Code sie erzwingt.
- **Bootstrap als Entwurf.** Bis zur Neuarbeitung fehlt ein veröffentlichter zweiter Referenzbestand. Das ist bewusst, damit vorläufige Inhalte nicht als Referenz erscheinen; der Erststart muss die gewählte Option (a/b/c) klar kommunizieren.
- **Datenbank-Skills als Inhalt.** Markdown aus dem CMS kann irreführende oder schädliche Anweisungen enthalten. Die Prüfung beschränkt sich auf technische Sicherheit und Struktur; fachliche Freigabe bleibt redaktionell. Keine stillen Fallbacks und keine Ausführung.
- **Globale Leitfäden und URLs.** Der Scope-Wechsel ändert den URL-Namensraum und die Navigation. Inhalte, IDs und Freigaben müssen erhalten bleiben; Redirects und Linkanpassungen sind Pflicht. Gemischte system/global-Hierarchien müssen die Validierung verhindern.
- **Globale Rechte.** Systemrollen gelten nicht für globale Seiten. Ohne klare globale Herausgeberberechtigung könnten globale Leitfäden ungewollt offen oder gar nicht pflegbar sein; die Berechtigung wird als Datenfeld/Administratorregel definiert.
- **Kuratierte Guidance kann veralten.** Ein System kann auf fehlende, entfernte oder umbenannte Registry-IDs verweisen. Die Auflösung muss fehlende Ziele ausblenden und im Admin melden; keine toten Links, keine stillen Duplikate.
- **Etappen-Gates vs. Legacy-Fallback.** Der Renderer bleibt bis Etappe I auf dem Legacy-Pfad. Ein vorzeitiges Entfernen bricht bestehende Seiten; die Browser-Abnahme je Etappe muss den Fallback und die migrierten Seiten gemeinsam prüfen.
- **Statik/MCP ohne Datenbank.** Datenbank-Skills müssen in die statische Ausgabe exportiert werden, sonst fehlen sie im MCP. Der Export muss exakte Revisionen und Bindungen mitführen; Entwürfe bleiben ausgeschlossen.
- **UI-Bibliothek vs. Systemunabhängigkeit.** shadcn/ui als Produkt-UI darf nicht als Systemkennung missverstanden werden. Der Guard muss UI-Imports erlauben und Systembranches weiter verbieten; die Trennung muss im Code und in Tests sichtbar sein.
- **CSS-Isolation und Bundle.** Tailwind/Radix können bestehendes CSS, Fokusverhalten und die Bundle-Grösse beeinflussen. Der Pilot muss Preflight-Isolation, Dark Mode und Screenreader prüfen, bevor weitere Flächen migriert werden.

## Open Questions

- Wie werden `accessibility` und `verification` im Einzelfall auf `labels`/`keyboard`/`semantics` und `sources` aufgeteilt? Vor der Komponentenmigration an den bestehenden Seiten prüfen; leere Felder sind zulässig.
- Ist `page.template.notes` der richtige Speicherort, oder soll `notes` ein eigenes Top-Level-Feld werden? Der Entwurf bevorzugt `page.template.notes`, weil es beim Inhalt und im Freigabe-Hash liegt.
- Sollen leere `templateSections` in MCP/Statik mitgeliefert werden oder nur gefüllte Abschnitte? Der Entwurf liefert nur gefüllte Abschnitte; die Struktur bleibt über die Registry und den Admin sichtbar.
- Wie heisst der Auffangbereich im Katalog: „Weitere Komponenten“ oder der bestehende Schlüssel `other`? Der Entwurf verwendet den Schlüssel `other` mit dem Label „Weitere Komponenten“.
- Wie weit reicht die Guard-Ausnahme für Beispiel-/Demo-Pakete? Sie muss auf Bibliothekskennungen beschränkt bleiben, nicht auf Systemkennungen.
- Wie wird der Standard-Skill bei gemischten Kapiteln (z. B. Grundlagen mit Farbe, Typografie, Abstand) konkret hinterlegt: als Kapitel-Default mit Seiten-Overrides oder als Themenknoten unter dem Kapitel? Der Entwurf erlaubt beides über die Vererbung; die Redaktion legt die Themenknoten fest.
- Welche Erststart-Option (a) nicht verfügbar, (b) leeres Bootstrap-System, (c) Entwürfe als Autorenbestand wird gewählt? Empfehlung (a) oder (b).
- Sind Datenbank-Skills global oder pro Design-System scoped? Der Entwurf erlaubt beides über ein Datenfeld; die Standardeinstellung ist global.
- Wie werden Datenbank-Skill-Revisionen in `get_authoring_skill` adressiert: über `skillId` + `revision` oder zusätzlich `version`? Der Entwurf fordert die exakte Fassung und lässt beide Angaben im MCP-Modell zu.
- Bleibt `/handbuch/wissen/<slug>` der globale URL-Namensraum, oder wird `/handbuch/wissen/<chapter>/<slug>` benötigt? Der Entwurf bevorzugt flache URLs für Bestandsschutz; die Alternative ist dokumentiert.
- Welche globale Herausgeberberechtigung wird verwendet: ein Datenfeld am Benutzer oder eine Administrator-only-Regel? Der Entwurf fordert Administratoren/globale Herausgeber und vermeidet Systemrollen für globale Seiten.
