## ADDED Requirements

### Requirement: Vollständige und öffentliche Quelle

Die Migration MUST ausschliesslich veröffentlichte shadcn-Inhalte über eine Positivliste übernehmen und den Bestand je Quelle mit dem Ergebnis abgleichen.

#### Scenario: Referenzbestand
- **WHEN** der dokumentierte Stand vollständig konvertiert wird
- **THEN** ergeben 119 Datensätze 116 fachliche Seiten einschliesslich 69 Komponenten sowie drei Weiterleitungen
- **AND** für jede Seite sind Herkunft, Ziel und verwendete oder bewusst ausgelassene Blöcke nachvollziehbar

#### Scenario: Abweichender Bestand
- **WHEN** neue Seiten, unerklärte Verluste, ungelöste Bezüge oder unbekannte Blocktypen auftreten
- **THEN** weist der Prüfbericht die betroffenen Kennungen aus und die Vollständigkeitsprüfung bleibt offen, bis der Unterschied geklärt ist

#### Scenario: Vertrauliche Inhalte
- **WHEN** eine isolierte Testquelle auch Entwürfe, redaktionelle Notizen, Besitzer oder andere Systeme enthält
- **THEN** erscheinen diese weder in den übernommenen Fachdateien noch in statischen Assets, Suchdaten oder Storybook-Indizes

### Requirement: Lesbare Quellen und fachliche Struktur

Das Handbuch MUST je Inhaltsseite eine direkt bearbeitbare Markdown-Quelle und dünne Storybook-Docs-Bindungen verwenden. Alle sechs Seitentypen MUST ihre fachlichen Abschnitte, Darstellungen, Beziehungen, Nachweise und Autoren-Skill-Zuordnungen erhalten.

#### Scenario: Überlappende Inhalte
- **WHEN** eine Komponentenseite Template-Texte, ältere Verwendungstexte und ergänzende Beispiele enthält
- **THEN** erscheint der sichtbare Text einmal in der bisherigen Reihenfolge und Zusätze bleiben im zugehörigen Abschnitt
- **AND** die Migration listet ungeklärte Abweichungen einzelner Blöcke zur Prüfung auf

#### Scenario: Änderung im Repository
- **WHEN** ein Autor eine Regel in Markdown ändert und zweimal baut
- **THEN** zeigt die Dokumentation die Änderung ohne CMS-Export und der zweite Durchlauf verändert keine gepflegten Quelldateien

### Requirement: Orientierung und Auffindbarkeit

Die Standardnavigation MUST Übersichten, Kapitel, Kataloge und Inhaltsseiten zugänglich machen. Eine Routenliste MUST bestehende Pfade, Aliase, Karten, Abschnittslinks und externe Ziele unterscheiden.

#### Scenario: Weiterleitung und Linkziel
- **WHEN** eine Person die frühere Adresse eines weitergeleiteten Layouts oder einen Abschnittslink öffnet
- **THEN** erreicht sie im statischen Test die passende Seite beziehungsweise den Abschnitt ohne doppelte Navigationsseite

#### Scenario: Standardsuche
- **WHEN** die Standard-Suche im Host und im System mit Titeln, Synonymen und Aufgaben getestet wird
- **THEN** ist die Button-Referenz über ihren Namen im richtigen System auffindbar
- **AND** fehlende Treffer für Synonyme und fachliche Fragen sind getrennt protokolliert und Suchmetadaten bleiben erhalten
