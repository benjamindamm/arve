## ADDED Requirements

### Requirement: Unabhängige Storybooks ab dem ersten Pilot

Der Host MUST shadcn ab dem ersten Pilot über native Storybook Composition mit `refs` per URL einbinden. Host und System MUST eigenständig startbar und statisch baubar sein.

#### Scenario: Unabhängigkeit der Builds
- **WHEN** der Host ohne Zugriff auf die Komponentenquellen des Systems gebaut wird
- **THEN** enthält er die konfigurierte Referenz und keine Kopie der Systembibliothek
- **AND** das eigenständige shadcn-Storybook funktioniert auch bei gestopptem Host

#### Scenario: Dokumentation und Story öffnen
- **WHEN** eine Person im Host den shadcn-Bereich öffnet
- **THEN** erreicht sie die Button-Dokumentation und eine bedienbare Story über die Standardnavigation
- **AND** Direktaufruf, Neuladen sowie Vor- und Zurücknavigation erhalten das richtige System und Ziel

### Requirement: Erweiterung durch Konfiguration

Der Host MUST mehrere Systeme über stabile, eindeutige Referenzkennungen, Namen und URLs unterstützen. Er MUST doppelte Kennungen vor dem Build zurückweisen.

#### Scenario: Gleiche lokale Namen
- **WHEN** eine synthetische Referenz mit derselben lokalen Button-ID wie shadcn konfiguriert wird
- **THEN** öffnen beide Einträge ihre eigenen Inhalte, Stile und Interaktionen ohne Änderung am Host-Code
- **AND** nach Entfernen der Testreferenz bleiben die shadcn-Links stabil

#### Scenario: Unabhängige Versionen und Ausfall
- **WHEN** nur die Testreferenz aktualisiert oder vorübergehend unerreichbar wird
- **THEN** sind shadcn-Docs und Stories weiterhin im Host nutzbar
- **AND** die Prüfung benennt ein unerreichbares Ziel eindeutig und verwechselt es nicht mit einer anderen Bibliothek

### Requirement: Standardoberfläche und statische Bereitstellung

Die Lösung MUST Standardmanager, Sidebar, Suche und Docs ohne eigene Manager-Erweiterung verwenden. Die statische Abnahme MUST die beiden ausgelieferten Builds gemeinsam prüfen.

#### Scenario: Frischer Checkout
- **WHEN** die dokumentierten Installations- und Buildschritte in einer sauberen Umgebung ausgeführt werden
- **THEN** funktionieren Host und Referenz unter getrennten Unterpfaden mit statischen Webservern ohne Payload, Datenbank, Next-Server, MCP oder Beispielcontainer
- **AND** der Test über getrennte Origins weist zugängliche Indizes, eingebettete Seiten und geladene Assets nach

#### Scenario: Falsches Ziel
- **WHEN** eine Veröffentlichungskonfiguration lokale, nicht freigegebene, Test- oder Entwurfsziele enthält
- **THEN** schlägt die Prüfung vor der Bereitstellung mit dem betroffenen Referenzschlüssel fehl
