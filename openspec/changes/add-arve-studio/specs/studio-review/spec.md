## ADDED Requirements

### Requirement: Vertrauter Vergleich

Studio MUST die Ansichten „Veröffentlicht“, „Entwurf“ und „Nebeneinander“ mit Feldern, Beispielen, Quellen, Reihenfolge und entfernten Inhalten anbieten. Wo nur eine Projektfassung bekannt ist, muss die Beschriftung „Original“ lauten. Persönliche Prüfung und gemeinsames Gespräch bleiben getrennt.

#### Scenario: Geändertes Beispiel bei unverändertem Regeltext
- **WHEN** eine Abbildung durch ein bedienbares Beispiel ersetzt wurde
- **THEN** findet die prüfende Person die geänderte Stelle, kann beide Ausgaben im tatsächlichen Template vergleichen und das Beispiel selbst testen
- **AND** ein erfolgreich geladenes Beispiel zählt nicht als persönliche Prüfung

#### Scenario: Neue oder entfernte Seite
- **WHEN** eine Seite nur auf einer Seite des Vergleichs existiert
- **THEN** nennt Studio den Grund für die fehlende Fassung und zeigt die vorhandene Ausgabe
- **AND** bei geringer Breite werden beide Seiten des Vergleichs mit eindeutiger Zuordnung untereinander dargestellt

### Requirement: Beiträge beider Speicherarten visuell abgleichen

Studio MUST unabhängige Änderungen anhand der gemeinsamen Ausgangslage zusammenführen und das Gesamtergebnis fachlich und strukturell prüfen. Widersprüche müssen einzeln mit Basis, beiden Beiträgen und Urhebern soweit bekannt entscheidbar sein. Konfliktmarker dürfen nicht in der Prüfansicht erscheinen.

#### Scenario: Unabhängige Eigenschaften
- **WHEN** eine Person die Beschriftung und eine andere die Grösse desselben Beispiels ändert
- **THEN** zeigt Studio das kombinierte Ergebnis und kennzeichnet beide Änderungen
- **AND** ein ungültiger Verweis oder eine unzulässige Kombination blockiert die Übernahme trotz erfolgreichem Textabgleich

#### Scenario: Zwei Beschriftungen
- **WHEN** beide Personen dieselbe Beschriftung unterschiedlich ändern
- **THEN** kann die Redaktion eine Variante wählen oder eine dritte Fassung extern anfordern und erneut prüfen
- **AND** unabhängige Arbeit bleibt gesichert und bei einem weiteren Beitrag wird die offene Entscheidung neu geprüft

#### Scenario: Keine eindeutige Zuordnung
- **WHEN** Löschen und Bearbeiten, Verschieben, Umbenennen, Reihenfolge, Medien oder ein unbekanntes Format zusammentreffen
- **THEN** zeigt Studio die Folgen und bewahrt die betroffenen Quellen
- **AND** technisch unlösbare Fälle lassen sich samt Kontext an die Entwicklung übergeben, ohne dass die Redaktion Quelltext bearbeiten muss

### Requirement: Standgebundene Zusammenarbeit

Studio MUST Kommentare, Antworten, Aufgaben und Erledigungen einer Person, einem Stand und einer Seite, einem Abschnitt oder Block zuordnen. Persönliche Notizen, persönliche Prüfung, gemeinsames Gespräch, Agentenhinweise und fachliche Freigabe müssen unterscheidbar bleiben.

#### Scenario: Bezug verschoben
- **WHEN** ein kommentierter Block verschoben, geändert oder entfernt wird
- **THEN** folgt das Gespräch der stabilen Kennung oder erscheint mit nachvollziehbarem ursprünglichem Bezug als veraltet
- **AND** eine erledigte Rückfrage und eine persönliche Markierung erteilen keine Freigabe

#### Scenario: Agent gibt eine Empfehlung
- **WHEN** ein Agent eine Prüfung als erfolgreich meldet
- **THEN** ist der Bericht mit seiner Herkunft sichtbar und nur ein berechtigter Mensch kann fachlich entscheiden

### Requirement: Geprüfte Ausgabe und vollständiger Umfang

Studio MUST vor jeder Übernahme den vollständigen tatsächlichen Änderungssatz, Ausgangs- und Zielstand, Rechte und relevante Ausgabenachweise prüfen. Freigaben gelten für belegte Inhalte und Ausgaben einschliesslich Beispielen, Templates und Abhängigkeiten. Fehlende Nachweise blockieren die Fortgeltung.

#### Scenario: Nur freigeben
- **WHEN** ein berechtigter Mensch „Nur freigeben“ bestätigt
- **THEN** wird der genaue Stand als produktionsbereit protokolliert
- **AND** Original, Zielbranch und öffentliche Ausgabe bleiben unverändert

#### Scenario: Nachträglich geänderte Ausgabe
- **WHEN** nach einer Freigabe eine Story oder ein Template bei unverändertem Seitentext anders gerendert wird
- **THEN** verlangt Studio für den betroffenen Teil erneute Prüfung und zeigt die Ursache
- **AND** nur ein belegbar gleichwertiger Abschnitt darf seine bisherige fachliche Entscheidung behalten

#### Scenario: Gemischter Änderungsantrag
- **WHEN** der Zielstand zusätzlich Programmcode oder ein anderes System betrifft
- **THEN** zeigt Studio den erweiterten Umfang im Rahmen der Leserechte und wartet auf alle benötigten Prüfungen
- **AND** keine redaktionelle Freigabe deckt unberechtigte Änderungen oder erforderliche Codeprüfungen ab

### Requirement: Auslieferung bestätigen

Studio MUST die Aktionen „Änderungen anfordern“, „Nur freigeben“, „Übernehmen“ und bei angebundener Auslieferung „Freigeben und veröffentlichen“ mit getrennten Ergebnissen anbieten. „Veröffentlicht“ erfordert den belegten aktiven Stand.

#### Scenario: Übernahme ohne Auslieferungsdienst
- **WHEN** das Schreiben ins Projekt erfolgreich war und kein Auslieferungsnachweis vorhanden ist
- **THEN** meldet Studio „Übernommen“ und kennzeichnet die Auslieferung als unbekannt

#### Scenario: Fehler nach Integration
- **WHEN** die Auslieferung nach erfolgreicher Übernahme scheitert
- **THEN** bleibt der zuletzt funktionierende Stand aktiv und Studio zeigt den Fehler mit der betroffenen Fassung
- **AND** ein gezielter erneuter Versuch wiederholt weder die Übernahme noch die fachliche Entscheidung

### Requirement: Selektives Ergebnis im Layout prüfen

Studio MUST pro Seite, Abschnitt, Feld, Beispiel und Bild Übernahme, Ablehnung, Rückfrage und Rücknahme der Auswahl ermöglichen. Studio MUST das Ergebnis auf dem aktuellen Ziel separat darstellen und Basis, Quelle, Ziel, Auswahl, Ergebnis und Abhängigkeiten vor Freigabe und Übernahme erneut abgleichen.

#### Scenario: Nur einen Teil übernehmen
- **WHEN** eine Person einen Hinweis annimmt und eine Bildänderung ablehnt
- **THEN** zeigt das Ergebnis den Hinweis mit bisherigem Bild und allen unabhängigen Zieländerungen
- **AND** offene Fragen und unvollständige Abhängigkeiten verhindern die Freigabe

#### Scenario: Spätere Änderung
- **WHEN** sich Quelle, Ziel oder Auswahl nach der Freigabe ändert
- **THEN** stoppt die Übernahme bis zum neuen Vergleich und zur Bestätigung des konkreten Gesamtergebnisses

### Requirement: Zugeordnete Bilder vergleichen

Studio MUST ohne Editor je Seite und Abschnitt alle zugeordneten Bilder mit Vorschau, Name, Verwendungsort und Alternativtext oder dekorativer Kennzeichnung auflisten. Neue, ersetzte, entfernte und fehlende Bilder müssen unterscheidbar sein.

#### Scenario: Gleicher Name mit neuem Inhalt
- **WHEN** ein externes Werkzeug eine Bilddatei unter demselben Pfad ersetzt
- **THEN** zeigt Studio beide Fassungen und die betroffenen Seiten anhand des geänderten Inhalts

### Requirement: Redaktionsstatus im Arve-Rahmen

Studio und die berechtigte Arve-Navigation MUST den Status je Fassung synchron als Seitenlabel, festen 4-px-Rahmen der aktiven Ansicht und zugänglich benannten Navigationspunkt zeigen. Entwurf und fehlende Zuordnung sind grau, „Zu klären“ ocker und „Im Review“ blau. „Geprüft“ behält das grüne Label ohne Rahmen und Punkt. Der Rahmen darf keine Eingaben abfangen.

#### Scenario: Seitenwechsel und Prüfung
- **WHEN** eine Person von einem Entwurf zu einer Seite im Review wechselt und diese freigibt
- **THEN** wechselt der Rahmen von Grau zu Blau und entfällt mit dem Punkt der geprüften Seite
- **AND** der Entwurf behält seinen Punkt und jedes Statuslabel bleibt ohne Farberkennung verständlich

#### Scenario: Private Vorschau
- **WHEN** die Seite ein eingebettetes Storybook zeigt oder die Navigation geschlossen ist
- **THEN** bleibt der Status der aktiven Fassung am Arve-Rahmen sichtbar
- **AND** öffentliche Navigation, Suchindex und natives Storybook erhalten keine privaten Entwurfsdaten
