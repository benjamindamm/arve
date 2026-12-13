# Architektur und Schablonenkatalog

[Seitenzuordnung](inventory.md) · [Komponenten](components.md) · [Pilot](motion.md)

## Entscheidung für die Redaktion

1. Organisiert die Darstellung eine ganze Seite, etwa Suche, Kategorien und Navigation? Vorhandene Seitendarstellung verwenden.
2. Erklärt die Probe eine Beziehung zwischen Werten, Flächen, Zuständen oder Schritten? Einen nativen Block direkt am erklärenden Abschnitt verwenden. Auch Wiedergabe, Filter und Breitenwechsel können dazu gehören.
3. Hängt die Aussage von einer konkreten Bibliothek, ihren Ereignissen, ihrer Fokussteuerung oder tatsächlichem Komponentenstil ab? Das Original im Beispielpaket ausführen.
4. Treffen beide Aufgaben zu, erhalten sie getrennte, benannte Plätze. Ein Zeitvergleich braucht keinen App-Header. Eine echte Komponente braucht keine zusätzliche Attrappe. Für reine Verweise genügt Navigation.

**Prüffrage** · Lässt sich die Darstellung durch Austausch aller Fachwerte und Assets für ein anderes System nutzen, ohne dessen Code auszuführen? Dann ist eine native Schablone plausibel. Eine nur per Props anpassbare externe Anwendung bleibt bis zur Übertragung extern.

## Geplante Fähigkeiten

Die Kürzel sind ein Register zum Lesen des Inventars. Technische IDs werden erst bei der Modulplanung festgelegt. «Erweitern» bedeutet, zuerst die Reichweite des vorhandenen Vertrags zu prüfen. Keine pauschale Änderung aller bestehenden Instanzen.

| Kürzel | Ausgangspunkt und Entscheidung | Systemdaten und fachliche Regel | Was die Person sehen oder tun kann |
|---|---|---|---|
| K | Seitendarstellung, `presentationCard` oder Linkliste beibehalten | Titel, Motiv, Ziel-ID, Reihenfolge, Kategorie. Nur in der aktuellen Sicht erreichbare Ziele | Kacheln erkennen, Katalog filtern und nach Rückkehr denselben Ausschnitt sehen |
| F | `colorPalette`, `contrastComparison` und Farbansicht erweitern | Rollen, Stufen, Farbwerte, Vorder- und Hintergründe je Modus. Kontrast aus den tatsächlichen Paaren | Modus wechseln, Paar und numerischen Wert direkt vergleichen |
| T | `typographySpecimen` auf Rollen, Zahlen und Umbruch prüfen | Freigegebene Schriftquelle, Familie, Schnitt, Grösse, Zeilenhöhe, Laufweite, Ziffernfunktion und Mustertext. Fehlende Schrift kenntlich machen | Identischen Text und Zahlen bei mehreren Rollen oder Breiten lesen |
| S | `spacingScale` und `spacingExample` erweitern | Einheit, Stufen, Innen- und Aussenraum, Gruppierung, Dichte, Zielmass. Keine stillen Einheitenwechsel | Masse einblenden, Gruppierung und langen Inhalt prüfen |
| L | Flächenvergleich als eigene Fähigkeit prüfen | Radius, Füllung, Kontur, begrenzte Schattenwerte, Ebenenfolge. Eine Vergleichsachse je Darstellung | Gleiches Objekt mit anderer Grenze und sichtbarer Stapelreihenfolge betrachten |
| I | Zeichenvergleich mit freigegebenen Assets ergänzen | Asset-ID, Suchbegriffe, Zeichenbox, Zielmass, Strichwert und Text. Feste Konturen nicht künstlich verändern | Aufgabe suchen und Originalmotiv bei beschrifteten Grössen vergleichen |
| Z | `messageComparison` und Studien auf Eignung prüfen, fehlenden Zustandsvergleich ergänzen | Je Fall Auslöser, Ausgang, Ergebnis, Bedeutung, Folgehandlung oder reduzierte Alternative. Gleicher Bezug je Paar | Vorher und nachher gleichzeitig lesen oder einen Fall wechseln |
| M | Nativer Bewegungsvergleich mit zwei Modi | Bezeichnung, Zeit in ms, Weg, Kurve und Kontrollpunkte. Genau eine veränderliche Achse | Synchron starten, pausieren, fortsetzen, zurücksetzen und verlangsamen |
| A | `workflowStudy` und vorhandene Studien nutzen oder erweitern | Geordnete Schritte, Entscheidung, Ausgang, Rückweg, Folgeaktion. Alle referenzierten Ziele auflösbar | Weg bis zum Ergebnis und Alternativen nachvollziehen |
| R | `layoutSpecimen` und gebundene Inhaltslayouts erweitern | Regionen, Reihenfolge, Breiten, Spalten, Umbruch, optionale Bereiche und repräsentative Inhalte | Dieselben Daten in breiter und schmaler Anordnung prüfen |
| D | Vorhandene Diagrammzeichnungen von festen Daten lösen | Reihen, Kategorien, Einheit, Skala, Bezug, Palette, Kernaussage. Plot und Tabelle aus gleichen Daten | Markierungen, Dichte und Beschriftung vergleichen, Einzelwert nachlesen |
| V | Abschnitt mit geordneten Paketverweisen und Beschriftungen | Vergleichsfrage, Achse, Zellen-IDs, Eintragsversion und Textalternative. Nachweis pro Originalzustand | Varianten und Zustände nebeneinander sehen und die reale Komponente bedienen |

Technischer Ausgangspunkt sind die [nativen Renderer](../../../src/modules/native/renderers.ts), die [Inhaltsausgabe](../../../src/docs/content.tsx) und [Darstellungsbindungen](../../../docs/contracts/page-presentations.md). Das vorhandene `componentSpecimen` bleibt für ausdrücklich schematische Proben lesbar. Es erfüllt keinen Nachweis eines Bibliotheksoriginals.

## Von der Auswahl zur Ausgabe

- Im CMS am Abschnitt «Darstellung hinzufügen» wählen. Die Auswahl zeigt Zweck, kleine Vorschau, benötigte Felder und Herkunft. Nur kompatible, aktivierte Beiträge anbieten. Bestehende Seiten sollen sich ohne neue Pflichtfelder öffnen lassen.
- Der Seitentyp bestimmt die erlaubten Abschnitte. Die optionale Seitenbindung steuert das Ganze. Mehrere visuelle Blöcke pro Abschnitt behalten eigene stabile Identitäten, eine explizite Abschnittszuordnung und ihre Reihenfolge. Dieselbe Quelle genau einmal in der Ausgabe verwenden. Keine Ableitung aus Slug, Text, Nachbarblock oder erster gefundener Einbettung.
- Ein Block enthält konzeptionell Identität, Abschnitt, Typ mit exakter Vertragsversion, Vergleichsfrage, typisierte Werte mit stabilen Zeilen-IDs, Einheiten, zugelassene Referenzen und lesbare Alternative. Vorhandene Blockfelder bleiben massgeblich. Vor Festlegung der Speicherung klären, welche Felder pro Typ fehlen. Kein zweites freies JSON-Schema.
- Modulcode liefert Felddefinition, Prüfung, Renderer sowie Datenprojektion. Inhalt und Auswahl liegen für Design-Systeme in Datenbank und Export. Globale Arve-Leitfäden nutzen dieselben Darstellungsregeln mit versionierten Arve-Quellen. Systemwerte nur innerhalb der Probe anwenden. Keine Styles oder ausführbaren Inhalte aus der Datenbank übernehmen.
- Paketverweise verwenden den bestehenden Versions- und Herkunftsvertrag. Übergreifende Angaben wie Einheit, Quelle und Version in der Vorschau erkennbar halten. Bei V darf das Paket eine ganze Gruppe zeichnen. Reihenfolge und Zellbezeichnungen mit dem deklarierten Vertrag abgleichen. Wenn der bestehende Paketvertrag keine Zellen identifiziert, zuerst dessen Erweiterung separat spezifizieren.
- Redaktionelle Vorschau, Vergleich und Portal teilen dieselbe Auflösung. Native Proben funktionieren bei ausgefallenem Beispielhost. Textalternative und Werte sind ohne Bedienung erreichbar. Bei engen Breiten bleiben Titel, Einheit und Vergleichspartner zusammen. Keine dekorativen Do-Rahmen, erklärenden Screenshots oder wiederholten App-Köpfe.
- Bei unbekannter Version Daten erhalten und die betroffene Stelle erklären. Für bestehende Veröffentlichungen lesbare Alternative anzeigen. Neue Freigabe bei fehlendem zwingendem Beitrag sperren. Temporärer Netzfehler und ungültiger Vertrag brauchen unterschiedliche Diagnosen.
- MCP und Suche erhalten Aufgabe, Werte und Bedeutung in Lesereihenfolge. Keine UI-Zustände wie aktuelle Pause oder offene Auswahl speichern. Statische Ausgabe enthält die native Probe und eine sinnvolle Darstellung ohne Skript. Externe Pakete folgen den [bestehenden Regeln](../../../docs/contracts/static-example-artifacts.md).

## Versionen und Verlustschutz

Ein Vergleich zeigt pro Block Abschnitt, hinzugefügte oder entfernte Zeilen, geänderte Werte mit Einheit, Quelle, Reihenfolge und Versionswechsel. Bei externen Beispielen zusätzlich Paket, Eintrag, URL und Props. Eine unveränderte URL beweist keine unveränderte Auslieferung. Soweit verfügbar Artefakt-Digest und aufgelöste Version anzeigen. Fehlender Nachweis bleibt sichtbar. Ein reines Renderer-Update bei unveränderten Daten braucht getrennte visuelle Regressionstests mit fixierten Referenzständen.

Vor einem Eingriff die aktuelle Veröffentlichung **und** einen eventuell neueren Entwurf mit Revision und Beispielabhängigkeiten sichern. Migration erstellt einen prüfbaren Entwurf auf Basis des jüngsten Stands. Je Artefakt Ausgang, Ziel, Gleichwertigkeit, begründete Kürzung oder offene Lücke erfassen. Ungeklärte Verluste verhindern die Abnahme. Ein Versionswechsel während der Prüfung entkräftet die Entscheidung. Wiederholte Übertragung erzeugt keine Duplikate.

Die bestehende Gegenüberstellung zeigt links die Veröffentlichung und rechts den Entwurf. Die historische Quelle ist ein zusätzlicher Nachweis. Der alte Git-Stand wird nie als aktuelle Veröffentlichung ausgegeben. Redaktion entscheidet einzeln über Rückgabe, reine Freigabe oder Veröffentlichung. Seed-Abgleich erst nach eigenem Auftrag. Rückweg über gesicherte Fassung und weiterhin auflösbare frühere Abhängigkeiten. Schemaänderungen brauchen explizite Migration, Rückweg und isolierten Probelauf.

## Abgewogene Alternativen

Eine Rückkehr zu eigenen Seitenmodulen pro System würde für das nächste System erneut Code verlangen. Alle Schemata extern zu betreiben koppelt schon eine Massskala an Paketbetrieb und Einbettung. Eine universelle Zeichenfläche mit freiem CSS würde Feldvergleich, Barrierefreiheit und Portabilität erschweren. Deshalb kleine fachliche Verträge, vorhandene Blöcke zuerst und gezielte Pakete für konkrete Implementierungen.
