# Umsetzung des lokalen Piloten

[Prüfbericht mit Nachweisen je Abnahmefall](verification.md) · [Studio starten](../../../storybook/studio/README.md)

Die Häkchen gelten für den isolierten Pilotbetrieb. Die offenen Aufgaben 4.1, 4.8 und 5.6 enthalten die gemeinsame Praxisprüfung mit Menschen und Geräten. Die Konfiguration beim Kunden bleibt unter 6.1 offen. Die Adapter unter 6.2 und 6.3 sind über lokale Testdienste geprüft.

## 1. Bestehende Redaktion und gemeinsame Grenzen

- [x] 1.1 Mit isolierten Beispieldaten den bisherigen Ablauf von der Autorenübersicht über den Seitenbaum bis zum Entscheidungsdialog erfassen. Pro Funktion wiederverwendbare Logik, gekoppelte Abfragen und zu erhaltende Bedienung gemäss [Analyse](analysis.md) kennzeichnen.
- [x] 1.2 Ersten Durchlauf ohne Editor mit „Button“, Gestaltungsregel, Paketprobe, Story und geteiltem Bild vorbereiten. Zwei isolierte Systeme mit gleicher lokaler Story-ID verwenden.
- [x] 1.3 Projektkonfiguration, erlaubte Wurzeln, Adapterfähigkeiten, Revisionsvergleich, Vorgangskennungen und Ergebniszustände vereinbaren. Gemeinsame Vertragstests für Dateien und Git schreiben. Git-freie Installation separat prüfen.
- [x] 1.4 Dienst ohne Datenbank mit Testidentitäten, serverseitiger Rollenprüfung, privatem Arbeitsbereich und getrennten persönlichen Daten einrichten. Schreibgrenzen, Ressourcenlimits, Sperren, Wiederanlauf und Berechtigungsentzug vor dem ersten Schreibtest prüfen.

## 2. Gemeinsame Fachquellen

- [x] 2.1 Pfade, URL-Präfixe, Zuordnung von System, Story und Quelldatei sowie Ausgabeziele aus der shadcn-spezifischen Vorbereitung lösen. Reines Storybook und Arve-Portal parallel baubar halten.
- [x] 2.2 Quellvertrag für Markdown, YAML-Kopf mit optionalem Seitenstatus und Freigabeverweis, Begleitdateien, Navigation und Medien dokumentieren. Schema, Migration und lokale Validierung auch für Dateien ohne Status prüfen.
- [x] 2.3 Gezielte Änderung einzelner Quellbereiche mit Herkunft und stabilen IDs implementieren. Unverändertes Speichern, CRLF, Kommentare, unbekannte Felder, Sonderzeichen, Duplikate und ungültige Marker am Bestand prüfen.
- [x] 2.4 Seitenbaum, sechs Seitentypen, Reihenfolge, Templates, Übersichten und Skill-Vererbung anbinden. Umbenennen, Verschieben, Kopieren, Löschen und Weiterleitungen mit abhängigen Zielen testen.
- [x] 2.5 Leeres System und System aus Profil im Browser anlegen. Darstellung mit zwei Systemen prüfen und ein drittes ohne Codeänderung hinzufügen. Globale Arve-Anleitungen separat lassen.

## 3. Erster vollständiger Arbeitsablauf im Dateimodus

- [x] 3.1 Dateiadapter für explizit freigegebene Projektordner implementieren. Sichere Übernahmemöglichkeiten vorab prüfen. Auf einem Rechner ohne Git, Anbieterzugang und Datenbank starten.
- [x] 3.2 Gesicherte Ausgangskopie, extern bearbeitbaren Ordner, Ziel und privates Ergebnis trennen. Bestehende Vorschläge zuordnen. Fehlende Basis, Neustart, Übergabe und konkurrierende Zugriffe prüfen.
- [x] 3.3 „Änderungen prüfen“ an Portal und Arbeitsübersicht anbinden. Zielabschnitt und Rückweg erhalten. Bei Öffnen, manuell und automatisch aktualisieren. Unterbrochene externe Speichervorgänge erkennen.
- [x] 3.4 Extern geänderten Absatz und Bild einlesen. Vorschlag und Ergebnis mit dem echten Generator privat darstellen. Bildübersicht, gleiche Dateinamen, fehlende Dateien und Ausschluss aus öffentlichen Builds prüfen.
- [x] 3.5 Bekannten Vergleich, Notizen und Gespräch anbinden. Auswahl, Ablehnung, Rücknahme und Rückfrage pro Änderung ermöglichen. Abhängigkeiten und Gesamtergebnis vor Freigabe zeigen.
- [x] 3.6 Seitenfreigaben gegen geschützte Nachweise prüfen. Statusfelder privat setzen und bei Übernahme mitführen. Kopierte Verweise und geänderte Abhängigkeiten testen. Alle Stände vor Freigabe und Übernahme erneut abgleichen.
- [x] 3.7 Konsistente Aktivierung einer Datei und eines zusammengehörigen Satzes aus Markdown, YAML und Navigation prüfen. Abbruch vor, während und nach dem Austausch simulieren. Wiederholung und Rückfall nachweisen.
- [x] 3.8 Ohne Editor den Weg von der Navigation bis zur selektiven Übernahme demonstrieren. „Nur freigeben“ und „Übernommen“ ohne Auslieferung prüfen. Storybook eigenständig bauen.

## 4. Vollständiger visueller Arbeitsablauf für beide Adapter

- [ ] 4.1 Statuslabel, 4-px-Rahmen und Punkte in der Arve-Navigation mit gemeinsamem Seitenstand umsetzen. Seitenwechsel, Tastatur, Screenreader, Touch, geschlossene Navigation, Berechtigungen und veraltete Freigaben prüfen.
- [x] 4.2 Im Vergleich Story-Katalog und vorübergehendes Ausprobieren unterstützter Eigenschaften anbieten. Veraltete Bindungen und unbekannte Werte schützen.
- [x] 4.3 Geschützte Vorschau für ganze Entwürfe mit privater Composition, kontrollierter Kommunikation, Standprüfung und Ausfallanzeige umsetzen. Vergleich ohne direkten DOM-Zugriff und bei externem Storybook ohne Feldpositionen testen.
- [x] 4.4 Öffentliche und private Abschnittssuche mit Filtern, Synonymen, Alltagsfragen und Trefferkontext trennen. Unberechtigte Zugriffe einschliesslich Medien, Caches, Indizes und optionaler Exporte ausschliessen.
- [x] 4.5 Drei-Wege-Abgleich für unabhängige und überlappende Beiträge umsetzen. Zwei Beschriftungen, extern angeforderte dritte Variante und neue Änderungen während der Entscheidung prüfen.
- [x] 4.6 Löschung gegen Bearbeitung, Verschiebung, Reihenfolge, defekte Bezüge, Medien und unbekannte Formate testen. Technische Übergabe ohne Datenverlust anbieten.
- [x] 4.7 Aufgaben, Kommentaranker und Veraltung bei Änderungen prüfen. Fachliche Nachweise pro Seite an Inhalt und Ausgabe binden. Erneute Prüfung bei geänderten Beispielen, Vorlagen oder unklarer Gleichwertigkeit durchsetzen.
- [ ] 4.8 [Abnahme A bis J](acceptance.md) im Dateimodus durchführen. Produktanleitung erst für verifizierte Bedienwege ergänzen.

## 5. Optionaler Git-Adapter

- [x] 5.1 Git in einem separat aktivierbaren Adapter kapseln. Nur freigegebene Prozesse und getrennte Arbeitsverzeichnisse zulassen. Identitäten, Anmeldedaten und Hook-Isolation prüfen. Gemeinsame Vertragstests erneut ausführen.
- [x] 5.2 Pro neuem Entwurf einen Branch anlegen oder einen berechtigten bestehenden Branch zuordnen. Basis, Ziel und geänderte Dateien prüfen. Fremde Arbeitsverzeichnisse und grosse unbeteiligte Dateibestände unangetastet lassen.
- [x] 5.3 Wiederholtes Abrufen, Abgleichen, Committen und Übertragen mit erwarteter Revision umsetzen. Push-Konkurrenz, verlorene Antwort nach Annahme, fehlende Verbindung und identische Wiederholung mit isoliertem Remote testen.
- [x] 5.4 Externe Änderungen, entfernte Branches und Verlauf abgleichen. Selektive Wiederherstellung anbieten. Teilübernahme aus demselben Commit auf separatem Branch prüfen. Unveränderten Quellbranch und Ausschluss abgelehnter Inhalte belegen.
- [x] 5.5 Git ohne Anbieter-API und den Austausch Datei → Git → Datei mit offenen Entwürfen proben. Zuständigkeit genau eines Schreibers und Rückkehr nach fehlgeschlagener Zuordnung nachweisen.
- [ ] 5.6 Dieselben Redaktions- und Abnahmefälle mit Git wiederholen und [K bis M](acceptance.md) ergänzen. Sicherstellen, dass die reine Dateiinstallation weiterhin ohne Git startet.

## 6. Anbieter, Auslieferung und Pilotabnahme

- [ ] 6.1 Mit dem Pilotkunden Identität, Speicherorte, Aufbewahrung, zulässige Dateisysteme und Auslieferungsnachweis festlegen. Bei gewünschter Anbieterintegration einen Anbieter wählen und dessen Rechte und Schutzregeln abbilden.
- [x] 6.2 Änderungsanträge, Prüfer, Ereignisse und wiederholbaren Statusabgleich im Anbieteradapter verbinden. Fremde Änderungen im tatsächlichen Integrationsstand einschliesslich Code und weiterer Systeme berücksichtigen.
- [x] 6.3 Auslieferung als unabhängige Funktion anbinden. Letzten funktionierenden Stand erhalten, aktiven Stand nachweisen und bei Fehler gezielt erneut ausliefern. Verhalten ohne Integrations- oder Auslieferungszugang prüfen.
- [x] 6.4 Wiederanlauf mit Sicherungen, Löschfristen, Supportkennungen, bereinigten Protokollen und eingegrenzten privaten Daten üben. Wiederherstellung nach Rechteentzug ausschliessen.
- [x] 6.5 [Abnahme N bis P](acceptance.md) sowie alle für die gewählte Betriebsart geltenden Fälle mit Belegen dokumentieren. Fehlende Anbieter- oder Geräteprüfungen ausdrücklich offenlassen.
- [x] 6.6 Installations-, Betriebs-, Agenten- und Designeranleitungen, Funktionsmatrix, Rückweg zu reinem Storybook und Grenzen der Versionsgeschichte aktualisieren. Pilotentscheid mit offenen Punkten und ohne automatische Produktionsumschaltung festhalten.

## 7. Optionaler Basiseditor nach eigenständiger Abnahme des Prüfablaufs

- [x] 7.1 Zuschaltbare Text- und Linkkorrekturen mit Vorschau, Rückgängig und Wiederholen auf denselben Quellen umsetzen. Unbekannte Bereiche schützen.
- [x] 7.2 Private Bildauswahl, Upload, Ersetzen und Lösen mit Rechte-, Datei- und Metadatenprüfung anbinden. Gemeinsame Verwendungen schützen.
- [x] 7.3 [Zusatzabnahme Q](acceptance.md) bei aktiviertem Modul und nach dessen Abschaltung mit beiden verfügbaren Adaptern durchführen. Kernbetrieb ohne Editorpaket belegen.
