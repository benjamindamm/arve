## ADDED Requirements

### Requirement: Optionaler Basiseditor

Bei aktiviertem Basiseditor MUST Studio Absätze, Überschriften, Hervorhebungen, Listen und Links mit Vorschau, Rückgängig und Wiederholen unterstützen. Jede Korrektur MUST als private Änderung der gemeinsamen Quellen erneut prüfbar sein. Der übrige Ablauf darf keine Editorinstallation voraussetzen.

#### Scenario: Kleine Korrektur während der Prüfung
- **WHEN** eine berechtigte Person einen Link korrigiert, zurücknimmt und erneut anwendet
- **THEN** zeigt die Vorschau den geänderten Link und die betroffene Seite braucht eine neue Prüfung
- **AND** fremde Blöcke bleiben bytegleich und der externe Vorschlag bleibt erhalten

#### Scenario: Modul deaktiviert
- **WHEN** das Modul nach dem Sichern abgeschaltet wird
- **THEN** bleiben die Änderungen extern lesbar und alle Prüfaktionen einschliesslich Bildübersicht verfügbar

### Requirement: Bilder im Basiseditor verwalten

Bei aktiviertem Modul MUST Studio Bilder hochladen, auswählen, zuordnen, ersetzen und lösen können. Der Dienst MUST Berechtigung, Dateityp, Grösse, Bildquelle, Nutzungsrechte und Alternativtext oder dekorative Verwendung prüfen und neue Dateien bis zur Übernahme privat halten.

#### Scenario: Geteiltes Bild ersetzen
- **WHEN** eine Designerin ein auf zwei Seiten verwendetes Bild nur auf einer davon ersetzt
- **THEN** erhält diese Seite einen eigenen Verweis und zeigt die neue Vorschau
- **AND** die andere Seite behält ihre Datei und das Lösen einer Zuordnung löscht keine gemeinsam genutzten Bilder

#### Scenario: Unzulässige Datei
- **WHEN** ein Upload die Richtlinien des Projekts verletzt
- **THEN** erklärt Studio die Ablehnung und lässt die bisherige Zuordnung und die öffentliche Ausgabe unverändert
