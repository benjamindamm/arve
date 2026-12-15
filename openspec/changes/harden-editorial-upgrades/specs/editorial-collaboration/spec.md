## ADDED Requirements

### Requirement: P1.2 – Veraltete Änderungen in allen Bearbeitungswegen abweisen
Arve MUST bei Änderungen bestehender redaktioneller Dokumente die erwartete Ausgangsrevision im selben Vorgang wie den Schreibzugriff prüfen. CMS, API und Agentenaufträge verwenden denselben Konfliktvertrag.

#### Scenario: Ein Agent arbeitet auf einer älteren Fassung
- **GIVEN** eine Person hat nach dem Lesen des Agenten eine neuere Revision gespeichert
- **WHEN** der Agent auf Grundlage der vorherigen Revision schreibt
- **THEN** antwortet Arve mit HTTP 409 und erhält die neuere Fassung
- **AND** die eigene Bearbeitung bleibt zum Vergleich verfügbar und eine bewusste Zusammenführung erzeugt einen ungeprüften Entwurf

#### Scenario: Die Ausgangsrevision fehlt
- **WHEN** ein umgestellter Client eine bestehende Fassung ohne Ausgangsrevision ändern will
- **THEN** verweigert Arve die Änderung und fordert das Laden einer gültigen Ausgangsfassung an

### Requirement: P1.5 – Den Frontend-Vergleich nach System und Auftrag begrenzen
Arve MUST die Berechtigungen serverseitig auf Liste, Zähler, Detail, Vorschau, Prüfstand, Entscheidung, Medien und aufgelöste Beziehungen anwenden.

#### Scenario: Autor und Herausgeber arbeiten im gleichen System
- **WHEN** ein Autor seinen eigenen oder zugewiesenen Entwurf öffnet
- **THEN** darf er ihn vergleichen und eine berechtigte menschliche Herausgeberin dieses Systems darf ihn verbindlich prüfen
- **AND** der Autor kann ihn nicht selbst freigeben

#### Scenario: Ein Nutzer wechselt das System
- **WHEN** ein Nutzer ohne passende Berechtigung eine bekannte fremde Entwurfs-ID verwendet
- **THEN** bleiben Existenz, Inhalt, Medien und Prüfdaten des Entwurfs auch über indirekte Abfragen verborgen
- **AND** öffentliche Oberflächen liefern weiterhin ausschliesslich veröffentlichte Inhalte

### Requirement: P2.1 – Unabhängige Änderungen parallel ausführen
Arve MUST nach nachgewiesenem Vorteil getrennte Sperren für unabhängige Inhalte und Systemhierarchien verwenden und für gemeinsam betroffene Ressourcen eine deterministische Reihenfolge einhalten.

#### Scenario: Zwei Systeme werden gleichzeitig bearbeitet
- **WHEN** zwei unabhängige Änderungen ohne gemeinsame Abhängigkeiten eintreffen
- **THEN** können sie ohne gemeinsame globale Baumsperre abgeschlossen werden
- **AND** konkurrierende Änderungen derselben Fassung oder Hierarchie bleiben gegen Konflikte und Zyklen geschützt

### Requirement: P2.2 – Redaktionsübersicht inkrementell aktualisieren
Arve MUST geänderte und abhängige Listeneinträge nach erfolgreichem Abschluss aktualisieren und die Übersicht aus den Originaldaten wiederherstellen können.

#### Scenario: Die Übersicht ist veraltet
- **WHEN** eine Änderung noch nicht in der Übersicht enthalten ist
- **THEN** prüft Arve Entscheidungen unabhängig davon am aktuellen Original
- **AND** nach Wiederaufbau stimmen Sichtbarkeit, Reihenfolge, Treffer und Prüfstände mit der vollständigen Berechnung überein

### Requirement: P2.4 – Gemeinsame Gespräche von persönlichen Notizen trennen
Arve MUST Gespräche, Rückfragen, Antworten, Agentenaufträge und deren Auflösung an System, Dokument, Version und Akteur binden und private Notizen getrennt bewahren.

#### Scenario: Ein Agent beantwortet eine Rückfrage
- **WHEN** ein beauftragter Agent eine Antwort hinterlegt und die zuständige Person den Faden abschliesst
- **THEN** bleiben Zuordnung und Verlauf für Berechtigte erhalten
- **AND** weder private Notizen noch der verbindliche Freigabestatus ändern sich
