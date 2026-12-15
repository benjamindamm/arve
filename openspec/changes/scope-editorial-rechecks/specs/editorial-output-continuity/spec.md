## ADDED Requirements

### Requirement: P0 – Freigaben bei nachgewiesener Gleichheit erhalten
Arve MUST technische Herkunft und fachliche Gültigkeit separat erfassen und eine belegte menschliche Freigabe bei unverändertem Inhalt, nachgewiesen gleichwertiger Ausgabe und weiterhin gültiger Entscheidung erhalten.

#### Scenario: Rein technisches Update
- **GIVEN** eine freigegebene Seite mit vollständiger Referenz
- **WHEN** ein Neustart, neuer Build, Payload-Update oder eine Änderung der Administration die Ausgabe unverändert lässt
- **THEN** bleibt die Entscheidung ohne neuen Prüfauftrag wirksam
- **AND** die technische Herkunft einschliesslich Build-ID bleibt nachvollziehbar

#### Scenario: Änderung ohne sichtbare Textdifferenz
- **WHEN** eine neue redaktionelle Inhaltsfassung das gleiche Bild ergibt
- **THEN** kann die frühere Freigabe die neue Fassung nicht autorisieren

### Requirement: P0 – Seitenausgabe reproduzierbar vergleichen
Arve MUST die wirksame Ausgabe gegen eine gesicherte Freigabereferenz pro Variante semantisch, visuell und funktional vergleichen und technische Änderungen nur als Anlass zur Wirkungsprüfung verwenden.

#### Scenario: Eine globale CSS-Änderung betrifft eine Tabelle
- **WHEN** nur eine Seite bei 390 Pixeln einen anderen Umbruch zeigt
- **THEN** erhält nur diese Seite einen Prüfauftrag mit Angabe von Tabelle und Breite

#### Scenario: Geändertes Beispielpaket
- **WHEN** mehrere Seiten dasselbe Paket verwenden und sich nur ein Beispiel wirksam ändert
- **THEN** werden nur die Seiten mit veränderter Ausgabe zur erneuten Prüfung vorgelegt

#### Scenario: Bilder stimmen überein
- **WHEN** sich ein Linkziel oder eine Tastaturfunktion ändert
- **THEN** meldet Arve die funktionale Abweichung trotz identischer Bilder

#### Scenario: Referenz fehlt
- **WHEN** eine verwendete Ressource oder Vergleichsvariante nicht zuverlässig geprüft werden kann
- **THEN** bleibt der Fall mit Ursache ungeklärt und eine automatische Fortschreibung ist ausgeschlossen
- **AND** bestehende Veröffentlichungen bleiben unverändert erreichbar

### Requirement: P0 – Bestand belegbar und rücknehmbar übernehmen
Arve MUST sämtliche bestehenden Fälle vorab schreibfrei bilanzieren und jede Übernahme an eine eindeutige menschliche Entscheidung, passende Version, gleichen Inhalt und belegte historische sowie aktuelle Ausgabe binden.

#### Scenario: Bestandsvorschau
- **GIVEN** der gesicherte Ausgangsbestand vom 13. Dezember 2026
- **WHEN** die Vorschau läuft
- **THEN** werden 118 Fälle mit passendem Ereignis und 45 ohne solches Ereignis einzeln bewertet und drei weitere Seiten ausgeschlossen
- **AND** weder Status noch Inhalts-Hash allein führen zur Übernahme

#### Scenario: Belegte Entscheidung und idempotente Wiederholung
- **WHEN** der ausdrücklich bestätigte Übernahmelauf zweimal denselben vollständig belegten Fall verarbeitet
- **THEN** existiert genau eine aktive Zuordnung zur ursprünglichen Entscheidung ohne neue Freigabe oder Veröffentlichung
- **AND** eine Rücknahme lässt historische und spätere menschliche Entscheidungen unberührt

#### Scenario: Widersprüchliche Historie
- **WHEN** Akteur, Version oder historische Ausgabe auch aus Sicherungen nicht eindeutig belegbar sind
- **THEN** wird keine Freigabe übernommen und die betroffene Fassung bleibt zur Klärung sichtbar

### Requirement: P0 – Entscheidung bis zum Abschluss schützen
Arve MUST denselben Gültigkeitsvertrag in Übersicht, Detail und sämtlichen Schreibwegen anwenden und unter Sperre den aktuellen Stand und die Berechtigung prüfen.

#### Scenario: Entwurf ändert sich nach dem Vergleich
- **WHEN** vor Abschluss eine andere Version oder wirksame Abhängigkeit aktiv wird
- **THEN** wird die veraltete Entscheidung mit HTTP 409 abgewiesen und die Migration überspringt veraltete Zuordnungen

#### Scenario: Agent versucht eine Entscheidung zu erteilen
- **WHEN** ein Agent einen positiven Vergleichsbericht vorlegt
- **THEN** erhält er dadurch weder Freigabe- noch Veröffentlichungsrechte

### Requirement: P1 – Änderungen gezielt erklären und Updates absichern
Arve MUST geschützte Vergleichsberichte an die geprüften Artefakte und den Datenstand binden und neue Änderungen getrennt von technischen und historischen Klärungsfällen anzeigen.

#### Scenario: Mehrere Ursachen auf derselben Seite
- **WHEN** ein Update eine Abweichung bei zwei Breiten auslöst
- **THEN** erscheint eine Aufgabe mit beiden Befunden, Vorher-nachher-Vergleich und Textalternative nur für berechtigte Personen

#### Scenario: Gemischte Prüfläufe
- **WHEN** ein Bericht zu einem anderen Artefakt oder einer anderen Sicherung gehört
- **THEN** darf er weder die technische Update-Prüfung erfüllen noch eine Freigabe fortschreiben

### Requirement: P2 – Übersicht ohne erneutes Rendern bereitstellen
Arve MUST vorberechnete Ergebnisse versionsbezogen abrufen und inkrementelle Vergleiche regelmässig gegen vollständige Läufe validieren.

#### Scenario: Veralteter Index
- **WHEN** der vollständige Kontrolllauf eine Abweichung meldet
- **THEN** wird das fehlerhafte Ergebnis gesperrt und neu berechnet
- **AND** der Listenaufruf löst keine visuellen Vergleichsläufe aus
