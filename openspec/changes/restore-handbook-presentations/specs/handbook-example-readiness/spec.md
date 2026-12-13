## ADDED Requirements

### Requirement: Paketauflösung und Einbettung getrennt belegen
Die Prüfung MUSS (MUST) pro Paket-ID, exakter Version, Eintrag und Fassung zwischen Konfiguration, Paketauflösung, Erreichbarkeit, Initialisierung und fachlicher Nutzbarkeit unterscheiden.

#### Scenario: Artefakt ohne Manifest
- **GIVEN** die statischen Dateien liegen vor, das CMS kennt das Manifest nicht
- **WHEN** der Betriebsbericht erstellt wird
- **THEN** er benennt Paket, Version, Eintrag und betroffene Seiten als Auflösungsproblem
- **AND** keine Vorlage und kein Seiteninhalt werden zur Fehlerbehebung automatisch geändert

#### Scenario: Falscher Dienst am erwarteten Ort
- **WHEN** die Adresse antwortet, aber der Dienst nicht den gebundenen Eintrag bereitstellt
- **THEN** die Probe gilt als fehlgeschlagen, auch wenn HTTP 200 zurückgegeben wurde
- **AND** die bestehende Belegung und die Sicherheitsregeln bleiben unverändert

#### Scenario: Manifest vorhanden und Rahmen leer
- **WHEN** die erlaubte Einbettung nicht rechtzeitig initialisiert, Ressourcen fehlen oder die letzte Aktion abgeschnitten bleibt
- **THEN** der Bericht trennt Ladefehler, fehlende Rückmeldung und Layoutfehler
- **AND** ein leerer Rahmen zählt nicht als funktionierende Probe

### Requirement: Abgestufte Auslieferung und verständliche Alternative
Die Auslieferung MUSS (MUST) die bestehende Origin-, Paket-, Modul- und Sandbox-Politik einhalten. Bei Ausfall müssen die unabhängigen Darstellungen und die Kernaussage erhalten bleiben.

#### Scenario: Sperre oder deaktiviertes Modul
- **WHEN** eine Probe gesperrt oder deaktiviert ist
- **THEN** sie wird nicht geladen und der öffentliche Text gibt keine internen Diagnosedaten aus
- **AND** eine zugelassene Alternative nennt Aufgabe, erwartete Reaktion und Grenze des Beispiels

#### Scenario: Live-Probe ausgefallen
- **WHEN** die ausführbare Übung ausfällt und Varianten sowie Zustände lokal verfügbar sind
- **THEN** die Vergleiche bleiben lesbar und bedienbar, soweit sie unabhängig sind
- **AND** ein technischer Hinweis allein ersetzt die inhaltliche Erklärung nicht

### Requirement: Unabhängige und portable Pakete
Beispielpakete MÜSSEN (MUST) ohne private Entwicklungsverzeichnisse, implizite Nachbarprojekte oder fest vorausgesetzte lokale Ports reproduzierbar auslieferbar sein.

#### Scenario: Paketwechsel für eine bessere Aufgabe
- **WHEN** neue Daten, Props oder Funktionen das Beispiel verändern
- **THEN** eine passende versionierte Bindung wird im Kandidaten geprüft
- **AND** ein bisher veröffentlichtes Paket wird nicht unter gleicher Identität überschrieben

#### Scenario: Getrennte Umgebungen
- **WHEN** dieselbe veröffentlichte Probe im CMS und in einer statischen Installation unter einem Pfadpräfix erscheint
- **THEN** jede Umgebung nutzt den vorgesehenen erlaubten Auslieferungsweg und zeigt den richtigen Eintrag
- **AND** keine statische Seite benötigt einen lokalen Entwicklungsdienst
