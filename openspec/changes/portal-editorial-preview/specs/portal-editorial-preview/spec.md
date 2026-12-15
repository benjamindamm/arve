## ADDED Requirements

### Requirement: Berechtigte Redaktionskonten können eine gespeicherte Seitenfassung im Portal lesen

The portal SHALL offer administrators, system publishers and authors of their own or assigned drafts a preview of the most recently saved draft and a direct link to the editor for the same page ID. The canonical page URL SHALL render the published version.

#### Scenario: Veröffentlichung und Entwurf liegen vor

- **GIVEN** zu einer öffentlichen Seite liegt ein gespeicherter Entwurf vor
- **WHEN** ein Administrator im Redaktionsbereich auf «Entwurf» wechselt
- **THEN** Arve rendert den Entwurf und kennzeichnet ihn als «Entwurfsvorschau»
- **AND** «Veröffentlicht» führt zur öffentlichen Fassung und «Bearbeiten» öffnet den zugehörigen Editor

#### Scenario: Die Seite wurde noch nicht veröffentlicht

- **GIVEN** ein Administrator hat eine Seite als Entwurf gespeichert
- **WHEN** der Administrator die gespeicherte Vorschau aus dem CMS öffnet
- **THEN** die Seite ist im Handbuchlayout sichtbar und bietet «Bearbeiten» an

#### Scenario: Ein Besucher hat keine Berechtigung für den Entwurf

- **WHEN** der Besucher eine Vorschau oder einen Link zu einem Vorschauartefakt anfordert
- **THEN** Arve liefert keine Entwurfsinhalte aus
- **AND** die öffentliche Seite bietet keine privaten Redaktionsaktionen an

#### Scenario: Eine Autorin erhält einen Auftrag

- **GIVEN** ein Herausgeber hat ihr einen Entwurf ihres Systems zugewiesen
- **WHEN** sie aus dem CMS den Vergleich und die Vorschau öffnet
- **THEN** beide zeigen dieselbe gespeicherte Fassung
- **AND** Entwürfe ohne eigene Bearbeitung oder Zuweisung bleiben für sie verborgen

#### Scenario: Ein Administrator sucht eine neue Seite im Handbuch

- **GIVEN** unter einem Kapitel liegt eine Seite, die nur als Entwurf gespeichert ist
- **WHEN** ein Administrator die Handbuchnavigation öffnet
- **THEN** die Seite ist unter dem Kapitel als «Entwurf» gekennzeichnet und verlinkt auf die geschützte Vorschau
- **AND** eine für die Seite gespeicherte Darstellungskarte erscheint ebenfalls als «Entwurf» in der Übersicht
- **AND** öffentliche Navigation, MCP und statischer Export enthalten den Entwurfslink nicht

### Requirement: Redaktion und Quellen sind eigene Bereiche

The handbook page SHALL display the editorial status and available editorial actions independently of the source links.

#### Scenario: Schmale Handbuchseite mit Quellen

- **WHEN** die Seite in einer schmalen Ansicht geöffnet wird
- **THEN** bleiben die Redaktionsaktionen erreichbar und die Quellen lassen sich separat aufklappen
