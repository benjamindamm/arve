## ADDED Requirements

### Requirement: Aufgabe vor Neufassung prüfen
Die Migration MUSS (MUST) je Leseraufgabe die bisherige Funktion, den tatsächlich erreichbaren Ausgabepfad, die neue Entsprechung und eine begründete Entscheidung erfassen.

#### Scenario: Anleitung ist vorhanden und die Probe fehlt
- **GIVEN** eine veröffentlichte Seite beschreibt einen bedienbaren Filter
- **WHEN** nur die Beschreibung und die Beispieldaten ausgegeben werden
- **THEN** die Diagnose trennt fehlende Daten, Bindung, Renderer und Auslieferung
- **AND** der Text bleibt bis zu einer eigenen fachlichen Entscheidung erhalten

#### Scenario: Alter Quelltext ohne aktive Route
- **WHEN** eine historische Datei bereits durch eine gemeinsame Ansicht oder einen Umzug ersetzt war
- **THEN** die Erhebung kennzeichnet den tatsächlichen Pfad und verlangt keine zusätzliche Kopie der Seite

### Requirement: Gemeinsame Auswahl für alle Systeme
Die Ansicht MUSS (MUST) sich aus den vorhandenen Struktur- und Modulverträgen, expliziten Bindungen und autorisierten Inhalten ergeben. Der Laufzeitpfad darf keine Sonderauswahl anhand von Systemkennung, URL, Titel, Bibliotheksrevision, Beispielbegriff oder Blocknamen hinzufügen.

#### Scenario: Gleiche Fähigkeit und verschiedene Daten
- **GIVEN** zwei Systeme mit abweichenden Skalen und ein drittes ohne Contract
- **WHEN** sie dieselbe unterstützte Darstellung mit eigenem Material verwenden und eine Seite umbenannt wird
- **THEN** jedes System zeigt nur die eigene Skala und die Bindung bleibt unabhängig vom Namen erhalten
- **AND** die dritte Einrichtung benötigt keine Änderung am Anwendungsbild

#### Scenario: Zwei Ansichten für Farbaufgaben
- **WHEN** die Redaktion Farbpalette und Anwendung auf unterschiedlichen Flächen auswählt
- **THEN** beide Aufgaben haben explizit unterscheidbare, validierte Darstellungsdaten
- **AND** eine fehlende Rolle wird nicht aus einem anderen System ergänzt

#### Scenario: Fehlender oder inkompatibler Beitrag
- **WHEN** eine gespeicherte Bindung nicht mehr exakt auflösbar oder deaktiviert ist
- **THEN** die erlaubten Inhalte bleiben in der Standardansicht oder als Alternative lesbar
- **AND** die Redaktion sieht den Grund und die Anwendung wählt keine beliebige Ersatzversion

### Requirement: Inhalte vollständig und einmalig ausgeben
Die kanonische Ausgabe MUSS (MUST) alle autorisierten Abschnittsinhalte samt Reihenfolge, Beziehungen, Ankern, Quellen und Textalternativen erhalten. Die Auswahl eines ersten Beispiels darf weitere Inhalte nicht verdrängen.

#### Scenario: Abschnitt mit mehreren Proben
- **GIVEN** ein Beispielabschnitt mit Erklärung und zwei Übungen sowie Varianten und Zustände mit eigenen Gruppen
- **WHEN** ein kanonisches Textfeld ausgefüllt oder später geleert wird
- **THEN** jede zugeordnete Probe und jede Vergleichsgruppe erscheint genau einmal im richtigen Abschnitt
- **AND** nur tatsächlich leere Abschnitte entfallen

#### Scenario: Altbestand ohne eindeutige Zuordnung
- **WHEN** eine nicht zugeordnete Darstellung oder ein unbekannter historischer Feldbezug angetroffen wird
- **THEN** die Migration meldet den Konflikt, erhält die Quelle und überschreibt weder Fassung noch IDs
- **AND** die lesbare Alternative bleibt auffindbar

### Requirement: Bessere Beispiele ersetzen den früheren Anwendungsfall
Ein Ersatz MUSS (MUST) den dokumentierten Ausgangszustand, die entscheidenden Varianten, die Daten und die erwartete Wirkung belegen. Ein eigener Vergleich bleibt erhalten, wenn er eine weitere Frage beantwortet.

#### Scenario: Funktional abweichende Demo
- **GIVEN** die Anleitung verlangt zwei gleichzeitig geöffnete Antworten
- **WHEN** das eingebettete Beispiel nur eine offene Antwort erlaubt
- **THEN** die Übernahme gilt auch bei erreichbarem Paket als unvollständig
- **AND** der frühere Fall bleibt bis zu einer gleichwertigen Lösung oder begründeten fachlichen Ablösung nachverfolgbar

#### Scenario: Erfolgreich ersetzte Illustration
- **WHEN** die neue kompakte Komponente denselben Zustand, dieselbe Aufgabe und alle notwendigen Informationen zugänglich vermittelt
- **THEN** sie kann nach Abnahme die frühere Illustration im Lesefluss ersetzen
- **AND** keine doppelte Abbildung oder verwaiste Bildunterschrift bleibt sichtbar
- **AND** die frühere Quelle bleibt im Wiederherstellungsnachweis erhalten

#### Scenario: Kein künstliches Verhalten
- **WHEN** die Aufgabe den Vergleich unbewegter Grössen oder Beschriftungen erfordert
- **THEN** eine beschriftete Probe in Originalgrösse ist zulässig und erzeugt keine funktionslosen Bedienelemente

### Requirement: Systemgrenzen der Leitfäden wahren
Globale Arbeitshilfen MÜSSEN (MUST) ihre globale Identität behalten. Die Wiederherstellung eines Beispiels darf keine kundenspezifischen Inhalte in der Produktschicht verteilen.

#### Scenario: Früher systemgebundener Leitfaden
- **WHEN** die Übung eines heute globalen Leitfadens wiederhergestellt wird
- **THEN** der Aufruf aus zwei Systemen führt zum selben globalen Ziel
- **AND** das Beispiel hat keine versteckte Abhängigkeit von einer Systemversion, deren privaten Quellen oder einem Kundenseed
