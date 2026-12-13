## ADDED Requirements

### Requirement: P0 – Globale Beispiele und Verweise
Arve MUST alle 14 globalen Leitfäden mit den in der Seitenliste beschriebenen Aufgaben in Anwendung und Export bereitstellen. Globale Identität und kanonische Abschnitte bleiben erhalten.

#### Scenario: Bedienprobe ausführen
- **WHEN** eine Person eine angekündigte Demo mit Tastatur oder Zeiger bedient
- **THEN** kann sie die dokumentierte Aufgabe ausführen, die Auswirkung erkennen und ohne Änderung realer Daten zurückkehren

#### Scenario: Beispiel fehlt
- **WHEN** eine Probe nicht geladen werden kann
- **THEN** nennt Arve die Einschränkung und eine brauchbare Alternative und die Abnahme der Bedienprobe bleibt offen

#### Scenario: Wegweiser nutzen
- **WHEN** eine Person eine Fachfrage zu Feldern oder Systemzuständen auswählt
- **THEN** erreicht sie über einen funktionierenden Link oder Abschnitt die passende Hilfe auch ohne ausgewähltes Design-System

### Requirement: P0 – Orientierung und schmale Ansicht
Arve MUST für die Wissensübersicht, die vier Kapitel und ihre Einträge die tatsächliche Position anzeigen und horizontalen Seitenüberlauf vermeiden.

#### Scenario: Direktaufruf auf dem Smartphone
- **WHEN** eine Wissensseite bei 360 Pixeln direkt aufgerufen wird
- **THEN** nennt die kompakte Navigation den passenden Kontext und der Rückweg führt zur zugehörigen Übersicht

#### Scenario: Technische Inhalte lesen
- **WHEN** lange Bibliothekspfade und Imports erscheinen
- **THEN** bleiben sie vollständig lesbar und kopierbar und nur der Codeblock darf bei Bedarf horizontal scrollen
