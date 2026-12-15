## ADDED Requirements

### Requirement: P0.1 – Freigabe an die geprüfte Ausgabe binden
Arve MUST den normalisierten Inhalt und alle wirksamen Darstellungsabhängigkeiten in einem reproduzierbaren Nachweis erfassen und dessen Gültigkeit bei jeder Entscheidung und Veröffentlichung serverseitig bis zum Abschluss sichern.

#### Scenario: Das Farbmodul wird deaktiviert
- **GIVEN** eine Person hat eine Seite mit sichtbarer Farbpalette geprüft
- **WHEN** die Modulkonfiguration die Palette durch eine Ersatzdarstellung ersetzt und die Seite unverändert bleibt
- **THEN** zeigen Liste und Detail den veralteten Prüfstand an und eine Entscheidung zum alten Stand erhält HTTP 409
- **AND** die alte Freigabe kann keine neue Veröffentlichung autorisieren

#### Scenario: Die Wirkung einer Ressource ist unbekannt
- **WHEN** eine verwendete Medien-, Paket-, Ziel-, Darstellungs- oder Rendererrevision nicht sicher bestimmt werden kann
- **THEN** meldet Arve die offene Abhängigkeit und verweigert die Freigabe der unbestimmten Ausgabe

#### Scenario: Eine frühere Freigabe hat nur einen Inhalts-Hash
- **WHEN** ein bestehender Nachweis die damalige Ausgabe nicht vollständig belegt
- **THEN** bleiben veröffentlichte Inhalte und historische Ereignisse erhalten
- **AND** eine erneute Veröffentlichung verlangt einen aktuellen menschlichen Nachweis

### Requirement: P0.2 – Version und Ereignis inhaltlich zuordnen
Arve MUST für Seiten, Implementierungen und Modulkonfigurationen eine eindeutige Version mit korrektem Dokumentbezug, Status, Revision und übereinstimmendem normalisiertem Inhalt nachweisen. Das gilt auch für ungeprüfte Entwürfe.

#### Scenario: Gleiche Zeit und anderer Inhalt
- **WHEN** eine Versionsantwort denselben Zeitstempel und Status wie das geschriebene Dokument, aber einen anderen fachlichen Inhalt liefert
- **THEN** bricht Arve die Transaktion einschliesslich aller Teilfreigaben und Ereignisse ab

#### Scenario: Das Speicherformat unterscheidet sich fachlich nicht
- **WHEN** eine Beziehung gemäss dem geprüften Normalisierungsvertrag einmal als ID und einmal als aufgelöstes Objekt vorliegt
- **THEN** wird derselbe fachliche Inhalt erkannt und das Ereignis verweist auf die konkrete bestätigte Version

### Requirement: P0.4 – Verbindliche Entscheidungen menschlichen Konten vorbehalten
Arve MUST Kontotyp, Systemrecht, Auftrag und Urheberschaft aus vertrauenswürdigem Kontext ableiten. Agenten und ungeklärte Konten dürfen keine verbindliche Freigabe oder Veröffentlichung vornehmen.

#### Scenario: Ein Agent erhält versehentlich Herausgeberrechte
- **WHEN** das Agentenkonto über CMS, API oder Vergleich eine Freigabe oder Veröffentlichung versucht
- **THEN** lehnt Arve die Aktion ohne Zustandsänderung ab und der ursprüngliche Auftrag bleibt nachvollziehbar

#### Scenario: Vier-Augen-Regel ist aktiviert
- **WHEN** die inhaltlich bearbeitende Person die eigene Fassung freigeben will
- **THEN** verlangt Arve eine andere berechtigte menschliche Person
- **AND** nur eine ausdrücklich zugelassene menschliche Administrationsausnahme mit protokolliertem Grund darf diese Trennung aufheben
