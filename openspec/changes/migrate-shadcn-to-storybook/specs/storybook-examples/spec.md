## ADDED Requirements

### Requirement: Vollständige Beispiele und Proben

Das System MUST die 208 Paketverwendungen aus zehn Paketversionen und die drei HTML-Einbettungen des Ausgangsstands je Seite nachweisen. Es MUST auch die übrigen fachlichen Proben, Vergleiche und Abläufe erhalten.

#### Scenario: Statische Ausgabe
- **WHEN** die Dokumentation ohne bisherige lokale Dienste läuft
- **THEN** stehen die Beispiele einschliesslich Parametern, Abhängigkeiten, Schriften und Quellen unter dem Systempfad bereit
- **AND** jede ursprüngliche Verwendung ist einer geprüften Einbettung oder einer gleichwertigen Story zugeordnet

#### Scenario: Fehlendes Artefakt
- **WHEN** eine benötigte Version fehlt oder ein Beispiel nicht startet
- **THEN** benennt die Prüfung Seite und Beispiel und verhindert die Abnahme
- **AND** die Seite zeigt bei einem Laufzeitfehler eine verständliche Alternative ohne stillen Wechsel auf eine andere Version

### Requirement: Native Szenarien und Bedienbarkeit

Die Migration MUST mindestens eine native Button-Story im Pilot bereitstellen. Ersatz bestehender Beispiele MUST fachlich und interaktiv gegen die Referenz geprüft werden.

#### Scenario: Button im Kontext
- **WHEN** die Button-Dokumentation direkt oder über den Host geöffnet wird
- **THEN** bleiben Aufgabe, Zustände und Vergleich in den Abschnitten Beispiel, Aufbau und Varianten erhalten
- **AND** die Aufgabe läuft als native Story und der Vergleich zeigt die Varianten gleichzeitig

#### Scenario: Dialog und kleine Ansichten
- **WHEN** eine Person den Dialog per Tastatur oder Touch öffnet und schliesst
- **THEN** funktionieren Fokusführung, Schliessen und Fokusrückgabe auch im Host
- **AND** bei 320 Pixeln bleiben Inhalte ohne abgeschnittene Bedienelemente zugänglich und Vergleiche stehen bei Platzmangel untereinander
