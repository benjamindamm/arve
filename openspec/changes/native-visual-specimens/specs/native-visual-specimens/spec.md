## ADDED Requirements

### Requirement: Schablonen im Abschnitt auswählen
Arve MUSS (MUST) Schablonen im passenden Abschnitt über die vorhandene Modulregistry anbieten und mit expliziter Identität, Version, Abschnitt und Reihenfolge auflösen. Die Zuordnung MUSS unabhängig von Systemnamen, URL, Überschrift und Nachbarblöcken sein.

#### Scenario: Neue Seite in einem weiteren System
- **GIVEN** eine Redakteurin hat ein System ohne individuelle Implementierung angelegt
- **WHEN** sie eine aktivierte Schablone mit eigenen Daten befüllt und den Seitentitel ändert
- **THEN** die Vorschau zeigt dieselbe Schablone mit ihren Werten ohne Codeänderung

#### Scenario: Mehrere Darstellungen im selben Abschnitt
- **GIVEN** zwei native Vergleiche und ein Paketbeispiel haben eigene Identitäten
- **WHEN** die Redaktion die Reihenfolge ändert
- **THEN** alle drei erscheinen in der gewählten Reihenfolge jeweils einmal im Portal und in der Vorschau

### Requirement: Daten und Versionen prüfen
Der Server MUSS (MUST) Typen, Wertebereiche, Einheiten, aktivierte Versionen, zulässige Assets und Systemzugehörigkeit vor der Freigabe prüfen. Fehlende Beiträge MÜSSEN ohne Verlust der gespeicherten Daten diagnostizierbar sein.

#### Scenario: Unbekannte Version
- **GIVEN** die gebundene Version ist nicht mehr installiert
- **WHEN** ein vorhandener Stand angezeigt und sein Nachfolger geprüft wird
- **THEN** die Alternative bleibt lesbar und die Redaktion sieht den betroffenen Abschnitt
- **AND** eine neue Veröffentlichung mit fehlender Pflichtdarstellung wird gesperrt

#### Scenario: Fremde Werte und aktive Inhalte
- **GIVEN** ein Auftrag enthält eine nicht freigegebene Ressource, ausführbaren Code oder freie Stilregeln
- **WHEN** der Server den Auftrag prüft
- **THEN** er weist die ungültigen Felder mit Pfad und Grund zurück

### Requirement: Schemata unabhängig vom Beispielhost nutzen
Eine native Schablone MUSS (MUST) ihre eigene Darstellung und Bedienung im Arve-Renderer bereitstellen. Eine externe Demonstration MUSS als getrennte Abhängigkeit erkennbar bleiben.

#### Scenario: Beispielhost fällt aus
- **GIVEN** die Seite enthält drei native Proben und eine externe Kontaktprobe
- **WHEN** der Paketserver nicht erreichbar ist
- **THEN** Rollen, Dauer und Kurven funktionieren weiter und nur der Kontaktbereich meldet eine Störung

### Requirement: Rollen und Zustände vergleichen
Der Zustandsvergleich MUSS (MUST) Ausgang, Ergebnis und Bedeutung eines Falls zusammenhalten und eine hinterlegte Alternative ohne Bewegung vermitteln.

#### Scenario: Andere Rolle wählen
- **GIVEN** mehrere Rollen besitzen je eigene Beschreibungen
- **WHEN** eine Person per Tastatur die Rolle wechselt
- **THEN** Auslöser, Vorher, Nachher, Bedeutung und Alternative gehören zur gewählten Rolle und bleiben auch schmal zugeordnet

### Requirement: Zeit und Verlauf isolieren
Der Bewegungsvergleich MUSS (MUST) bei gleicher Strecke und gemeinsamer Uhr genau eine Achse variieren. Dauer, Kurve, Beschriftung und gezeichnete Bewegung MÜSSEN aus denselben geprüften Daten stammen.

#### Scenario: Unterschiedliche Dauern
- **GIVEN** drei Spuren mit 150, 300 und 600 ms und identischem Verlauf
- **WHEN** 300 ms der Vergleichszeit erreicht sind
- **THEN** zwei Spuren sind am Ziel und die dritte ist unterwegs

#### Scenario: Unterschiedliche Verläufe
- **GIVEN** drei Kurven mit derselben Dauer
- **WHEN** die Wiedergabe startet
- **THEN** die Positionen folgen ihren Kurven und alle Spuren erreichen gleichzeitig das Ziel

#### Scenario: Unzulässige Mischung
- **GIVEN** im Zeitvergleich ändern sich auch die Kurven oder ein Zeitwert ist ungültig
- **WHEN** die Redaktion die Daten prüft
- **THEN** Arve benennt die betroffenen Zeilen und verhindert die Freigabe des fehlerhaften Vergleichs

### Requirement: Kontrolle und Zugänglichkeit
Bedienbare Proben MÜSSEN (MUST) per Tastatur, bei schmalem Platz und mit verständlichen Namen funktionieren. Die Wiedergabe MUSS auf Wunsch beginnen und die Systempräferenz für reduzierte Bewegung beachten.

#### Scenario: Wiedergabe unterbrechen
- **GIVEN** eine laufende Zeitprobe
- **WHEN** die Person pausiert, verlangsamt, fortsetzt und zurücksetzt
- **THEN** die Pause hält die Position, die Zeitlupe erhält die Beschriftung und das Zurücksetzen stellt den Anfang wieder her

#### Scenario: Reduktion während der Bewegung
- **GIVEN** eine laufende Wiedergabe
- **WHEN** die Systempräferenz auf reduzierte Bewegung wechselt
- **THEN** die Bewegung endet unmittelbar und Endlage und Unterschiede bleiben ohne laufende Animation lesbar

### Requirement: Originalkomponenten getrennt darstellen
Arve MUSS (MUST) Hauptbeispiel, Varianten und Zustände getrennt zuordnen können. Für Aussagen zum konkreten Bibliotheksverhalten MUSS die entsprechende Originalimplementierung im Paket nachgewiesen werden.

#### Scenario: Gruppe einer Komponente prüfen
- **GIVEN** eine Seite enthält eine Live-Aktion, einen Grössenvergleich und einen Zustandsvergleich
- **WHEN** die Vergleichsansicht geöffnet wird
- **THEN** jede Gruppe ist unter der zugehörigen Frage mit den benannten Originalproben erreichbar
- **AND** eine fehlende Zelle bleibt als Lücke erkennbar

#### Scenario: Historischer Zustand fehlt im heutigen Original
- **GIVEN** die aktuelle Version unterstützt einen früher gezeigten Zustand nicht
- **WHEN** die Redaktion den Vergleich prüft
- **THEN** der Unterschied wird mit Quelle und Entscheidung dokumentiert und keine imitierte Komponente als Original gezählt

### Requirement: Änderungen und Verluste sichtbar machen
Der Redaktionsvergleich MUSS (MUST) Änderungen an Feldern, Einheiten, Reihenfolge, Abschnitt, Version und Paketbezug je stabiler Identität darstellen und die Sichtbarkeit der Hervorhebung umschaltbar halten. Ein unveränderter Pfad allein DARF NICHT als Nachweis unveränderter Darstellung gelten.

#### Scenario: Externe Probe wird nativ
- **GIVEN** ein alter Paketblock und seine geplante native Entsprechung
- **WHEN** die Redaktion beide Fassungen vergleicht
- **THEN** sie sieht den Wechsel der Quelle, die übernommenen Werte und offene Verluste
- **AND** das Abschalten der Rahmen ändert keine Inhalte

#### Scenario: Dieselbe URL liefert einen neuen Stand
- **GIVEN** die URL bleibt bei einem Paketwechsel gleich
- **WHEN** der Nachweis der Version oder des Artefakts geprüft wird
- **THEN** eine geänderte Version oder Prüfsumme wird ausgewiesen und fehlende Nachweise werden als ungeklärt gezeigt

### Requirement: Übertragbare und veröffentlichte Ausgabe
Die Schablonendaten MÜSSEN (MUST) inklusive Referenzen, Reihenfolge und Version exportierbar sein. Portal, Statik, Suche und MCP MÜSSEN ausschliesslich freigegebene öffentliche Inhalte mit verständlichen Angaben zur Aufgabe und den Werten liefern.

#### Scenario: Export und erneuter Import
- **GIVEN** zwei Systeme nutzen denselben Typ mit unterschiedlichen Werten
- **WHEN** ihre öffentlichen Stände in eine isolierte Instanz mit passenden Modulen übertragen werden
- **THEN** Rollen, Einheiten, Reihenfolge und Werte bleiben je System getrennt und ohne kundenspezifischen Code nutzbar

#### Scenario: Privater Entwurf und statische Ausgabe
- **GIVEN** nur der Entwurf enthält eine neue Zeitstufe
- **WHEN** öffentliche Daten und die statische Seite ohne Skripte gelesen werden
- **THEN** nur die bisher veröffentlichten Stufen und deren Aussage sind lesbar
- **AND** Entwurfswerte fehlen in Suchindex, MCP und Export

### Requirement: Seitenweise und reversible Übernahme
Vor der Übernahme MUSS (MUST) jede historische Aufgabe einer erhaltenen Darstellung, einem geprüften Ersatz oder einer explizit entschiedenen Kürzung zugeordnet sein. Der jüngste Entwurf und der veröffentlichte Stand MÜSSEN gegen Überschreiben geschützt bleiben.

#### Scenario: Bestehender Entwurf wurde ergänzt
- **GIVEN** die Redaktion hat seit dem Vergleich eine bessere Darstellung ergänzt
- **WHEN** eine Übertragung auf Basis der alten Revision versucht wird
- **THEN** der Vorgang stoppt vor dem Überschreiben und fordert einen neuen Vergleich

#### Scenario: Offene Einzelstudie
- **GIVEN** die Zeitspuren sind übertragen, die frühere Einzelstudie ist ungeklärt
- **WHEN** die Redaktion die Seite zur Abnahme sieht
- **THEN** die Kürzung bleibt ausdrücklich offen und der Migrationsschritt gilt nicht als abgeschlossen

#### Scenario: Wiederholung und Rückkehr
- **GIVEN** ein gesicherter Ausgangsstand mit Paketabhängigkeiten
- **WHEN** die Übertragung wiederholt und später zurückgenommen wird
- **THEN** es entstehen keine Doppelungen und der gesicherte Stand ist mit seinen Abhängigkeiten wieder erreichbar
