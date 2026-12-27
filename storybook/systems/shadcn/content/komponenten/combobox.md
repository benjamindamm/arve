---
id: shadcn-combobox
title: Combobox
type: component
role: page
parent: shadcn-komponenten
order: 120
pathMode: flat
summary: Eine lange Liste bekannter Einträge durch Eingabe eingrenzen und einen Treffer übernehmen.
component: combobox
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/combobox
catalogue:
  category: choose
  description: Eine lange Liste bekannter Einträge durch Eingabe eingrenzen und einen Treffer übernehmen.
  shape: search-select
  keywords: Land Länder Standort Person Auswahl auswählen Suche suchen Filter lange Liste Abholort Suchfeld
    Vorschläge, Region
contract:
  component: combobox
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle Combobox, wenn sich die Person an Teile eines Namens erinnert. Bei fünf gut lesbaren Möglichkeiten reicht oft Select. Soll freier Text gelten, brauchst du eine entsprechende Eingabe.

<!-- section: example -->

## Beispiel

Ersetze «Bern» durch «Bahnhof». Prüfe vor dem Bestätigen die Stadt. Das Eintippen schränkt die Liste ein. Erst die Auswahl eines Treffers bestätigt den Ort.

<!-- block: sample-combobox-example -->

<!-- text: related-topics -->

[Select](select.md)  ·  [Input](input.md)

<!-- section: anatomy -->

## Aufbau

Das sichtbare Label benennt das Feld. Zeige vor der Eingabe, dass ein Treffer nötig ist. Die Liste bleibt mit dem Feld verbunden. Gib jeder Zeile genug Höhe, um sie zwischen Bildschirmtastatur und Feld sicher anzutippen.

<!-- section: variants -->

## Varianten

Bei Mehrfachwahl muss jeder übernommene Ort einzeln entfernbar sein. Hier ist genau ein Ort erlaubt. Die erste Liste wartet auf eine Markierung. Die zweite hebt den ersten Treffer automatisch hervor. Nutze das nur, wenn die Reihenfolge verlässlich ist. Bei ähnlichen Ortsnamen ist eine bewusste Auswahl sicherer.

<!-- block: sample-combobox-variants -->

<!-- section: states -->

## Zustände und Interaktion

Kein Treffer ist ein Suchergebnis und kein Ladefehler. Lass den Suchtext korrigierbar. Wenn ein übernommener Ort entfällt, nenne den alten Ort, entferne seine ungültige Bindung und verlange eine neue Bestätigung.

<!-- section: labels -->

## Beschriftung

Zeige bei gleichnamigen Stationen den Ort und die Haltestelle zusammen, etwa «Bern · Bahnhof» und «Basel · Bahnhof». Der Unterschied muss auch in der übernommenen Eingabe stehen.

<!-- section: keyboard -->

## Tastatur und Fokus

Nach «Bahnhof» erreicht Pfeil ab in der ersten Probe Bern und Pfeil auf Zürich. Zwischen letztem und erstem Ort liegt ein Schritt ohne Markierung. In der zweiten Probe ist Bern schon markiert. Pfeil auf wechselt direkt zu Zürich. Enter bestätigt. Escape schliesst die offene Liste. Ist sie zu, löscht Escape hier wie «Leeren» die Wahl. Pos1 und Ende gehören dem Textfeld.

<!-- section: semantics -->

## Semantik und Screenreader

Der Name des Felds bleibt bei jeder Suche gleich. Unterscheide den hervorgehobenen Treffer und die bestätigte Auswahl. Nenne den Ort im Optionsnamen und mache die Rückmeldung zur Auswahl ohne Fokuswechsel zugänglich.

<!-- section: sources -->

## Quellen

Combobox von shadcn/ui. Beide Proben verwenden dieselben sieben Abholorte. Für Screenreader heisst die Schliessaktion hier «Trefferliste schliessen». Sie übernimmt keinen Treffer.
