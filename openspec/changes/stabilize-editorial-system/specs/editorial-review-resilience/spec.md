## ADDED Requirements

### Requirement: P1 – Prüfstand unabhängig von der Listenansicht lesen
Arve MUST für Detailansicht, Standabfrage und Entscheidung dieselbe fachliche Berechnung verwenden. Die Entscheidung übernimmt den authentifizierten Transaktionskontext und lädt weder die vollständige Vergleichsliste noch persönliche Präferenzen.

#### Scenario: Ein verknüpftes Ziel ändert sich
- **WHEN** bei unverändertem Seitentext ein für die Darstellung relevantes Ziel oder Paket wechselt
- **THEN** erkennen Standabfrage und Entscheidung die veraltete Prüfung übereinstimmend

#### Scenario: Persönliche Notizen werden gespeichert
- **WHEN** zwei Personen getrennte Notizen zu derselben Seite speichern
- **THEN** sieht jede Person ihre eigenen Notizen und das Veröffentlichungsprotokoll bleibt unverändert

### Requirement: P1 – Stabile Sprungziele
Arve MUST fachliche Änderungen unabhängig vom DOM ermitteln und Sprünge über stabile Kennungen oder explizite Datenattribute zuordnen.

#### Scenario: Ein Block wird verschoben oder anders gerendert
- **WHEN** sich Reihenfolge oder CSS-Klassen bei gleichbleibender Blockkennung ändern
- **THEN** führt der Sprung zum richtigen Block oder meldet ein fehlendes Ziel und lässt die Änderung lesbar

### Requirement: P2 – Messbare Optimierung ohne Informationsverlust
Arve MUST vor einer Optimierung der Liste Messwerte erheben und die Ergebnisgleichheit auf demselben Bestand prüfen.

#### Scenario: Gefilterte Liste wird seitenweise geladen
- **WHEN** die Messung einen Vorteil belegt und das Laden umgestellt wird
- **THEN** stimmen Reihenfolge, Trefferzahl, Änderungen und Prüfstände mit der vollständigen Berechnung überein und keine Seite fehlt oder erscheint doppelt

### Requirement: P2 – Veraltete Prüfungen zuverlässig erkennen
Arve MUST die Build-ID berücksichtigen, bis eine alternative Kennung alle darstellungsrelevanten Änderungen zuverlässig erkennt.

#### Scenario: Nur das Rendering ändert sich
- **WHEN** ein Renderer, ein Stil oder ein Beispielpaket die Darstellung einer unveränderten Seite verändert
- **THEN** verlangt Arve eine erneute persönliche Prüfung und verändert dadurch keine verbindliche Freigabe

#### Scenario: Wirkung eines Builds ist unbekannt
- **WHEN** die Gleichwertigkeit der Darstellung nicht belegt ist
- **THEN** bleibt die konservative Kennzeichnung als veraltet erhalten
