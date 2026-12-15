## ADDED Requirements

### Requirement: Dateimodus ohne weitere Infrastruktur

Der Dateiadapter MUST mit einem konfigurierten Ordner und privatem Arbeitsbereich ohne Git-Installation, Repository, Anbieter, Datenbank oder Netzwerkverbindung zu einem Anbieter funktionieren. Studio MUST die verfügbaren Funktionen aus den Fähigkeiten des aktiven Adapters ableiten.

#### Scenario: Lokaler Einstieg
- **WHEN** ein Team den Dienst mit einem beschreibbaren Handbuchordner ohne Git-Metadaten startet
- **THEN** kann es externe Beiträge im Browser vergleichen, zusammenführen, freigeben und sicher ins Projekt übernehmen
- **AND** Branches, entfernte Synchronisation und dauerhafter Verlauf werden nicht als verfügbare Aktionen angeboten

#### Scenario: Privater oder gemeinsamer Ordner
- **WHEN** eine lokale Speicherung bestätigt ist
- **THEN** heisst der Zustand „Entwurf gespeichert“ und nur bei nachweislich gemeinsamer Ablage „Im Team gespeichert“
- **AND** eine Übergabe ist nur für Personen mit Zugriff auf denselben Dienst und Entwurf möglich

### Requirement: Geschützte Arbeitskopie statt direktem Überschreiben

Der Dateiadapter MUST die gemeinsame Ausgangsfassung und den aktuellen Entwurf getrennt erhalten. Zwischensicherung, gemeinsames Speichern, Prüfung und reine Freigabe dürfen das Original nicht verändern.

#### Scenario: Vergleich nach Neustart
- **WHEN** eine Designerin Text und Beispiel extern in der Arbeitskopie ändert, speichert und der Dienst neu startet
- **THEN** sind Basis, Entwurf und zugehörige Dateien wieder auffindbar und im bisherigen Vergleich darstellbar
- **AND** die öffentliche Quelle enthält weiterhin den ursprünglichen Text

#### Scenario: Verwerfen
- **WHEN** eine Person „Verwerfen“ wählt
- **THEN** zeigt Studio den betroffenen Umfang und weitere Beteiligte vor der Bestätigung
- **AND** persönliche Änderungen lassen sich ohne Verlust gemeinsamer Arbeit zurücknehmen und ein geschlossener gemeinsamer Entwurf bleibt während der Aufbewahrungsfrist wiederauffindbar

### Requirement: Fremde Änderungen vor der Übernahme erkennen

Der Dateiadapter MUST vor jedem gemeinsamen Speichern und unmittelbar vor der Übernahme die erwarteten Inhaltsstände der Beteiligten und des Originals vergleichen. Neue, entfernte, verschobene und abhängige Dateien gehören zum Vergleich.

#### Scenario: Agent ändert das Original
- **WHEN** ein Agent nach Öffnen des Entwurfs dieselbe Beschriftung direkt im Original ändert und die Änderungszeit gleich bleibt
- **THEN** erkennt Studio die Abweichung am Inhalt und fordert die visuelle Klärung an
- **AND** keine der Fassungen geht verloren

#### Scenario: Neue Änderung im letzten Moment
- **WHEN** sich das Original nach der Prüfung und vor dem Austausch ändert
- **THEN** wird der vorbereitete Stand nicht aktiviert und der Vergleich wird aktualisiert

### Requirement: Konsistente Übernahme und begrenzter Verlauf

Der Dateiadapter MUST einen geprüften Änderungssatz ganz oder gar nicht sichtbar machen. Übernahme darf nur bei nachgewiesener Schreibkoordination erfolgen. Der Dienst MUST Wiederanlauf und Rücknahme unvollständiger Vorgänge von einer dauerhaften Historie unterscheiden.

#### Scenario: Unterbrechung beim Austausch
- **WHEN** die Übernahme einer Seite mit YAML-Begleitdatei und Navigation unterbrochen wird
- **THEN** sehen Leser auch nach Wiederanlauf ausschliesslich einen vollständigen alten oder vollständigen neuen Stand
- **AND** eine Wiederholung derselben Anfrage führt zu keiner zweiten Übernahme

#### Scenario: Speicher erlaubt keine sichere Übernahme
- **WHEN** ein Zielordner weder konsistente Aktivierung noch ausreichenden Ausschluss konkurrierender Zugriffe erlaubt
- **THEN** bleibt der Entwurf gesichert und Studio erklärt die blockierte Übernahme vor einer Änderung des Originals

#### Scenario: Vergleich nach erfolgreicher Übernahme
- **WHEN** der neue Stand bestätigt und die technische Sicherungsfrist abgelaufen ist
- **THEN** bleibt der aktuelle Inhalt lesbar und Studio verspricht keine Wiederherstellung früherer Fassungen ohne Historienfunktion
