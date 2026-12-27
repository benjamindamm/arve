## Purpose

Die lokale CLI bietet dieselben Einstiegspunkte für Entwickler und CI, hält Vorschau, Redaktion und statische Leseansicht getrennt und bleibt unabhängig vom Arve-Repository nutzbar.

## ADDED Requirements

### Requirement: Verlässliche Bedienung und Diagnose

Die CLI MUST `init`, `dev`, `studio` und `build` sowie globale und befehlsspezifische Hilfe und Versionsausgabe anbieten. Nutzdaten und Fehler sind getrennt auszugeben. Meldungen enthalten handlungsfähige Hinweise ohne persönliche Daten, Schlüssel oder Quellinhalte.

#### Scenario: Orientierung vor der Einrichtung
- **WHEN** jemand `arve --help`, `arve init --help` oder `arve --version` ausserhalb eines Projekts aufruft
- **THEN** erscheinen Syntax und Beispiele beziehungsweise die tatsächlich laufende Version ohne Änderungen oder Netzwerkzugriff durch Arve

#### Scenario: Auswertung in einer Pipeline
- **WHEN** ein Prozess abgeschlossen, falsch aufgerufen, zur Laufzeit fehlgeschlagen oder bewusst abgebrochen wurde
- **THEN** stehen die Ergebnisse auf der Standardausgabe und Diagnosen auf der Fehlerausgabe
- **AND** die Exitcodes lauten entsprechend 0, 2, 1 oder 130

### Requirement: Lokale Leseansicht ohne Redaktion

`arve dev` MUST das konfigurierte Portal mit erreichbarer lokaler Adresse und seinen verfügbaren Referenzen starten. Änderungen an lokalen Handbuchquellen sollen die Vorschau und Suche aktualisieren. Eine temporär nicht verfügbare Referenz darf andere Systeme nicht blockieren.

#### Scenario: Website ohne Studio oder Git
- **WHEN** ein Team ausschliesslich ein lokales Handbuch konfiguriert hat
- **THEN** sind Portal, Handbuch und Suche lokal nutzbar und es erscheint kein funktionsloser Redaktionszugang

#### Scenario: Externe Änderung am Handbuch
- **WHEN** ein Agent eine Passage im gültigen Markdown ändert
- **THEN** zeigt die Vorschau den aktualisierten Text und die Suche findet ihn ohne Neuinstallation oder manuelle Codegenerierung

#### Scenario: Ausfall einer Bibliothek
- **WHEN** ein konfigurierter Server ausfällt oder sein Index unlesbar ist
- **THEN** nennt die Vorschau die betroffene Quelle und einen Weg zur Behebung
- **AND** andere Systeme bleiben bedienbar und keine fremde Bibliothek ersetzt das fehlende Ziel

### Requirement: Studio nur mit eigener privater Dienstkonfiguration

`arve studio` MUST den bestehenden Studio-Dienst mit ausdrücklich zugeordneter Konfiguration und serverseitiger Rechteprüfung starten. Bei fehlenden privaten Angaben oder unzulässiger Zuordnung ist der Start zu verweigern. Die Installation darf keine Demo-Anmeldung für Kundenquellen öffnen.

#### Scenario: Erster Aufruf ohne Zugänge
- **WHEN** Studio ausgewählt wurde und Dienstkonfiguration oder persönliche Zugänge fehlen
- **THEN** nennt die CLI die Einrichtungsschritte über die installierten Werkzeuge und öffnet keinen ungeschützten Dienst

#### Scenario: Vergleich ohne Editor
- **WHEN** eine berechtigte Person den Dienst mit Dateiadapter, externem Beitrag und deaktiviertem Editor verwendet
- **THEN** kann sie den Beitrag visuell vergleichen und entsprechend den Fähigkeiten des Ziels prüfen
- **AND** ein nicht verwalteter Fremdordner erhält keine Übernahmefunktion

#### Scenario: Wahl eines Git-Ziels
- **WHEN** ein Projekt Git für ein ausdrücklich konfiguriertes System aktiviert
- **THEN** gelten die bisherigen Rechte, Konflikt- und Freigaberegeln für diese Zuordnung
- **AND** der Start allein schreibt keinen Commit und überträgt keine Änderung

#### Scenario: Privilegierte Verwaltung aus der Installation
- **WHEN** ein Betreiber ein persönliches Konto, ein verwaltetes Ziel oder einen geprüften Export einrichtet
- **THEN** erreicht er die dafür nötigen Verwaltungsfunktionen über `arve studio admin` ohne Zugriff auf interne Skriptpfade
- **AND** nur `key` zeigt den neu erzeugten persönlichen Zugang einmalig im persönlichen Terminal und verweigert die Ausgabe in der CI oder über eine Umleitung

#### Scenario: Portal verbindet sich mit Studio
- **WHEN** Portal und Redaktion für dasselbe Projekt konfiguriert sind
- **THEN** bleibt der Dienstzugriff auf die berechtigten Ursprünge und Konten begrenzt
- **AND** die Oberfläche erlaubt keine eingebettete Bibliothek unter dem Hostnamen von Studio, auch bei abweichendem Port

### Requirement: Bewusster statischer Build

`arve build` MUST die im Release ausdrücklich zugelassenen Referenzen und Inhaltsstände verifizieren und daraus eine statische Leseansicht erstellen. Die Ausführung darf weder veröffentlichen noch einen Studio-Dienst, eine laufende Vorschau oder Zugangsdaten für die Redaktion benötigen.

#### Scenario: Bereitstellung unter einem Unterpfad
- **WHEN** die geprüfte Ausgabe unter dem konfigurierten Pfad auf einem statischen Webserver liegt
- **THEN** funktionieren Direktlinks, Assets, Suche, Composition und Beispielinteraktion auch nach Neuladen
- **AND** die Ausgabe enthält keine Editierfunktion, keine privaten Statusabrufe und keine Studio-Zugangsdaten

#### Scenario: Zugelassener Bestand ohne Studio
- **WHEN** der Betreiber die unveränderliche Fassung eines bestehenden Handbuchs ohne Redaktionskopf ausdrücklich als geprüfte Quelle übergibt
- **THEN** ist ein statischer Build ohne Studio möglich
- **AND** ein unbezeichneter Arbeitsordner wird nicht automatisch als freigegebener Bestand behandelt

#### Scenario: Fehlende oder veränderte Freigabe
- **WHEN** eine Quelle ein Entwurf ist, ein Freigabeverweis keinen geprüften Export hat, eine Prüfsumme abweicht oder eine URL nur der Vorschau dient
- **THEN** scheitert der Build vor dem Ersetzen der letzten gültigen Ausgabe
- **AND** weder Suchindex noch Medien, Fehlerseiten oder temporäre Dateien machen solche Daten öffentlich

### Requirement: Verlässliche Prozess- und Ausgabeverwaltung

Arve MUST eigene Dienste, temporäre Arbeitsverzeichnisse und Ausgaben getrennt verwalten. Ein fehlgeschlagener Start, ein belegtes Verzeichnis oder ein beendeter Prozess darf keine fremden Ressourcen überschreiben oder beenden.

#### Scenario: Port bereits belegt
- **WHEN** der gewünschte Port einen anderen Dienst bedient
- **THEN** nennt die CLI den Port und eine Korrekturmöglichkeit, lässt den anderen Dienst laufen und räumt eigene Teilstarts auf

#### Scenario: Vorschau beenden
- **WHEN** die lokale Vorschau oder Studio beendet wird
- **THEN** werden eigene Kindprozesse, Ports und Sperren freigegeben und eine separat gestartete Storybook-Instanz läuft weiter

#### Scenario: Unbekannter Zielordner
- **WHEN** das gewünschte Ausgabeziel bereits fremde Dateien enthält
- **THEN** bricht der Build ab, bevor er Dateien aus dem Verzeichnis entfernt oder überschreibt
