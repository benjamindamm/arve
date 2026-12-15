# Warum die früheren Darstellungen verschwanden

Stand 13. Dezember 2026. Untersucht wurden der Arbeitsbaum auf `cad1316` einschliesslich lokaler Änderungen, der Snapshot im laufenden CMS, veröffentlichte Lesedaten und die dokumentierten Git-Stände. Keine alte Datenbank wiederhergestellt. Der genaue frühere Bildschirm des Nutzers lässt sich aus dem Quellstand allein nicht rekonstruieren.

## Befund in Kürze

Das Ziel der Beispielcontainer war eine qualitative Verbesserung. Die Einführung der Paketbindung liess Illustrationen und Vergleiche im damaligen Code bestehen. Der Verlust hat mehrere Ursachen, die sich heute überlagern.

1. Die neue kanonische Komponentenansicht zeigt den Abschnittstext und höchstens ein gefundenes Beispiel. Die früher verwendete Ausgabe der Illustration und der Vergleiche wird dabei umgangen.
2. Das lokale Produktions-CMS findet das vorgesehene Komponentenpaket und das Ladepaket nicht. Damit fehlt zusätzlich das Live-Beispiel.
3. Selbst bei erfolgreicher Auslieferung behandelt die bisherige Paketversion häufig eine andere Aufgabe. Die technische Anbindung belegt keinen fachlichen Ersatz.
4. Bei anderen Seitentypen wurden einzelne seitenweite Darstellungen ersatzlos entfernt. Die gespeicherten Texte blieben erhalten. Eine Neufassung ohne historischen Abgleich hat anschliessend einen Teil der verlorenen Funktion erneut entwickelt.

## Chronologie mit Gegenprobe

Gezählt wurden Komponenten im jeweiligen `scripts/content/handbook-snapshot.json`. «SVG» bedeutet eine Verknüpfung unter `/component-examples/`, «Felder» mindestens ein gefülltes Feld im Teilobjekt `template.component`.

| Git-Stand | Komponenten | Paketbeispiel | SVG | Felder | Alte Demo-ID |
|---|---:|---:|---:|---:|---:|
| Elternstand von `611b895` | 69 | 0 | 68 | 0 | 4 |
| `611b895` · 8. Dezember | 69 | 69 | 68 | 0 | 0 |
| `0b5b6bb` · vor dem Umbau | 69 | 69 | 68 | 0 | 0 |
| `0ceeb2f` · 9. Dezember | 69 | 69 | 68 | 69 | 0 |
| `54ac285`, `301ef27` und `cad1316` | 69 | 69 | 68 | 69 | 0 |

- `git show 611b895:src/docs/component-handbook.tsx` zeigt in derselben Ausgabe die Illustration, Vergleichsgruppen und das Paketbeispiel. Die damalige Ausnahme Button hatte ihre eigene Aktionsgruppe und Paketbindung.
- `git show '0b5b6bb:src/app/(docs)/systems/[system]/components/[component]/page.tsx'` zeigt den Vorrang des gemeinsamen Komponentenhandbuchs für Seiten mit vollständigem Blocksatz ausser Button. Die neun zugehörigen Blocknamen sind im früheren Snapshot bei allen 69 Komponenten vorhanden.
- `git show '0ceeb2f:src/app/(docs)/systems/[system]/components/[component]/page.tsx'` zeigt die neue Verzweigung. Die Auswahl beginnt, sobald ein kanonischer Abschnitt vorliegt. Damit wechselten alle 69 Komponenten im selben Änderungsschritt den Pfad. Das geschah bereits vor der jüngsten Aufteilung der Portalansichten für die Entwurfsvorschau.
- Heute wählen [Komponentenansicht](../../../src/docs/component-page-view.tsx) und [kanonische Abschnitte](../../../src/docs/canonical-page-sections.tsx) den Text und ein einzelnes Extra im Beispielabschnitt. [ComponentHandbook](../../../src/docs/component-handbook.tsx) kennt weiter die Illustration und die Vergleiche. Der kanonische Zweig ruft diese Funktionen nicht auf. Eine pauschale Rückkehr zum alten Pfad würde wiederum neue Felder übergehen.
- Für Abschnittsseiten entfernte `0ceeb2f` die Registry mit 48 Schlüsseln und den separaten Layoutpilot. Die [heutige Abschnittsansicht](../../../src/docs/section-page-view.tsx) und die [sieben Darstellungsbindungen](../../../src/modules/native/page-presentations.ts) betreffen unterschiedliche Ebenen. Die Differenz 48 minus 7 ist keine Verlustzahl.

## Warum der Übergang als abgeschlossen erscheinen konnte

Der [frühere Darstellungsentwurf](../decouple-page-presentations/tasks.md) dokumentiert in Aufgabe 1.6 die Karten der Grundlagenübersicht und geht für andere Ansichten vom bisherigen Weg aus. Der [kanonische Umsetzungsplan](../canonical-page-structure/tasks.md) fordert in 11.2 und 11.4 dessen Erhalt bis Etappe I. Aufgabe 11.11 verknüpft die Entfernung mit der Migration aller Seiten. J.6.2 ist dennoch abgehakt, während das übergeordnete Gate offen ist.

Der [Abnahmebericht](../canonical-page-structure/acceptance.md) nennt unter «Erledigt» die technische Löschung und die Erhaltung der Texte. Unter «Nicht abgeschlossen» steht, die alte Darstellung bleibe bewusst erhalten. Die Löschung lässt sich im Git-Baum nachweisen. Ein Nachweis pro vorheriger Interaktion fehlt in dieser Abnahme. Die ältere Zahl 49 betrifft die Inhaltsmigration. Sie ist keine Aufzählung aktiver Renderer.

Damit wurden drei verschiedene Ergebnisse vermischt. Die Inhalte waren gespeichert, die strukturellen Prüfungen konnten erfolgreich sein und trotzdem fehlte die Darstellung. Ein späterer Autor sah Anleitungen und fehlende Proben und konnte das fälschlich als Auftrag zu inhaltlicher Neuerarbeitung auffassen. Das erklärt auch die doppelte Arbeit an einzelnen Grundlagen. Es belegt keine beabsichtigte Abwertung durch die damaligen Autoren.

## Umfang und tatsächlich ausgeführte Prüfungen

### Bestand und Projektion

- Der ältere Snapshot `0b5b6bb` enthält 132 shadcn-Seiten. 14 Kennungen gehören heute zu den globalen Leitfäden, «Laden und Fortschritt» kam hinzu. 132 − 14 + 1 = 119. Für 116 der 118 gemeinsamen Kennungen ist die Folge aus Blocktyp, Blockname, Studienart und Eintrags-ID im alten und heutigen lokalen Snapshot gleich. Ausnahmen sind Typografie sowie Form und Ebenen. Dieser Vergleich umfasst keine Text- oder Verhaltensgleichheit.
- Der aktuelle lokale [Referenzsnapshot](../../../scripts/content/handbook-snapshot.json) und die Containerdatei hatten denselben SHA-256-Wert `1d9253fc1b3e89c2c77a495a4c153d292a6f811f9b68db9a9b60e1446d143a4a`. Das eingebettete Quellcommit allein identifiziert die lokal bearbeitete Datei nicht zuverlässig.
- Lesender Vergleich der 119 veröffentlichten Datensätze mit dem Snapshot über Kennung, Seitentyp, Darstellungsschlüssel und Version, gefüllte Werte der typbezogenen Template-Felder sowie geordnete Blockmerkmale. Keine fehlende Kennung oder Abweichung bei Typ, Bindung oder diesen Feldern. Eine Abweichung bei den Blockmerkmalen betrifft «Form und Ebenen». Fünf URL-Einbettungen im CMS stehen Paketverweisen im Seed gegenüber. Kein pauschales Überschreiben. Der separate Icons-Entwurf ist kein Bestandteil des Vergleichs veröffentlichter Seiten.
- Die Auflösung des Moduls für Seitendarstellungen war für shadcn und das zweite System aktiv. Eine fehlende explizite Bindung begründet für sich keinen Fehler. Bei «Themes und visuelle Zustände» verwendete die frühere Ausgabe ausdrücklich `usage`. In [ColorPage](../../../src/docs/color-page.tsx) ist dieser Modus weiterhin vorhanden. Die registrierte Ansicht verwendet standardmässig die Palette. Einfach das Farbtemplate auszuwählen würde daher die andere Aufgabe nicht zuverlässig lösen.
- [Alle 119 Routen](pages.md) wurden anhand der veröffentlichten Seitenhierarchie und der Sonderwege für Start und Komponenten per anonymem HTTP-Abruf geprüft. Alle antworteten mit 200. Drei lieferten den Titel «Die Seite ist umgezogen». Server-HTML wurde als DOM ausgewertet, mit dem Artikel als Bereich, ersatzweise dem Hauptinhalt. Bei «Suchen und Filtern» war auch im geöffneten Browserartikel kein Eingabe- oder Auswahlfeld vorhanden. Die frühere Datei `0b5b6bb:src/docs/page-reworks/suchen-filtern.tsx` enthält beides sowie Filterung und Detailrückkehr.
- Bei 69 Komponenten wurden zusätzlich die veröffentlichten Beispielverweise, die Dateien, die Ausgabe von [getComponentComparisons](../../../src/docs/component-comparison-data.ts) für die hinterlegte Contract-Revision und ein zweiter HTML-Abruf je Artikel geprüft. 68 Bildverweise samt Dateien existieren. 68 Artikel enthalten «Statische Illustration» als Text. Kein Artikel enthält das zugehörige Bild oder den Vergleichscontainer. Die Designvorschau unter den Referenznachweisen bleibt jeweils vorhanden. Die Abfrage ergibt 87 Varianten- und 55 Zustandsgruppen. Die vorhandene Vergleichsfunktion ist an Bibliothek und Revision gebunden und daher keine generische Produktionslösung.
- Das [Paketinventar](examples.md) ordnet alle 69 Einträge ihren Handbuchaufgaben zu. 21 funktionale Unterschiede, 43 Unterschiede bei Fall oder Darstellung und fünf nahe Übereinstimmungen sind eine fachliche Einordnung anhand des Codes. Bei Accordion widerspricht die Einfachöffnung dem Beispiel mit mehreren geöffneten Fragen. Bei den Monatsdiagrammen ändern abweichende Werte die Lesart der Daten. Die alte Illustration bleibt Beleg für die Aufgabe, bis eine bessere Probe abgenommen ist.

### Auslieferung

Die [Paketauflösung](../../../src/modules/example-resolution.ts) meldete 69-mal das Komponentenpaket und einmal das Ladepaket als nicht verfügbar. Das serverseitige HTML enthielt auf diesen 70 Seiten die entsprechende Alternative. Das lokal eingehängte Manifestverzeichnis des CMS enthält die beiden Pakete nicht. Es ist keine zusätzliche Paketquelle oder öffentliche statische Beispielbasis gesetzt. Die lokalen statischen Artefakte existieren getrennt davon. Auf dem vorgesehenen lokalen Port 3022 war der Beispielserver nicht erreichbar. Port 3025 wird bereits für eine andere Probe verwendet. Das sind Befunde dieser Installation. Sie belegen keinen Defekt jeder Arve-Installation.

Die [Betriebsanleitung](../../../docs/deployment/docker.md), [Beispielverträge](../../../docs/contracts/external-examples.md) und die [Referenzkonfiguration](../../../compose.examples.yaml) behandeln die getrennte Auslieferung. Ein Produktions-CMS allein startet diese Referenzdienste nicht automatisch. Das nachträgliche Einhängen der Manifeste allein würde weder fehlende Views noch abweichende Aufgaben beheben.

### Grenzen

Die Abrufe prüfen den ausgelieferten Inhalt. Sie ersetzen keine manuelle Abnahme aller Seiten auf beiden Bildschirmgrössen, keine Prüfung jedes Frames nach der Initialisierung, keinen Screenreadertest und keine Rekonstruktion der früheren Installation. Keine Datenbankmigration, kein Serverstart, kein Seed-Import, keine Veröffentlichung und kein Leistungstest. Die vorgeschlagenen Aufgaben in [acceptance.md](acceptance.md) bleiben offen.
