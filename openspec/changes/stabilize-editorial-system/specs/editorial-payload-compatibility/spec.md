## ADDED Requirements

### Requirement: P0 – Fachregeln unabhängig vom CMS ausführen
Arve MUST Rollenprüfung, Statusübergänge, Inhalts-Hash und Vergleich ohne Payload-Importe im Fachkern ausführen können. Die Integrationsschicht übersetzt Typen, Request, Hook-Argumente, Transaktion, Versionen und CMS-Operationen.

#### Scenario: Payload ändert einen internen Zugriff
- **WHEN** ein Kandidat die erwartete Transaktionsverbindung oder den Versionsnachweis nicht mehr bereitstellt
- **THEN** schlägt der betroffene Adaptertest fehl und der Schreibvorgang hinterlässt keine Teiländerung
- **AND** die Fachtests können unverändert ohne gestartetes CMS laufen

#### Scenario: Unzulässige Abhängigkeit
- **WHEN** eine Fachregel direkt oder über eine Weiterleitung auf Payload-Typen oder UI-Komponenten zugreift
- **THEN** blockiert die Importprüfung die Änderung

### Requirement: P0 – Wiederherstellung behält Entwurfssemantik
Arve MUST bei der Wiederherstellung über CMS und HTTP denselben ungeprüften Entwurf erzeugen und die veröffentlichte Fassung erhalten.

#### Scenario: Frühere Veröffentlichung wird wiederhergestellt
- **WHEN** eine berechtigte Person über den Versionsknopf oder den Versionsendpunkt einen früheren Stand wiederherstellt
- **THEN** ist der gespeicherte Stand ein Entwurf ohne übernommene Freigabe
- **AND** das Wiederherstellungsereignis verweist auf die passende neue Version

### Requirement: P0 – CMS-Oberfläche kapseln
Arve MUST CMS-Schnittstellen für die Seitenbearbeitung lokal begrenzen, direkt verwendete Payload-Pakete einschliesslich `@payloadcms/ui` passend deklarieren und die Bedienung im angemeldeten Browser prüfen.

#### Scenario: Payload ändert Klassen oder Komponentenplätze
- **WHEN** sich der Seiteneditor nach einem Update anders aufbaut
- **THEN** prüfen Browsertests Navigation, Formularfelder und Aktionen bei allen Breiten aus A6
- **AND** verdeckte, fehlende oder unbedienbare Aktionen verhindern die Freigabe des Updates

### Requirement: P0 – Versionswechsel nur mit Kompatibilitätsnachweis
Arve MUST die Pflichtprüfungen A1 bis A7 aus dem Abnahmeplan für einen Payload-Wechsel nachweisen. Die bisherige und die vorgeschlagene Version werden getrennt auf neuen und migrierten Datenbanken mit mindestens zwei Systemen geprüft.

#### Scenario: Pull Request ändert die Redaktion
- **WHEN** eine Änderung an der Redaktion eingereicht wird
- **THEN** laufen die Modell-, Aktions-, Rollen-, Seitenbaum-, Review-, HTTP- und Browsertests bereits vor dem Zusammenführen

#### Scenario: Kandidat besteht nur den Neubau
- **WHEN** die Migration, ein Vertragstest, ein öffentlicher Ausgabekanal oder der Rückspielversuch fehlschlägt oder ein Pflichtnachweis fehlt
- **THEN** bleibt die bisherige Version aktiv und der Prüfbericht benennt die offene Abweichung

#### Scenario: Versionswechsel wird vorbereitet
- **WHEN** alle vorgesehenen Kombinationen erfolgreich geprüft sind
- **THEN** sind der Paketstand, die Änderungen an Typen und Import Map, der Migrationsweg und der erprobte Rückweg mit passendem Backup nachvollziehbar dokumentiert
- **AND** der Wechsel bleibt eine eigene Entscheidung
