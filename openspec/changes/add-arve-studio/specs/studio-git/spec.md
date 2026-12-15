## ADDED Requirements

### Requirement: Git als optionaler Speicheradapter

Der Git-Adapter MUST denselben Prüfablauf und dieselben Speicheraktionen bedienen. Er ordnet jedem gemeinsamen Entwurf Repository, Basis, Ziel, aktuellen Stand, Branch und Beteiligte zu. Der Dienst MUST bestehende Beiträge berechtigt aufnehmen können und seine Arbeit vom Checkout des Kunden isolieren.

#### Scenario: Extern begonnener Entwurf
- **WHEN** ein Entwickler oder Agent eine Änderung auf einem bestehenden Feature-Branch bereitstellt
- **THEN** kann eine berechtigte Person den Stand nach Prüfung von Herkunft, Ziel und Umfang visuell vergleichen und selektiv zusammenführen
- **AND** unbeteiligte Dateien und ungesicherte Arbeiten im Kunden-Checkout bleiben unangetastet

#### Scenario: Git ohne Anbieterintegration
- **WHEN** das Projekt Git ohne angeschlossene Review-API verwendet
- **THEN** bleiben verfügbare Git-Funktionen nutzbar und Studio zeigt keine erfundene Bestätigung externer Prüfungen

### Requirement: Wiederholtes Speichern und Aktualisieren

Der Git-Adapter MUST vor Schreibvorgängen aktuelle Stände abrufen, nur ausgewählte Änderungen bündeln, Beiträge zusammenführen und den erwarteten Vorgänger prüfen. Er darf weder fremde Änderungen erzwingen noch eine ausstehende Übertragung als gemeinsam gespeichert anzeigen.

#### Scenario: Zwei Personen im Wechsel
- **WHEN** eine Person speichert, ein Agent danach einen Hinweis ergänzt und die zweite Person aktualisiert
- **THEN** erscheinen alle Beiträge auf demselben Entwurf und die zweite Person kann den nächsten geprüften Stand sichern
- **AND** keine Person benötigt im Browser Branch-, Commit- oder Pull-Befehle

#### Scenario: Konkurrenz beim Übertragen
- **WHEN** jemand zwischen Abruf und Push erneut speichert
- **THEN** gleicht Studio gegen den neuen Stand ab und fordert bei Bedarf eine Entscheidung
- **AND** der bisherige Beitrag bleibt erhalten und kein Force-Push wird ausgeführt

#### Scenario: Empfangsbestätigung fehlt
- **WHEN** die Verbindung unmittelbar nach erfolgreichem Push abbricht und die Person „Erneut versuchen“ wählt
- **THEN** stellt der Dienst zuerst fest, ob die Operation schon enthalten ist, auch bei späteren Beiträgen
- **AND** er erzeugt keinen zweiten Commit für dieselbe Aktion

### Requirement: Externe Ereignisse und Verlauf

Der Git-Adapter MUST externe Änderungen, Schliessungen, Integrationen und entfernte Branches durch Abgleich erkennen. Er MUST frühere Fassungen mit Urheber, Zeitpunkt und Zusammenfassung zeigen und eine selektive Wiederherstellung als neue Änderung erlauben.

#### Scenario: Entwurf extern beendet
- **WHEN** ein Branch ausserhalb von Studio verschwindet oder dessen Änderung bereits integriert wurde
- **THEN** zeigt Studio den belegbaren Zustand und schützt verbleibende lokale Arbeit
- **AND** es legt den entfernten Branch nicht ungefragt erneut an

#### Scenario: Frühere Fassung wiederverwenden
- **WHEN** eine frühere Version eines Abschnitts ausgewählt wird
- **THEN** entsteht ein prüfbarer Vorschlag auf dem aktuellen Stand mit seinen erforderlichen Abhängigkeiten
- **AND** andere Seiten und spätere unabhängige Beiträge bleiben erhalten

### Requirement: Anbieterregeln einhalten

Ein angebundener Anbieteradapter MUST Änderungsanträge und externe Entscheidungen eindeutig dem aktuellen Entwurf zuordnen. Ausstehende oder unbekannte Schutzvorgaben blockieren die Integration. Technische Identität und freigebende Person müssen unterscheidbar sein.

#### Scenario: Wiederholte Prüfanforderung
- **WHEN** ein Änderungsantrag bereits besteht und eine Nachricht zweimal eintrifft
- **THEN** wird derselbe Vorgang aktualisiert und die neueste belegte Entscheidung bleibt massgeblich

#### Scenario: Anbieter nicht erreichbar
- **WHEN** eine erforderliche Anbieterprüfung nicht abrufbar ist
- **THEN** bleibt die Integration ausstehend und weder eine lokale Dateiübernahme noch ein direkter Push auf das Ziel umgeht die Prüfung

### Requirement: Geprüfte Auswahl isoliert integrieren

Der Git-Adapter MUST die tatsächliche Integrationsfassung gegen die freigegebene Auswahl und das erwartete Ziel prüfen. Bei einer Teilauswahl MUST er einen separaten Vorschlag auf dem Ziel erzeugen oder die Integration blockieren. Der externe Branch bleibt unverändert.

#### Scenario: Zwei Änderungen im selben Commit
- **WHEN** die Redaktion einen Absatz übernimmt und eine Bildänderung aus demselben Commit ablehnt
- **THEN** enthält der neue Vorschlag nur den Absatz und seine geprüften Abhängigkeiten
- **AND** der ursprüngliche Antrag erhält keine pauschale Freigabe
