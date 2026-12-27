## Purpose

Teams installieren Arve als versioniertes Entwicklungswerkzeug im eigenen Projekt und behalten die Kontrolle über dessen Abhängigkeiten, Quellen und Veröffentlichung.

## ADDED Requirements

### Requirement: Ein installierbares Produktpaket

Arve MUST den lokalen Befehl `arve` mit allen für die gewählten Funktionen erforderlichen Laufzeitressourcen über ein öffentlich installierbares npm-Paket bereitstellen. Die Nutzung darf keinen Arve-Checkout, keine globale Installation und keine zweite manuelle Installation voraussetzen.

#### Scenario: Installation aus einem echten Paket
- **WHEN** das erzeugte npm-Archiv in einem frischen Projekt ausserhalb des Arve-Repositorys installiert wird
- **THEN** funktionieren Hilfe, Einrichtung, Portal, Handbuch und statischer Build mit den jeweils vorgesehenen Eingaben
- **AND** der optionale Studio-Dienst lässt sich mit privater Konfiguration und wahlweise mit oder ohne Editor starten

#### Scenario: Unabhängiger Einstieg
- **WHEN** ein Team ein eigenes Handbuch nur mit dem lokalen Paket bearbeitet
- **THEN** benötigt es dafür weder Git noch Docker, Datenbank, MCP, Browser-Testwerkzeuge oder eine mitgelieferte Beispielbibliothek

### Requirement: Bestehende Anwendung behält ihre Werkzeuge

Das Paket MUST seine eigenen Laufzeitabhängigkeiten auflösen, ohne dem Kunden Angular, React, Nx, ein Nx-Plugin oder einen Wechsel der Storybook-Version als direkte Projektabhängigkeit vorzuschreiben. Der Erststart darf keine zusätzlichen Installationen auslösen.

#### Scenario: Abweichende Storybook-Versionen
- **WHEN** dasselbe Arve-Archiv in einem Projekt mit Storybook 10 und einem weiteren mit Storybook 11 installiert wird
- **THEN** behalten beide Projekte ihre vorhandenen Builder und vereinbarten Bibliotheksversionen
- **AND** der native Build und der Zugriff über Arve gelingen ohne erzwungene Peer-Auflösung

#### Scenario: Schreibgeschützte Installation
- **WHEN** zwei Projekte dieselbe schreibgeschützte Paketinstallation für unterschiedliche Marken und Inhalte verwenden
- **THEN** bleiben Paketdateien unverändert und die erzeugten Dateien und Inhalte beider Projekte getrennt

### Requirement: Kontrollierter Lieferumfang

Das auszuliefernde Archiv MUST auf freigegebene Programmdateien, Produktressourcen, geprüfte Autorenanleitungen, neutrale Vorlagen, Paketmetadaten und erforderliche Lizenzhinweise begrenzt sein. Eine Paketinstallation allein darf kein Handbuch erzeugen oder eine Redaktion starten.

#### Scenario: Unerwartete Dateien im Build-Kontext
- **WHEN** die Packprüfung zusätzliche Testinhalte, fremde Systemdaten, Schlüssel, Entwürfe, Nachweise oder archivierte Website-Daten im Archiv findet
- **THEN** blockiert sie die Auslieferung und benennt die betroffenen Pfade ohne vertrauliche Inhalte auszugeben

#### Scenario: Vollständige Produktressourcen
- **WHEN** eine mitgelieferte Ressource fehlt oder ihre Prüfsumme abweicht
- **THEN** scheitert die Paketprüfung auch dann, wenn dieselbe Ressource im Entwicklungsrepository vorhanden ist

### Requirement: Getrennte Veröffentlichung desselben geprüften Archivs

Das CLI-Paket MUST die gemeinsame Arve-Version tragen. Die Auslieferung MUST das getestete Archiv anhand von Name, Version, Commit und Prüfsumme identifizieren. Die Veröffentlichung in der öffentlichen npm-Registry erfordert eine eigene Freigabe und ein eindeutiges Ziel.

#### Scenario: Zwei Archive im selben Release
- **WHEN** ein Release das CLI- und das MCP-Archiv enthält und nur die CLI für npm freigegeben ist
- **THEN** wird ausschliesslich das getestete CLI-Archiv an die dafür bestimmte Registry übergeben
- **AND** MCP und Website werden dadurch weder zusätzlich veröffentlicht noch verändert

#### Scenario: Keine oder ungültige Freigabe
- **WHEN** die Freigabe fehlt, die Zielversion bereits belegt ist oder die Paketdatei nach Prüfung abweicht
- **THEN** wird keine neue Paketversion veröffentlicht und die Abweichung ist erkennbar

### Requirement: Unabhängiger Versionswechsel

Ein Wechsel der Paketversion oder das Entfernen der Abhängigkeit MUST die Kundendateien, bisherigen Skill-Fassungen, privaten Arbeitsstände und das eigenständige Storybook erhalten. Bestehende Freigaben müssen weiterhin gegen die tatsächlich verwendete Darstellung geprüft werden.

#### Scenario: Geänderter Renderer nach einem Update
- **WHEN** eine neue Fassung die geprüfte Darstellung einer Seite ändert
- **THEN** meldet der bestehende Prüfmechanismus die erforderliche erneute Prüfung
- **AND** es erfolgt keine automatische Freigabe oder Änderung am Quelltext

#### Scenario: Rückkehr zum ursprünglichen Storybook
- **WHEN** ein Team die Arve-Dienste beendet und die Arve-Abhängigkeit entfernt
- **THEN** sind der bisherige Storybook-Start und der native Build weiterhin unabhängig nutzbar
- **AND** Markdown, YAML und Medien bleiben lesbar
