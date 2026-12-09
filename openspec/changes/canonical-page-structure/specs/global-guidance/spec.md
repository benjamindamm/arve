## ADDED Requirements

### Requirement: Globale Einträge sind Code, keine DB-Seiten

Allgemeine Arve-Leitfäden MÜSSEN (SHALL) als mitgelieferte, strukturierte Code-Registry (Dateien/Module) geführt werden. `pageScope: global` beschreibt diese Registry-Einträge, nicht Datenbankseiten. Sie verwenden dieselben Seitentypen, Felder, `notes`, `sectionKey`, optionale Skill-Bindungen und dieselbe Strukturprüfung wie Systemseiten, haben aber kein `designSystem`, keine Systemversion und keine Systemmodule. Arves eigene Texte (`/handbuch`, Admin-/Produkttexte, Skills) bleiben Code/Dateisystem und werden nicht in DB/Seed dupliziert.

#### Scenario: Globaler Registry-Eintrag

- **WHEN** ein globaler Arve-Leitfaden gerendert wird
- **THEN** stammt er aus der Code-Registry und hat kein `designSystem`, keine Systemversion und keine Systemmodule

#### Scenario: Datenbankseite

- **WHEN** eine Seite in der Datenbank liegt
- **THEN** ist sie `pageScope: system` und gehört zu einem Design-System; globale Arve-Leitfäden werden nicht als DB-Seiten angelegt

#### Scenario: Keine Arve-Texte im Seed

- **WHEN** ein Systemseed importiert wird
- **THEN** enthält er keine Arve-Handbuchseiten, Admin-Texte oder globalen Leitfäden

### Requirement: Code-Registry-Hierarchie

Die Code-Registry MUSS (SHALL) genau eine Wurzel „Arve-Handbuch“ und feste Kapitelrollen `method`, `accessibility`, `operations`, `contribute`, `other` enthalten, darunter die mitgelieferten Seiten. Kapitel dürfen leer bleiben. Die Registry ist systemunabhängig; ein drittes System erhält keinen Sonderfall. Die kanonische URL ist `/handbuch/wissen/<slug>`; das bestehende `/handbuch` bleibt Arve-Einstieg.

#### Scenario: Globale Wurzel

- **WHEN** die Code-Registry geladen wird
- **THEN** gibt es genau eine globale Wurzel und feste Kapitelrollen; die Einträge sind keine DB-Pages

#### Scenario: Bestehender Arve-Einstieg

- **WHEN** `/handbuch/autoren-skills` oder `/handbuch/rechte-und-freigabe` aufgerufen wird
- **THEN** bleibt die bestehende Seite unverändert; `/handbuch/wissen` ist ein eigener Teilbaum

#### Scenario: Leeres Kapitel

- **WHEN** ein globales Kapitel keine Seiten enthält
- **THEN** bleibt es gültig; es werden keine Inhalte erfunden

### Requirement: Suche, MCP und statische Ausgabe aus der Registry

Globale Leitfäden MÜSSEN (SHALL) aus der Code-Registry in Suche, MCP und statische Ausgabe aufgenommen werden, unabhängig von `ARVE_REFERENCE_SYSTEMS` und ohne Datenbankzugriff. Suchtreffer und MCP-Einträge MÜSSEN `scope: global|system` nennen. `get_documentation_page`/`get_page` MÜSSEN globale Leitfäden über ihren kanonischen Pfad lesen. Systemseiten dürfen verlinken, ohne Inhalte zu duplizieren.

#### Scenario: Suche ohne Systeme

- **WHEN** `ARVE_REFERENCE_SYSTEMS=none` gesetzt ist
- **THEN** bleiben globale Arve-Leitfäden in Suche/MCP/Statik verfügbar

#### Scenario: MCP liest Registry

- **WHEN** ein MCP-Client eine globale Seite über ihren kanonischen Pfad liest
- **THEN** liefert der Server den Registry-Inhalt ohne Datenbankzugriff

#### Scenario: Scope im Treffer

- **WHEN** ein Suchtreffer zu einer globalen oder Systemseite erscheint
- **THEN** nennt er `scope: global` bzw. `scope: system`

### Requirement: Kuratierte System-Guidance

Ein Design-System MUSS (SHALL) eine datengetriebene, geordnete Zuordnung `guidance` zu IDs der Code-Registry besitzen. Die Zuordnung ist kuratiert, nicht automatisch vollständig; sie enthält optionale Reihenfolge und Anzeigetext. Ein System ohne Zuordnung ist gültig. Die Zuordnung erzeugt keine Kopie und keine zweite URL. Fehlende oder entfernte Registry-IDs werden ausgeblendet und im Admin gemeldet.

#### Scenario: Kuratierte Auswahl

- **WHEN** ein System-Herausgeber einen Registry-Leitfaden auswählt und sortiert
- **THEN** erscheint der Verweis in der System-Guidance; der globale Inhalt bleibt unverändert

#### Scenario: Leere Auswahl

- **WHEN** ein System keine Guidance-Zuordnung hat
- **THEN** ist das System gültig und die Sidebar zeigt keinen zweiten Bereich

#### Scenario: Fehlende ID

- **WHEN** eine Guidance-ID nicht (mehr) in der Registry existiert
- **THEN** wird sie nicht verlinkt und im Admin als fehlend gemeldet

#### Scenario: Keine Duplikate

- **WHEN** dieselbe Registry-ID mehrfach zugeordnet wird
- **THEN** verhindert die Prüfung Duplikate; der Inhalt wird nicht kopiert

### Requirement: Zwei Sidebar-Bereiche

Die Systemnavigation MUSS (SHALL) einen primären Bereich „Design-System“ und einen sekundären Bereich „Arbeitshilfen aus Arve“ zeigen. Der zweite Bereich ist einklappbar, visuell zurückgenommen und nur sichtbar, wenn Einträge vorhanden sind. Der aktive Zustand und der Breadcrumb MÜSSEN den globalen Scope eindeutig kennzeichnen; die kanonische URL bleibt `/handbuch/wissen/<slug>`.

#### Scenario: Zwei Bereiche

- **WHEN** ein System Guidance-Einträge hat
- **THEN** zeigt die Sidebar zuerst die Systemseiten und darunter „Arbeitshilfen aus Arve“

#### Scenario: Aktive globale Seite

- **WHEN** eine globale Seite über die Systemsidebar geöffnet wird
- **THEN** zeigt die Navigation den globalen Scope und die kanonische URL

#### Scenario: Kein Guidance-Bereich ohne Einträge

- **WHEN** ein System keine Guidance-Einträge hat
- **THEN** wird der zweite Bereich nicht gerendert

### Requirement: Admin-Auswahl und Rechte

System-Herausgeber MÜSSEN (SHALL) die Guidance-Auswahl pro System pflegen dürfen: Registry-IDs auswählen, sortieren, Anzeigetext ändern und entfernen. Die globalen Inhalte selbst bleiben Arve-Redaktion im Code; der Admin darf sie nicht bearbeiten. Die Admin-Vorschau zeigt die Sidebar; fehlende IDs werden nicht angeboten.

#### Scenario: System-Herausgeber pflegt Auswahl

- **WHEN** ein System-Herausgeber eine Registry-ID auswählt oder entfernt
- **THEN** ändert sich nur die Zuordnung, nicht der globale Inhalt

#### Scenario: Unbefugte Änderung

- **WHEN** ein Autor ohne Herausgeberrecht die Guidance-Auswahl ändern will
- **THEN** verweigert der Server die Änderung

#### Scenario: Keine globale Inhaltsbearbeitung

- **WHEN** ein Administrator die Skill-/Leitfadenbibliothek öffnet
- **THEN** kann er globale Arve-Leitfäden ansehen, aber nicht im CMS bearbeiten

### Requirement: Migration aus DB/Seed in die Registry

Die allgemeinen shadcn-Guide-Seiten MÜSSEN (SHALL) aus dem DB-/Seed-Bestand in die Code-Registry überführt werden. Inhalte, IDs und Freigaben werden vor der Entfernung gesichert; alte `/systems/shadcn/...`-URLs werden per Redirect erhalten. Systemseiten, die darauf verlinken, werden angepasst. Keine Inhaltsduplikate; nicht zuordenbare Seiten werden berichtet, nicht gelöscht. Chart-Paletten mit Systemtokens bleiben systemgebunden.

#### Scenario: Kandidat wird Registry-Eintrag

- **WHEN** eine allgemeine Guide-Seite wie Gestaltungs-Pilot in die Registry überführt wird
- **THEN** bleibt der Inhalt erhalten, die DB-Seite wird entfernt und die alte URL leitet auf `/handbuch/wissen/<slug>` weiter

#### Scenario: Systemgebundene Seite bleibt

- **WHEN** eine Seite Systemtokens, Systemversionen oder Chart-Paletten benötigt
- **THEN** bleibt sie `pageScope: system` und wird nicht in die Registry überführt

#### Scenario: Prüffall mit Systemkindern

- **WHEN** eine Methodikseite systemgebundene Beispielkinder hat
- **THEN** werden Methodik und Beispielkinder getrennt; die Kinder bleiben im System oder werden neu zugeordnet

### Requirement: Format 3 und idempotenter Import

Format 3 MUSS (SHALL) nur `system.guidance` als Verweise auf Registry-IDs enthalten, keine globalen Seiten und keinen globalen Seed. Der Import ist idempotent; ein System ohne Zuordnung bleibt gültig; Standardprofile dürfen eine Auswahl vorbefüllen, aber nicht erzwingen.

#### Scenario: Guidance im Seed

- **WHEN** ein Format-3-Seed `system.guidance` enthält
- **THEN** wird die Zuordnung idempotent importiert; fehlende IDs werden gemeldet, nicht erfunden

#### Scenario: Kein globaler Seed

- **WHEN** ein Seed importiert wird
- **THEN** entstehen keine globalen DB-Seiten und keine Duplikate der Code-Registry

#### Scenario: Drittes System

- **WHEN** ein drittes System eine eigene Guidance-Auswahl anlegt
- **THEN** funktioniert die Sidebar/MCP ohne Codeänderung und ohne Systemkennung

### Requirement: Keine Systemkennung

`pageScope: global`, die Registry und `system.guidance` MÜSSEN (SHALL) Daten bzw. Code-Verträge ohne Systemkennung sein. Der Laufzeitcode DARF globale Leitfäden nicht über Systemnamen, feste Systempfade oder Slug-Präfixe auswählen. Dieselben Struktur-, Skill- und Renderer-Regeln gelten für globale und Systemseiten.

#### Scenario: Drittes System

- **WHEN** ein drittes Design-System angelegt wird
- **THEN** bleiben globale Leitfäden unverändert und es ist keine Codeänderung nötig

#### Scenario: Kein Systemrenderer

- **WHEN** ein globaler Leitfaden gerendert wird
- **THEN** verwendet er denselben generischen Renderer und dieselbe Strukturprüfung wie Systemseiten, ohne Systemkennung
