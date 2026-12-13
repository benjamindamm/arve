## ADDED Requirements

### Requirement: P1 – Aufgabenorientierte Navigation
Arve MUST die sechs Gruppen aus dem Design mit denselben Zielen in Übersicht, Desktopnavigation und mobiler Auswahl anbieten. Alle bisherigen URLs und Anker bleiben gültig.

#### Scenario: Neue Person beginnt mit eigenen Quellen
- **WHEN** sie im Überblick den ersten Durchlauf wählt
- **THEN** erreicht sie die Einrichtung, die Einordnung der ersten Seite und den Agentenauftrag ohne vorher einen Export oder eine Referenzkopie ausführen zu müssen

#### Scenario: Bestehende Regel nachschlagen
- **WHEN** eine Person von einem Produktkapitel in das Gestaltungswissen wechselt
- **THEN** erreicht sie jedes Wissenskapitel und kann zur vorherigen Aufgabe zurückkehren

### Requirement: P1 – Menschliche Entscheidung und Agentenarbeit
Arve MUST an einem zusammenhängenden Beispiel den Weg vom Auftrag bis zum Lesen der veröffentlichten Regel darstellen. Die Vergleichsdemo verwendet ausschliesslich fiktive Daten und bildet die tatsächlichen Bedienbegriffe ab.

#### Scenario: Eine Abweichung zurückgeben
- **WHEN** die erste FAQ-Antwort beim Öffnen der zweiten verschwindet
- **THEN** kann die Person in „Nebeneinander“, „Felder“ und „Beispiele“ Regel und Verhalten vergleichen, unter „Meine Prüfung“ eine Klärung nachvollziehen und einen Korrekturauftrag kopieren
- **AND** die Demo zeigt die manuelle Übergabe und die erneute Prüfung nach einer Änderung ohne private Redaktionsaufrufe

#### Scenario: Entscheidung offen oder Zugang fehlt
- **WHEN** eine Regel ungeklärt ist oder der Zugriff auf den Vergleich fehlt
- **THEN** benennt die Anleitung die offene Entscheidung oder die benötigte Rolle und zeigt die Übergabe an die zuständige Person

#### Scenario: Freigeben und erneut lesen
- **WHEN** der korrigierte Entwurf persönlich geprüft wurde
- **THEN** erklärt der Durchlauf die separate CMS-Freigabe durch den Herausgeber, die Veröffentlichung der unveränderten Fassung und eine neue Prüfung nach Inhaltsänderungen
- **AND** eine Musterantwort zeigt Quelle, Stand, Regel, Grenze und offene Frage und unterscheidet den laufenden MCP vom separat aktualisierten Export
