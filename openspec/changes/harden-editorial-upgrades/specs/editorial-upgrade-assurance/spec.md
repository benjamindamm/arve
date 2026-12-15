## ADDED Requirements

### Requirement: P0.3 – Auslieferung an den geprüften Stand binden
Arve MUST für einen Payload-Wechsel denselben vollständigen Kompatibilitätsnachweis in Pull Request, Release und Containerfreigabe verlangen. Der Nachweis bindet Referenz, Kandidat, Datenstand, Prüfkonfiguration und ausgeliefertes Artefakt eindeutig.

#### Scenario: Nur der Neubau ist erfolgreich
- **WHEN** der Kandidat eine leere Datenbank unterstützt, aber der Lauf auf einer migrierten Kopie scheitert oder fehlt
- **THEN** blockieren auch manuell ausgelöste Veröffentlichungswege die Auslieferung

#### Scenario: Getrennte Teilergebnisse
- **WHEN** eine Kombination aus einem anderen Lauf stammt oder Commit, Build, Artefakt oder Sicherung abweichen
- **THEN** ist ein neuer gemeinsamer Lauf mit allen vier Kombinationen und erfolgreicher Rücksicherung erforderlich

#### Scenario: Eine neue Payload-Version ist geprüft
- **WHEN** zwei verschiedene Payload-Versionen auf neuen und migrierten Beständen dieselben fachlichen Tests bestehen
- **AND** die alte App mit zurückgesicherten Daten und Dateien erfolgreich geprüft wurde
- **THEN** darf genau der nachgewiesene Kandidat zur Freigabe vorgelegt werden

### Requirement: P1.1 – Anwendungsfälle von CMS-Details trennen
Arve MUST Sitzungen, Dokumente, Versionen, Transaktionen und Ereignisse über Arve-eigene Schnittstellen verwenden. Fachkern und Anwendungsdienste dürfen weder direkt noch transitiv von Payload, generierten Payload-Typen, SQL-Adaptern oder CMS-Komponenten abhängen.

#### Scenario: Payload ändert den Zugriff auf Transaktionen
- **WHEN** der Adapter die aktive Datenbankverbindung nicht mehr eindeutig nachweist
- **THEN** bricht der Schreibvorgang vor einer Teiländerung ab
- **AND** nach Anpassung des Adapters bestehen dieselben fachlichen Tests mit Speicherersatz und realer Integration ohne Änderung der Anwendungsfälle

### Requirement: P1.3 – Sichtbare Bedienbarkeit als Vertrag prüfen
Arve MUST kritische CMS- und Portalansichten in zwei Systemen gegen geprüfte visuelle Referenzen und funktionale Erwartungen testen.

#### Scenario: Payload verschiebt oder entfernt ein Bedienelement
- **WHEN** ein erforderliches Element fehlt, abgeschnitten wird, nicht bedienbar ist oder beim Verkleinern seitlichen Seitenüberlauf erzeugt
- **THEN** scheitert die Prüfung auch bei erfolgreichem Build und erfolgreichem API-Test
- **AND** eine neue Bildreferenz erfordert dokumentierte menschliche Bestätigung

### Requirement: P1.4 – Vollständigkeit der Migration nachweisen
Arve MUST vor und nach Migration und Wiederherstellung einen fachlichen Vergleich aller relevanten Dokumente, Beziehungen, Dateien, Versionen, Freigaben, Ereignisse und Präferenzen durchführen.

#### Scenario: Eine neue Blockfamilie fehlt im Sicherungsvergleich
- **WHEN** ein persistierter Inhaltstyp unbekannt ist oder ein fachlicher Wert ohne erklärte Migration abweicht
- **THEN** weist der Bericht die betroffene Datenart und den Unterschied aus und blockiert die Freigabe

### Requirement: P2.3 – Abhängigkeiten ausserhalb von Payload überwachen
Arve MUST bei relevanten direkten und transitiven Änderungen von Next.js, React, PostgreSQL-Treibern, ORM, Node oder Datenbankversion und in regelmässigen Abständen einen vollständigen Vergleich ausführen.

#### Scenario: Nur eine indirekte Abhängigkeit wechselt
- **WHEN** die aufgelöste Version eines überwachten Treibers bei unverändertem Payload-Paket wechselt
- **THEN** läuft der Vergleich gegen die freigegebene Referenz und meldet Fehler an die Verantwortlichen
