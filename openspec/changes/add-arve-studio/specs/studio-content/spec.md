## ADDED Requirements

### Requirement: Gemeinsame unabhängige Quellen

Studio MUST mit einer lesbaren Markdown-Datei je Seite, YAML-Kopf, optionalen deklarativen Begleitdateien und Navigation arbeiten. Version, erlaubte Pfade und verbindliche Prüfungen müssen für Studio, Agenten und CI dokumentiert und ohne laufendes Studio, Git, Payload oder MCP lokal nutzbar sein.

#### Scenario: Bestandsseite bearbeiten
- **WHEN** eine externe Bearbeitung einen Absatz und einen Parameter des zugehörigen Beispiels ändert
- **THEN** lesen Studio und der eigenständige Build denselben Inhalt aus denselben Quellen
- **AND** die Bearbeitung erzeugt weder ausführbaren redaktionellen Code noch einen zweiten massgeblichen Stand in generierten Dateien

#### Scenario: Formatwechsel
- **WHEN** eine ältere Fassung eine Migration benötigt
- **THEN** sind betroffene Quellen, Vorschau, Sicherung und erneute Prüfung vor der Umstellung möglich
- **AND** blosses Öffnen migriert keine Dateien

### Requirement: Lokale Änderungen und stabile Identität

Studio MUST nur den beauftragten Quellbereich schreiben und System-, Seiten- und Blockkennungen dauerhaft erhalten. Verschieben, Umbenennen, Kopieren und Entfernen müssen Verweise, Reihenfolge, Diskussionen und bisherige Ziele berücksichtigen.

#### Scenario: Unveränderte Datei
- **WHEN** eine Seite geöffnet und unverändert gespeichert wird
- **THEN** bleibt ihr Inhalt einschliesslich Zeilenenden, Kommentaren, YAML-Reihenfolge und unbekannten Feldern bytegleich
- **AND** es entsteht kein Commit und keine neue fachliche Revision

#### Scenario: Einzelkorrektur neben einer unbekannten Erweiterung
- **WHEN** eine Person einen Satz korrigiert
- **THEN** ändert sich nur dieser Quellbereich oder der Dienst stoppt vor dem Schreiben mit einer verständlichen Erklärung
- **AND** unbekannte Blöcke, fremde Dateien, Arbeitsstände und generierte Ausgaben bleiben unverändert

#### Scenario: Umbenennung und Kopie
- **WHEN** eine Seite verschoben und ein Beispiel dupliziert wird
- **THEN** behält die Seite ihre Identität und alte Links bleiben gültig oder erhalten einen geprüften Alias
- **AND** die Kopie erhält eine neue Kennung und bestehende Kommentare bleiben am Original

### Requirement: Systeme durch Daten konfigurieren

Studio MUST mehrere Systeme gleich behandeln, ein System leer oder aus einem Profil im Browser anlegen und Systemstart, einheitliche Kapitelrollen, erlaubte Unterkapitel und Reihenfolge validieren. Ein bestehendes externes Storybook darf ohne lokale Bearbeitungsquelle lesbar bleiben.

#### Scenario: Drittes System
- **WHEN** ein Administrator nach zwei eingerichteten Systemen ein drittes leeres System anlegt
- **THEN** entsteht es mit eigener Identität und den gemeinsamen Kapitelrollen ohne Codeänderung oder übernommene Kundeninhalte
- **AND** fehlende optionale Kapitelinhalte und Beispiele sind zulässig

#### Scenario: Ungültige Struktur
- **WHEN** die Redaktion im Seitenbaum einen Zyklus, eine doppelte Kennung oder eine systemfremde Elternseite erzeugen würde
- **THEN** verhindert Studio die Änderung und zeigt die betroffene Stelle und mögliche Korrektur

### Requirement: Seitentypen, Darstellung und Skills

Studio MUST Übersicht, Grundlage, Leitfaden, Layout, Pattern und Komponente mit ihrer kanonischen Abschnittsfolge abbilden. Darstellungen und Autoren-Skills sind unabhängige Bindungen. Leere optionale Abschnitte entfallen. Struktur und technische Regeln sind ohne KI prüfbar.

#### Scenario: Eigene Übersicht
- **WHEN** eine Autorin ein versioniertes Template mit Karten und Katalog auswählt und den geerbten Skill überschreibt oder löst
- **THEN** bleiben Seitentyp und Inhalte erhalten und die Herkunft des wirksamen Skills ist sichtbar
- **AND** die Redaktion trennt Autorenfragen, belegte Vorgaben, technische Fehler und menschliche Entscheidungen

#### Scenario: Darstellung fehlt
- **WHEN** ein zuvor verwendetes Template oder ein Baustein fehlt
- **THEN** bleiben die Quelldaten erhalten und eine Ersatzansicht kennzeichnet die Lücke
- **AND** eine nicht belegbare Ausgabe kann nicht versehentlich freigegeben werden

#### Scenario: Globale Anleitung
- **WHEN** ein System einen globalen Arve-Leitfaden verlinkt
- **THEN** bleibt dieser unter seiner eigenen Adresse ohne Systemzuordnung und wird nicht mit dem Systementwurf überschrieben

### Requirement: Nachweis je Seite im YAML-Kopf

Studio MUST im Markdown-Kopf optional `editorial.status` mit `draft`, `clarify`, `review` oder `checked` lesen und bei Freigabe `editorial.approval` als Verweis auf eine geschützte Entscheidung setzen. Nur ein passender Nachweis für Projekt, System, Seite, fachlichen Inhalt, Ausgabe und Abhängigkeiten darf „Geprüft“ begründen. Das Setzen der beiden Statusfelder allein darf den fachlichen Fingerabdruck nicht verändern.

#### Scenario: Zwei Seiten in einem Entwurf
- **WHEN** eine berechtigte Person nur die erste Seite freigibt
- **THEN** erhält nur deren privater YAML-Kopf den Status `checked` mit Freigabeverweis
- **AND** die gemeinsame Übernahme wartet auf die zweite Seite und das Original bleibt unverändert

#### Scenario: Kopierte oder veraltete Freigabe
- **WHEN** ein externer Beitrag einen Freigabeverweis kopiert oder eine geprüfte Abhängigkeit verändert
- **THEN** gelten alle betroffenen Fassungen als ungeprüft und die Übernahme bleibt blockiert
- **AND** gültige Entscheidungen unabhängiger Seiten bleiben erhalten

#### Scenario: Bestandsseite ohne Status
- **WHEN** der YAML-Kopf keine Redaktionsangaben enthält
- **THEN** zeigt Arve „Nicht eingeordnet“ und lässt die Datei beim Lesen unverändert
