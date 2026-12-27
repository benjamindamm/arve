---
id: shadcn-chart-tooltip
title: Chart Tooltip
type: component
role: page
parent: shadcn-komponenten
order: 168
pathMode: flat
summary: Am selben Zeitpunkt mehrere Reihen ablesen, ohne dass der Hinweis die einzige Quelle für die Werte ist.
component: chart-tooltip
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/chart-tooltip
catalogue:
  category: data
  description: Am selben Zeitpunkt mehrere Reihen ablesen, ohne dass der Hinweis die einzige Quelle für die Werte ist.
  shape: point-label
  keywords: Diagramm Statistik Details Tooltip Werthinweis Datenpunkt Berührung Legende
contract:
  component: chart-tooltip
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Zeige Details beim Erkunden, wenn dauerhafte Zahlen an jedem Balken zu dicht würden. Eine Warnung, ein wichtiger Grenzwert oder die Kernaussage gehört sichtbar an die Grafik. Ein Werthinweis enthält keine Aktionen.

<!-- section: example -->

## Beispiel

Wechsle vom 15. auf den 16. Juli. In welcher Sportart gab es mehr Teilnahmen? Der Hinweis zeigt beide Werte zum selben Tag. Vergleiche die Differenz mit der Zeile für den 16. Juli in der Tabelle.

<!-- block: sample-chart-tooltip-example -->

<!-- text: related-topics -->

[Tooltip](tooltip.md)  ·  [Beschriftung, Achsen und Legenden](../datenvisualisierung/beschriftung-achsen-legenden.md)  ·  [Interaktion und kleine Ansichten](../datenvisualisierung/interaktion-und-kleine-ansichten.md)

<!-- section: anatomy -->

## Aufbau

Oben stehen Tag und Einheit. Es folgen Laufen und Schwimmen in der Reihenfolge der Legende, unabhängig von der Höhe am jeweiligen Tag. Rechtsbündige Zahlen erleichtern den Vergleich. Eine fehlende Reihe braucht eine ausdrückliche Angabe.

<!-- section: variants -->

## Varianten

Bei ausreichend Platz folgt der Hinweis dem Balken. Bei knapper Breite hält ein fester Platz über der Grafik die Balken frei. Der erste Hinweis markiert die Reihen mit Punkten, der zweite mit Linien. Eine gestrichelte Markierung passt zu einer gestrichelten Referenzreihe.

<!-- block: sample-chart-tooltip-variants -->

<!-- section: states -->

## Zustände und Interaktion

Tippe auf den Balken des 16. Juli und hebe den Finger ab. Die Zahlen bleiben stehen. Ein Tipp auf den Nachbartag ersetzt das Wertepaar. Ein Tipp ausserhalb der Grafik schliesst den Hinweis. Bei einer Aktualisierung müssen Datum und mögliche Messlücken erkennbar bleiben.

<!-- section: labels -->

## Beschriftung

Schreibe «16. Juli · Teilnahmen» über beide Sportarten. Die Einheit gilt für jede Zeile. Bei unterschiedlichen Einheiten gehört sie direkt zum jeweiligen Wert. Nenne den Stand einmal an der Grafik.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab fokussiert die Grafik. Pfeil rechts wechselt vom 15. zum 16. Juli, Pfeil links zurück. Escape blendet den Hinweis ohne Datenwechsel aus. Der nächste Schritt zeigt den neuen Tag. Der Hinweis selbst bekommt keinen eigenen Tabstopp.

<!-- section: semantics -->

## Semantik und Screenreader

Gib der Grafik einen Namen mit Messgrösse und Zeitraum. Die Tabelle «Teilnahmen je Tag» hält alle Werte ohne Berührung oder Maus bereit. Kurze Namen und dieselbe Spaltenfolge helfen beim Wechsel zwischen Grafik und Tabelle.

<!-- section: sources -->

## Quellen

ChartTooltip und ChartTooltipContent stammen aus shadcn. Die Zahlen des Referenzbeispiels werden hier auf eine fiktive Sportwoche übertragen. «Teilnahmen» ist die Einheit dieser Übung. Die Vorlage nennt keine Einheit.
