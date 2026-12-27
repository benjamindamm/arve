## Purpose

Ein Team kann Arve in einem bestehenden Projekt einrichten, die vorgesehenen Änderungen verstehen und denselben Vorgang ohne Datenverlust wiederholen.

## ADDED Requirements

### Requirement: Projekt vor der Einrichtung bestimmen

`arve init` MUST den Projektkontext, die zuständige Paketverwaltung, vorhandene Arve-Dateien und naheliegende Storybook-Konfigurationen zunächst nur lesend prüfen. Bei unklaren Zielen ist eine Auswahl nötig. Die Erkennung darf keine Projektkonfiguration, Hooks oder Skripte ausführen.

#### Scenario: Monorepo mit zwei Bibliotheken
- **WHEN** zwei Storybook-Konfigurationen und mehrere Projektmanifeste vorhanden sind
- **THEN** zeigt der Assistent die Pfade und den vorgesehenen Installationsort zur Auswahl
- **AND** er fragt die tatsächliche URL oder den Ausgabeordner ab und ändert keine Nx-Targets

#### Scenario: Kein lokal erkennbares Storybook
- **WHEN** ein gültiges npm-Projekt keine Storybook-Konfiguration enthält
- **THEN** kann das Team eine URL, ein gebautes Verzeichnis oder ein reines Markdown-Handbuch wählen
- **AND** Arve installiert keine Komponentenbibliothek und führt keinen Framework-Generator aus

#### Scenario: Unpassender Paketmanager
- **WHEN** ein fremdes Lockfile oder widersprüchliche Hinweise keine eindeutige npm-Installation zulassen
- **THEN** bleibt der Bestand unverändert und der Assistent erklärt die manuelle lokale Paketinstallation mit anschliessendem `--no-install`

#### Scenario: pnpm oder Yarn Plug’n’Play mit eigenen Installationsregeln
- **WHEN** der Assistent aus einem Unterordner eines pnpm- oder Yarn-Workspace aufgerufen wird
- **THEN** berücksichtigt er Projektgrenzen, zuständiges Manifest und vorhandene Paketmanager-Hinweise auch ohne flaches `node_modules`
- **AND** er legt kein npm-Lockfile an und verändert weder Auflösungsart noch Altersgrenzen, Ausnahmen oder Skriptfreigaben

#### Scenario: Storybook ist selbst ein gemeinsamer Host
- **WHEN** ein vorhandenes Storybook weitere Bibliotheken über Composition einbindet
- **THEN** erklärt der Assistent den Suchumfang des ausgewählten Index und bietet die ausdrückliche Zuordnung weiterer Bibliotheken an
- **AND** er übernimmt keine unbekannten Ziele automatisch

### Requirement: Geführte und verständliche Auswahl

Der Assistent MUST Zweck und Folgen der Auswahl für Systemtitel, Kennung, Bibliothek, Handbuchordner, Autoren-Skills und Redaktion erklären. Die Auswahl bleibt per Tastatur bedienbar, korrigierbar und ohne Farben verständlich. Ein Vorschlag darf erst nach Bestätigung übernommen werden.

#### Scenario: Einstieg mit vorhandener Bibliothek
- **WHEN** das Team nur die bestehende Bibliothek lesen möchte
- **THEN** kann es Inhalte, Skills und Studio auslassen
- **AND** die Zusammenfassung benennt den direkten Zugang zur Bibliothek und den Start des Portals

#### Scenario: Team wählt Studio
- **WHEN** das Team lokale Quellen und Redaktion auswählt
- **THEN** zeigt der Assistent die Möglichkeiten von Ordner, verwaltetem Dateiziel und Git auf und nennt fehlende private Voraussetzungen
- **AND** die Auswahl löst keine Anmeldung, Zielumwandlung, Repository-Initialisierung oder Git-Übertragung aus

#### Scenario: Eingabe korrigieren
- **WHEN** eine Person in der Vorschau eine ungültige oder unerwünschte Kennung ändert
- **THEN** bleiben andere gültige Antworten erhalten und der daraus abgeleitete Plan wird erneut berechnet

### Requirement: Neutrale Struktur und optionale Agentenanleitungen

Die Einrichtung MUST neue Handbücher nach dem vorhandenen Strukturvertrag anlegen und vorhandene Quellen ohne stillschweigende Migration einbinden. Autoren-Skills dürfen nur nach Auswahl als geprüfte Anleitungen mit nachvollziehbarer Version ins Projekt gelangen.

#### Scenario: Neues System
- **WHEN** das Team einen neuen Inhaltsordner und die Autoren-Skills auswählt
- **THEN** entstehen ein Systemstart, die fünf Kapitelrollen, eine Navigation und die ausgewählten Anleitungen unter `.agents/skills/`
- **AND** fremde Fachregeln, Beispielseiten, fingierte Freigaben und private Nachweise fehlen

#### Scenario: Vorhandene Quellen und angepasster Skill
- **WHEN** ein gültiger Handbuchordner und ein abweichender lokaler Skill mit derselben Kennung existieren
- **THEN** bleiben das Handbuch und der angepasste Skill bytegenau erhalten
- **AND** die Person kann die kollidierende Anleitung auslassen oder abbrechen, ohne bestehende Bindungen umzuleiten

### Requirement: Plan vor jedem Eingriff

Interaktive und automatisierte Einrichtung MUST denselben Änderungsplan verwenden. Er benennt Projekt, Paket und Version, Paketmanager, betroffene Manifeste und Lockfiles sowie neue, bestehende und blockierte Dateien. `--dry-run`, Zurück und Abbruch vor Bestätigung dürfen weder Abhängigkeiten installieren noch Projektdateien ändern.

#### Scenario: Plan ohne Anwendung
- **WHEN** ein Entwickler `init --dry-run` ausführt oder vor der Übernahme abbricht
- **THEN** bleiben Dateibaum, Abhängigkeiten und Git-Status des Projekts unverändert

#### Scenario: Erstinstallation im Workspace
- **WHEN** der bestätigte Plan ein npm-Workspace-Paket als Ziel ausweist
- **THEN** erhält nur das ausgewählte Manifest die genaue CLI-Version als Entwicklungsabhängigkeit und npm aktualisiert das zugehörige Lockfile
- **AND** bestehende Skripte, Abhängigkeitsvorgaben und Konfigurationen anderer Projekte bleiben erhalten

### Requirement: Wiederholbarer Lauf ohne Eingabedialog

`init` MUST bei `--non-interactive` oder fehlendem Terminal ohne Rückfragen auskommen. Für Schreibvorgänge sind vollständige Eingaben und `--yes` erforderlich. Eine Wiederholung mit demselben Sollzustand darf keine Änderungen, Versionswechsel oder erneuten Paketinstallationen auslösen.

#### Scenario: Zwei identische CI-Aufrufe
- **WHEN** derselbe vollständige Aufruf zweimal erfolgreich ausgeführt wird
- **THEN** meldet die zweite Ausführung einen leeren Plan und lässt auch den Inhalt des Lockfiles unverändert

#### Scenario: Unvollständige oder widersprüchliche Eingaben
- **WHEN** die Quelle mehrdeutig ist, ein Pflichtwert fehlt oder `--yes` mit `--dry-run` kombiniert wird
- **THEN** endet der Lauf vor der Anwendung mit einer präzisen Meldung und Fehlerstatus

#### Scenario: Lokale Installation wiederverwenden
- **WHEN** eine passende CLI bereits lokal installiert ist und `--no-install` gewählt wird
- **THEN** kann die Einrichtung ohne weiteren Aufruf eines Paketmanagers erfolgen
- **AND** fehlt die passende Version, nennt die CLI den Konflikt, bevor sie Projektdateien anlegt

### Requirement: Fremde Änderungen und Wiederanlauf schützen

Die Einrichtung MUST abweichende bestehende Dateien, Änderungen seit der Vorschau und abgebrochene Läufe erkennen. Sie darf nur eigene, seither unveränderte Schreibvorgänge zurücknehmen. Weder `--yes` noch ein erneuter Start erlauben das Überschreiben fremder Arbeit.

#### Scenario: Gleichzeitige Änderung
- **WHEN** eine andere Person nach der Vorschau eine betroffene Datei ändert
- **THEN** stoppt die Anwendung mit den betroffenen Pfaden und verlangt einen neuen Plan

#### Scenario: Installation schlägt fehl
- **WHEN** npm oder ein Schreibvorgang während der Einrichtung fehlschlägt
- **THEN** stellt die CLI sicher zuordenbare eigene Dateiänderungen zurück und meldet unvollständige Schritte, verbleibende Änderungen und den Weg zur Wiederherstellung
- **AND** sie löscht weder fremde Abhängigkeiten noch unbeteiligte Dateien

#### Scenario: Erneuter Start nach einer Unterbrechung
- **WHEN** der Prozess vor dem letzten Einrichtungsschritt beendet wurde
- **THEN** erkennt `init` den Zwischenstand und ermöglicht eine sichere Wiederholung oder erklärt die noch notwendige Klärung
