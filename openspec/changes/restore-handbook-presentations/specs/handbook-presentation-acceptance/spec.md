## ADDED Requirements

### Requirement: Nachweispflicht vor Ablösung
Jede Ablösung MUSS (MUST) pro Funktion die vorherige Aufgabe, den Kandidaten, das Ergebnis und den überprüfbaren Beleg verbinden. Ein offener Pflichtpunkt verhindert die Kennzeichnung der betroffenen Welle als vollständig.

#### Scenario: Text und Struktur sind gleich
- **WHEN** Strukturtests, Linkprüfung und HTML-Abruf erfolgreich sind, aber der frühere Filter fehlt
- **THEN** die betroffene Aufgabe bleibt offen und der letzte funktionierende Weg darf nicht aufgrund dieser Prüfungen entfernt werden

#### Scenario: Widersprüchliche Abschlussmeldung
- **WHEN** eine Aufgabenliste die Übernahme als erledigt führt und der Bericht noch einen fehlenden Ablauf nennt
- **THEN** die Abnahme bleibt offen, bis Entscheidung und überprüfbarer Funktionsnachweis übereinstimmen

#### Scenario: Gestaltung ist fachlich besser
- **WHEN** die neue Darstellung von der früheren Optik abweicht
- **THEN** ein direkter Aufgabenvergleich mit sichtbarem Ergebnis und dokumentierter Entscheidung kann Gleichwertigkeit belegen
- **AND** ein Screenshot allein genügt bei einer bedienbaren Aufgabe nicht

### Requirement: Mehrsystem- und Kanalprüfung
Die Abnahme MUSS (MUST) für gemeinsame Änderungen zwei Systeme mit unterschiedlichen Daten sowie die Einrichtung eines dritten über Daten prüfen. Die erlaubten Fassungen müssen in allen Kanälen konsistent bleiben.

#### Scenario: Öffentlich und geschützt
- **GIVEN** eine veröffentlichte Seite und ein neuer Entwurf mit eigener Probe
- **WHEN** Admin und anonyme Person dieselbe Seite aufrufen
- **THEN** nur die autorisierte Vorschau zeigt die neue Probe und private Metadaten
- **AND** öffentliche Navigation, Suche, MCP, Statik und Exporte behalten den freigegebenen Stand

#### Scenario: Nicht visueller Zugriff
- **WHEN** die Seite über MCP oder die Suche erschlossen wird
- **THEN** die veröffentlichte Aufgabe, der fachlich relevante Text und zulässige Verweise bleiben semantisch verfügbar
- **AND** eine visuelle Probe liefert keine ausschliesslich im Frame versteckte Pflichtinformation

### Requirement: Wiederholbare und reversible Übernahme
Bestandsübernahmen MÜSSEN (MUST) nachvollziehbar, konfliktbewusst und ohne stillen Verlust von Fassungen erfolgen. Die Spezifikation erteilt keine Veröffentlichungsfreigabe.

#### Scenario: Bearbeitungen zwischen Vergleich und Übernahme
- **WHEN** eine Fassung, eine Bindung oder ein abhängiges Artefakt seit der Prüfung geändert wurde
- **THEN** die betroffene Übernahme stoppt ohne Teiländerung und legt die Differenz zur Entscheidung vor

#### Scenario: Wiederholung nach erfolgreichem Import
- **WHEN** derselbe geprüfte Export zweimal in eine isolierte Zielinstallation eingespielt wird
- **THEN** der zweite Lauf erzeugt weder Duplikate noch unnötige Fassungen und die Darstellungen bleiben gleichwertig

#### Scenario: Rückkehr nach Auslieferungsfehler
- **WHEN** eine freigegebene Welle die dokumentierte Aufgabe nicht mehr erfüllt
- **THEN** die vorige überprüfte Zuordnung von Inhalten, Renderer und Paketen lässt sich gezielt wiederherstellen
- **AND** unabhängige Seiten, spätere Entwürfe und andere Systeme bleiben erhalten
