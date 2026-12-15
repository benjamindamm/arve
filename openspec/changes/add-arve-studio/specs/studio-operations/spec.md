## ADDED Requirements

### Requirement: Betrieb ohne eigene Datenbank

Studio MUST ohne eigene Datenbank installierbar und nach Dienstneustart aus zugelassenen Dateien, gewähltem Speicher und explizit verbundenen Diensten wiederaufnehmbar sein. Fachquellen, private Daten und regenerierbare Artefakte müssen getrennt bleiben.

#### Scenario: Leerer Cache
- **WHEN** alle regenerierbaren Ausgaben und Indizes entfernt und der Dienst neu gestartet werden
- **THEN** lassen sich Inhalt, Entwurfszuordnung, offene Aufgaben und gültige Entscheidungen aus ihren führenden Quellen wiederherstellen
- **AND** verlorene oder unvollständige Nachweise erzeugen keine implizite Freigabe

#### Scenario: Backups und Ablauf
- **WHEN** eine Sicherung in einer isolierten Umgebung wiederhergestellt wird
- **THEN** stimmen Dateien, Medien, Zuordnungen und zulässige Zusatzdaten überein und abgelaufene persönliche Sicherungen werden nach den Regeln des Betreibers entfernt

### Requirement: Rechte serverseitig prüfen

Studio MUST jede Lese- und Schreibaktion einschliesslich Suche, Vorschau und Übernahme nach Identität, Projekt, System, Entwurf und Rolle prüfen. Technische Konten dürfen keine vorgeschriebene menschliche Entscheidung ersetzen.

#### Scenario: Zugang entzogen
- **WHEN** eine Sitzung abläuft oder eine Person den Zugriff auf einen Entwurf verliert
- **THEN** verweigert der Dienst auch bereits geöffneten Tabs und direkten Links den weiteren Zugriff auf geschützte Quellen, Vorschau und Medien

#### Scenario: Verantwortlichkeiten
- **WHEN** ein Leser schreiben, ein Autor ohne Freigaberecht entscheiden oder ein Administrator ohne fachliche Rolle die Freigabe umgehen möchte
- **THEN** bleibt die Aktion gesperrt
- **AND** Prüfer können zugewiesene Änderungen kommentieren und zurückgeben, Herausgeber im erlaubten Bereich entscheiden und Agenten nur autorisierte Beiträge liefern

### Requirement: Eingeschränkter Dienst und isolierter Build

Der Dienst MUST ausschliesslich definierte Aktionen innerhalb konfigurierter Wurzeln durchführen. Programme erhalten getrennte, geprüfte Argumente und minimale Berechtigungen. Zugänge bleiben serverseitig und kurzlebig. Fremder Code, Hooks und Vorschauen dürfen keine Schreibrechte oder Identitätsnachweise des Dienstes erhalten.

#### Scenario: Unzulässiges Schreibziel
- **WHEN** eine Datei über eine Verknüpfung oder durch Umbenennung die freigegebene Wurzel verlassen würde
- **THEN** endet die Aktion vor jedem Schreibzugriff und fremde Dateien bleiben erhalten

#### Scenario: Externe Eingabe
- **WHEN** externes Markdown, Medien oder ein Build aus einem fremden Branch eintreffen
- **THEN** gelten dieselben Inhaltsprüfungen für externe und in Studio erstellte Beiträge und nur zugelassene Beispiele laufen in isolierter Umgebung mit Zeit- und Ressourcengrenzen

### Requirement: Entwürfe und private Daten abschirmen

Studio MUST Entwürfe, private Notizen, Gespräche und deren Medien vollständig von öffentlichen Portaldateien, Storybook-Indizes, Caches, statischen Exporten, optionalem MCP und nicht berechtigten Personen trennen.

#### Scenario: Direkter Abruf
- **WHEN** eine Testmarke, ein Bild und eine persönliche Notiz nur im Entwurf existieren
- **THEN** sind sie in keiner öffentlichen Ausgabe oder deren Artefakten vorhanden und ein unberechtigter direkter Abruf scheitert
- **AND** selbst andere Beteiligte am Entwurf haben keinen Zugriff auf die persönliche Notiz

### Requirement: Wiederanlauf und Adapterwechsel

Studio MUST Schreibvorgänge koordinieren, Wiederholungen anhand einer vorgangsbezogenen Kennung erkennen und bei Fehlern einen nachvollziehbaren Status ohne vertrauliche Protokollinhalte liefern. Ein Adapterwechsel erfordert eine ausdrückliche Entscheidung und eine geprüfte Übergabe.

#### Scenario: Wechsel von Dateien zu Git und zurück
- **WHEN** ein Administrator mit offenen Entwürfen den Adapter wechselt
- **THEN** prüft Studio Identitäten, Quellen, Basen, Rechte und offene Entscheidungen und aktiviert höchstens einen Schreiber
- **AND** bei nicht zuordenbaren Ständen bleibt der bisherige Bestand wiederherstellbar und ein Verlust der Verlaufsfunktion wird vorab erklärt

#### Scenario: Unbekannter Ausgang
- **WHEN** der Dienst während einer Übertragung ausfällt
- **THEN** klärt er beim Neustart den letzten bestätigten Stand vor einer Wiederholung
- **AND** die Supportmeldung nennt die Vorgangskennung und den nächsten Schritt ohne Geheimnisse, private Texte oder unnötige Inhaltskopien
