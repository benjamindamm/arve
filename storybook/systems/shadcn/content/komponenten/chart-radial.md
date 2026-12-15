---
id: shadcn-chart-radial
title: Chart Radial
type: component
role: page
parent: shadcn-komponenten
order: 167
pathMode: flat
summary: Mehrere Werte auf derselben Kreisskala einordnen und einen leeren Ring von einer Messlücke unterscheiden.
component: chart-radial
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/chart-radial
catalogue:
  category: data
  description: Mehrere Werte auf derselben Kreisskala einordnen und einen leeren Ring von einer Messlücke unterscheiden.
  shape: chart
  keywords: Diagramm Statistik Kreis Radialbalken Ringdiagramm Winkel Nullwert Maximum
contract:
  component: chart-radial
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Radialbalken für eine grobe Einordnung gegenüber einem gemeinsamen Maximum. Die Werte müssen sich nicht zum Maximum addieren. Für den Anteil am Ganzen wähle ein Kreisdiagramm, für kleine Abstände Balken an einer gemeinsamen Grundlinie.

<!-- section: example -->

## Beispiel

Wie weit ist das Portal vom Skalenende entfernt? Der äussere Ring zeigt 275 von 300 Anfragen. Es fehlen 25 bis zum vollen Kreis. Die 300 sind eine Skalenobergrenze, kein vereinbartes Ziel.

<!-- block: sample-chart-radial-example -->

<!-- text: related-topics -->

[Chart Bar](chart-bar.md)  ·  [Progress](progress.md)  ·  [Chart Pie](chart-pie.md)

<!-- section: anatomy -->

## Aufbau

Jeder Ring beginnt oben und läuft im Uhrzeigersinn. Lies den Endwinkel. Ein äusserer Bogen ist bei gleichem Wert länger als ein innerer. Der Brief mit 90 Anfragen belegt 30 Prozent seines Kreises.

<!-- section: variants -->

## Varianten

Behalte die Kanäle von aussen nach innen in derselben Reihenfolge. Vergleiche bei knappen Abständen die Zahlen. In der zweiten Probe, bei E-Mail und Telefon mit 200 und 197 Anfragen, ist der Abstand von drei am Bogen kaum zu sehen.

<!-- section: states -->

## Zustände und Interaktion

Null ist ein Messwert. In der Probe markiert der gestrichelte Ring null Anfragen am Schalter. Für Briefe fehlt die Messung. Deshalb entfällt der Ring und die Tabelle zeigt «Nicht erhoben». Steigt ein Wert über 300, passe das Maximum für alle Ringe gemeinsam an.

<!-- block: sample-chart-radial-states -->

<!-- section: labels -->

## Beschriftung

Nenne die Bedeutung des Vollkreises mit der Einheit. Die Zahlen gehören zum Oktober, der Stand zum 1. November. Eine Beschriftung von aussen nach innen hilft besonders bei gleichfarbigen oder sehr dünnen Bögen.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab fokussiert die Grafik. Mit Pfeil rechts geht es vom Portal zur E-Mail mit 200 Anfragen. Escape entfernt den Hinweis. Ein weiterer Schritt nach rechts zeigt in der ersten Grafik das Telefon mit 187. Ein Tipp auf den Ring zeigt den Wert. Schliesse den Hinweis mit einem Tipp in die Tabelle. Dort verdeckt der Finger keinen Ring.

<!-- section: semantics -->

## Semantik und Screenreader

Die folgenden Tabellen ordnen jedem Kanal einen Namen und einen Wert zu. Durch ihre feste Reihenfolge ist der Vergleich auch möglich, wenn sich die schmalen Ringe mit dem Finger schwer treffen lassen.

<!-- section: sources -->

## Quellen

RadialBarChart zeichnet die Ringe im shadcn-Rahmen. Die Kanäle, die Obergrenze 300 und die gestrichelte Spur bei null sind für diese Beispiele gewählt.
