## ADDED Requirements

### Requirement: Redaktion aus dem Portal öffnen

Studio MUST berechtigte Personen im Browser mit System, Seite, Abschnitt, möglichst gleicher Scrollposition und einem eindeutigen Rückweg zwischen Lesen und Prüfen wechseln lassen. Die regulären Aktionen müssen ohne Git-Begriffe, lokale Entwicklungswerkzeuge und Shell bedienbar sein.

#### Scenario: Einstieg am Beispiel
- **WHEN** eine Designerin an einem Beispiel „Änderungen prüfen“ wählt
- **THEN** öffnet Studio denselben Abschnitt und bietet passende vorhandene Entwürfe oder einen neuen benannten Entwurf an
- **AND** bei der Rückkehr ist der zuletzt gelesene Stand von der Arbeitsfassung unterscheidbar

#### Scenario: Referenz ohne Schreibziel
- **WHEN** eine externe Story nur über ihren Index bekannt ist
- **THEN** bleibt sie lesbar und Studio bietet keine Bearbeitung der Quelldatei an

### Requirement: Bekannte Arbeitsübersicht und Übergabe

Studio MUST eigene und geteilte Entwürfe, Zuweisungen, Rückfragen, offene Prüfungen und freigegebene Änderungen nach System, Person, Titel und Status zugänglich machen. Die Redaktion kann Personen einladen, mehrere Seiten bündeln und vor Überschneidungen gewarnt werden.

#### Scenario: Zwei zusammengehörige Seiten
- **WHEN** eine Designerin „Button“ und die Regel zum Ladezustand in denselben Entwurf aufnimmt
- **THEN** sieht sie bestehende parallele Arbeiten im erlaubten Bereich und kann den Entwurf einer zweiten Person übergeben
- **AND** die zweite Person findet beide Seiten und offene Aufgaben nach dem erneuten Öffnen wieder

### Requirement: Arbeit schützen und zugänglich halten

Studio MUST persönliche Zwischensicherung, gemeinsame Speicherung und externe Änderungen getrennt anzeigen. Kernaufgaben müssen per Tastatur, mit sichtbarem Fokus, Screenreader, Zoom und Touch ohne Abhängigkeit von Hover, Farbe oder Ziehen möglich sein.

#### Scenario: Verbindung bricht ab
- **WHEN** nach einer bestätigten Zwischensicherung die Sitzung endet oder der Tab geschlossen wird
- **THEN** erhält nur die erneut berechtigte Person ihre gesicherte Auswahl samt Hinweisen auf neuere Beiträge zurück
- **AND** noch unbestätigte Eingaben werden vor dem Verlassen als gefährdet kenntlich gemacht

#### Scenario: Schmaler Bildschirm
- **WHEN** eine Person eine Variante auswählt und zur nächsten Änderung wechselt
- **THEN** bleibt der Fokus am Arbeitsschritt und die Änderung wird auch textlich und für assistive Technik angekündigt

### Requirement: Externe Beiträge ohne Editor einlesen

Studio MUST ohne installiertes Editorpaket und ohne Plugin im Autorenwerkzeug gespeicherte Beiträge beim Öffnen, auf „Aktualisieren“ und über Ereignisse oder regelmässigen Abgleich erkennen. Der Dienst MUST die Herkunft, gemeinsame Basis und einen konsistenten Stand aller betroffenen Dateien belegen, bevor er Zusammenführung und Freigabe zulässt.

#### Scenario: Externe Bearbeitung
- **WHEN** eine Person im erlaubten Entwurfsordner speichert oder einen erreichbaren Branch aktualisiert
- **THEN** kann die Redaktion die Änderungen im Browser vergleichen, kombinieren, freigeben und berechtigt übernehmen
- **AND** die Oberfläche nennt Quelle und zuletzt eingelesenen Stand

#### Scenario: Unvollständiger Stand
- **WHEN** beim Einlesen Dateien wechseln oder ein neu referenziertes Bild noch fehlt
- **THEN** bleibt der letzte vollständige Stand gekennzeichnet und die aktuelle Freigabe gesperrt
- **AND** nach vollständiger Speicherung lässt sich der Beitrag erneut einlesen

#### Scenario: Einziges Original bereits überschrieben
- **WHEN** weder eine gesicherte Ausgangsfassung noch eine eindeutige gemeinsame Basis verfügbar ist
- **THEN** zeigt Studio die lesbare Fassung und erklärt die fehlende Basis ohne einen Vergleich oder eine Freigabe vorzutäuschen
