## ADDED Requirements

### Requirement: Eigenes Arve-Kapitel
Arve MUST das Kapitel „Änderungen mit Agenten prüfen“ als Produktdokumentation unter `/handbuch/aenderungen-pruefen` ausliefern.

#### Scenario: Öffentliche und statische Lektüre
- **WHEN** eine Person das Kapitel über die Handbuchnavigation oder direkt im statischen Export öffnet
- **THEN** sieht sie die Anleitung mit einem fiktiven Vergleich ohne CMS-Sitzung, private Daten oder Aufruf einer Redaktionsroute

### Requirement: Vergleich und fachliche Probe
Das Kapitel MUST den Weg vom begrenzten Agentenauftrag über die beiden Einstiegspunkte für berechtigte Redaktionskonten bis zur Bedienprobe zeigen.

#### Scenario: Unveränderter Text bei geändertem Verhalten
- **WHEN** das Beispiel erfolgreich startet, aber die erste Antwort beim Öffnen der zweiten verschwindet
- **THEN** erklärt das Kapitel mit „Felder“, „Nebeneinander“ und „Beispiele“, wie die Redaktion die Abweichung erkennt und warum „Bereit“ dafür nicht genügt

#### Scenario: Keine aktuelle Veröffentlichung
- **WHEN** die Liste „Ohne Veröffentlichung“ zeigt
- **THEN** verweist die Anleitung auf den Auftrag als Prüfgrundlage und lässt die frühere Veröffentlichungsgeschichte offen

### Requirement: Persönliche Prüfung und menschliche Freigabe
Das Kapitel MUST die persönliche Entscheidung, die Übergabe an den Agenten und die Freigabe einer konkreten Fassung im CMS getrennt erklären.

#### Scenario: Korrektur erforderlich
- **WHEN** eine Person „Klärung nötig“ wählt
- **THEN** zeigt die Anleitung eine ausdrücklich weiterzugebende Nachricht mit Fundstelle, Beobachtung, Sollverhalten und erneuter Probe

#### Scenario: Prüfung abgeschlossen
- **WHEN** eine Person „Als geprüft markieren“ wählt
- **THEN** erklärt die Anleitung die persönliche Wirkung und führt über „Im Review“ zur Freigabe durch den Herausgeber und zur separaten Veröffentlichung

#### Scenario: Stand wechselt
- **WHEN** sich die Fassung, der Build oder der aufgelöste Beispielverweis ändert
- **THEN** erklärt das Kapitel „Erneut prüfen“ und benennt Inhaltsänderungen als Grund für eine neue CMS-Freigabe
