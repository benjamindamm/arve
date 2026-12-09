## ADDED Requirements

### Requirement: Drei Skill-Quellen

Das Autoren-Skill-System MUSS (SHALL) drei Quellen unterstützen: `builtin` aus `.agents/skills/`, `package` aus versionierten Skill-Paketen unter `skill-packages/`/`ARVE_SKILL_PACKAGES` und `database` aus der CMS-Sammlung `authoring-skills`. Jede Quelle MUSS ihre Herkunft, stabile ID, Version/Revision und Namespace (soweit vorhanden) ausweisen. Built-in- und Paket-Skills sind schreibgeschützt; Datenbank-Skills sind im CMS bearbeitbar und veröffentlichbar.

#### Scenario: Built-in-Skill

- **WHEN** ein Seitentyp auf einen mitgelieferten Skill verweist
- **THEN** wird der Skill aus `.agents/skills/` mit fester ID und Revision gelesen und kann nicht im CMS überschrieben werden

#### Scenario: Paket-Skill

- **WHEN** ein Skill-Paket installiert ist
- **THEN** erscheint es mit Namespace/Version als `package`-Quelle und bleibt schreibgeschützt

#### Scenario: Datenbank-Skill

- **WHEN** ein Administrator einen eigenen Skill im CMS anlegt
- **THEN** erscheint er als `database`-Quelle mit eigener ID, Version/Revision und Veröffentlichungsstatus

### Requirement: Auflösungsreihenfolge der Bindung

Die effektive Skill-Bindung MUSS (SHALL) in dieser Reihenfolge aufgelöst werden: Seiten-Override, Kapitel-/Themen-Standard, Seitentyp-Standard aus der Registry, bewusst gelöst (`detached`). Der Seitentyp-Standard gilt für `component`, `pattern` und `layout`; `foundation` und `guide` haben keinen generischen Standard und werden über Kapitel/Thema gebunden; `overview` hat keinen fachlichen Standard. Die Struktur (Seitentypen, Felder) bleibt unverändert.

#### Scenario: Seitentyp-Standard

- **WHEN** eine Komponentenseite weder Seiten-Override noch Kapitel-Standard hat
- **THEN** wird `arve-component-handbook` als Seitentyp-Standard verwendet

#### Scenario: Kapitel überschreibt Seitentyp-Standard

- **WHEN** das Komponenten-Kapitel einen eigenen Standard-Skill trägt
- **THEN** hat der Kapitel-Standard Vorrang vor dem Seitentyp-Standard

#### Scenario: Seiten-Override

- **WHEN** eine Seite `authoringSkillMode: override` und eine gültige Skill-ID trägt
- **THEN** hat der Seiten-Override Vorrang vor Kapitel- und Seitentyp-Standard

#### Scenario: Bewusst gelöst

- **WHEN** eine Seite `authoringSkillMode: detached` hat
- **THEN** wird keine Bindung aufgelöst; die Seite bleibt gültig und veröffentlichbar

### Requirement: Unveränderliche Built-ins und Kopieren

Built-in- und Paket-IDs MÜSSEN (SHALL) unveränderlich sein und DÜRFEN nie still überschrieben werden. „Kopieren“ MUSS einen neuen Datenbank-Skill mit eigener ID und `baseSkillId` erzeugen; das Original bleibt unverändert. Die Herkunft (`source`, `baseSkillId`) MUSS im Datenbank-Skill erhalten bleiben.

#### Scenario: Built-in unverändert

- **WHEN** ein Built-in-Skill kopiert oder bearbeitet werden soll
- **THEN** bleibt die Built-in-ID unverändert; eine Bearbeitung ist nur als neuer Datenbank-Skill mit eigener ID möglich

#### Scenario: Kopie mit Herkunft

- **WHEN** ein Administrator einen Skill kopiert
- **THEN** entsteht ein Datenbank-Skill mit eigener `skillId`, `source: database` und `baseSkillId` des Originals

### Requirement: Datenbank-Skills als sichere Markdown-Inhalte

Datenbank-Skills MÜSSEN (SHALL) aus Markdown-Dateien mit `SKILL.md` und optionalen Referenzdateien bestehen. Es gelten dieselben Grenzen wie für Skill-Pakete: relative POSIX-Pfade, Dateigrösse, Anzahl, Gesamtgrösse und SHA-256-Prüfung. Ausführbare Inhalte, Skripte, Frames, eingebettete Anwendungen und Code-Uploads sind unzulässig. Datenbank-Skills MÜSSEN versioniert, mit Entwurf/Veröffentlichung geführt und einer exakten Revision zugeordnet sein.

#### Scenario: Gültiger Markdown-Skill

- **WHEN** ein Datenbank-Skill eine `SKILL.md` und optionale `.md`-Referenzen innerhalb der Grenzen enthält
- **THEN** kann er als Entwurf gespeichert, geprüft und veröffentlicht werden

#### Scenario: Ausführbarer Inhalt

- **WHEN** ein Datenbank-Skill `<script>`, `<iframe>`, `javascript:` oder einen Event-Handler enthält
- **THEN** lehnt die Prüfung Speichern/Veröffentlichen ab

#### Scenario: Unveränderliche Revision

- **WHEN** eine veröffentlichte Skill-Revision bearbeitet wird
- **THEN** bleibt die veröffentlichte Fassung unverändert und die Änderung erzeugt eine neue Revision

### Requirement: Löschschutz für gebundene Skills

Ein veröffentlichter Datenbank-Skill, der von einer veröffentlichten Seite gebunden ist, DARF (SHALL) nicht gelöscht werden. Die Löschung MUSS blockiert oder eine Neubindung verlangt werden. Nicht gebundene oder nur in Entwürfen gebundene Skills dürfen nach redaktioneller Prüfung gelöscht werden.

#### Scenario: Gebundener Skill

- **WHEN** ein veröffentlichter Datenbank-Skill von einer veröffentlichten Seite verwendet wird
- **THEN** wird die Löschung blockiert oder die Seite muss zuerst neu gebunden werden

#### Scenario: Ungebundener Skill

- **WHEN** ein Datenbank-Skill von keiner veröffentlichten Seite gebunden ist
- **THEN** kann er nach redaktioneller Prüfung gelöscht werden

### Requirement: Skill-Bibliothek im Admin

Der Admin MUSS (SHALL) eine Skill-Bibliothek mit Herkunft (`builtin`/`package`/`database`), Namespace/Version, Revision, Scope und Bindungsstatus anbieten. Aktionen: Anlegen, Kopieren, Bearbeiten, Vorschau, Veröffentlichen, Binden, Override entfernen und Bindung lösen. Nur Administratoren/Herausgeber dürfen Datenbank-Skills anlegen, ändern oder veröffentlichen; Änderungen MÜSSEN über die vorhandene Versionierung/Audit-Spur nachvollziehbar sein.

#### Scenario: Bibliothek filtern

- **WHEN** ein Redakteur die Skill-Bibliothek öffnet
- **THEN** sieht er Herkunft, Version/Revision und Bindungsstatus und kann nach Seitentyp/Quelle filtern

#### Scenario: Unbefugte Bearbeitung

- **WHEN** ein Autor ohne Herausgeberrecht einen Datenbank-Skill ändern will
- **THEN** verweigert der Server die Änderung; die Bibliothek gewährt keine zusätzliche Berechtigung

#### Scenario: Audit

- **WHEN** ein Datenbank-Skill veröffentlicht oder neu gebunden wird
- **THEN** sind Änderung, Akteur und Revision über die bestehende Versionierung/Audit-Spur nachvollziehbar

### Requirement: MCP und statische Ausgabe

`list_authoring_skills` MUSS (SHALL) Quelle, Revision, Namespace/Version und Bindungsstatus liefern. `get_authoring_skill` MUSS die exakte Fassung lesen. Die statische Ausgabe MUSS Datenbank-Skills und Bindungen exportieren; MCP MUSS sie ohne Datenbankzugriff lesen können. Entwürfe von Datenbank-Skills DÜRFEN nicht öffentlich erscheinen.

#### Scenario: MCP-Liste

- **WHEN** ein MCP-Client `list_authoring_skills` aufruft
- **THEN** erhält er Quelle, Revision und Namespace/Version für alle verfügbaren Skills

#### Scenario: Exakte Fassung

- **WHEN** ein MCP-Client `get_authoring_skill` mit einer Skill-ID und Revision aufruft
- **THEN** liest er genau diese Fassung und keine stillschweigend neuere

#### Scenario: Statische Ausgabe

- **WHEN** die statische Ausgabe erzeugt wird
- **THEN** enthält sie die veröffentlichten Datenbank-Skills und Bindungen; MCP liest sie ohne Datenbank

### Requirement: Seeds und Idempotenz

Format 3 MUSS (SHALL) Datenbank-Skills und Bindungen enthalten. Built-ins und Pakete bleiben Code und werden nicht in den Seed dupliziert. Der Import MUSS idempotent sein, bestehende Datenbank-Skills nicht überschreiben und Built-in-/Paket-IDs nicht still ersetzen. Fehlende Datenbank-Skills MÜSSEN berichtet werden.

#### Scenario: Export/Import

- **WHEN** ein Format-3-Seed mit Datenbank-Skills und Bindungen importiert wird
- **THEN** werden Skills und Bindungen wiederhergestellt; Built-ins bleiben unverändert

#### Scenario: Wiederholter Import

- **WHEN** derselbe Seed erneut importiert wird
- **THEN** entstehen keine Duplikate und bestehende Revisionen werden nicht überschrieben

#### Scenario: Built-in-Kollision

- **WHEN** ein Seed eine `skillId` enthält, die bereits als Built-in oder Paket existiert
- **THEN** lehnt der Import den Konflikt ab und überschreibt den Built-in nicht

### Requirement: Scope und Systemunabhängigkeit

Datenbank-Skills MÜSSEN (SHALL) global oder optional auf ein Design-System bezogen sein. Der Systembezug ist ein Datenfeld; im Laufzeitcode gibt es keine Systemkennung für die Skill-Auswahl. Ein drittes System MUSS eigene Datenbank-Skills anlegen, kopieren und binden können, ohne Code zu ändern.

#### Scenario: Globaler Skill

- **WHEN** ein Datenbank-Skill global ist
- **THEN** kann er in jedem Design-System gebunden werden

#### Scenario: Systembezogener Skill

- **WHEN** ein Datenbank-Skill einem Design-System zugeordnet ist
- **THEN** erscheint er nur für dieses System in der Auswahl; die Zuordnung ist ein Datenfeld

#### Scenario: Drittes System

- **WHEN** ein drittes System einen eigenen Datenbank-Skill anlegt und bindet
- **THEN** funktioniert die Auflösung ohne Codeänderung und ohne Systemkennung im Laufzeitcode
