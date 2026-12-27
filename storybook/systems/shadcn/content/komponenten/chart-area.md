---
id: shadcn-chart-area
title: Chart Area
type: component
role: page
parent: shadcn-komponenten
order: 162
pathMode: flat
summary: Einen Bestand über die Zeit zeigen und die Grösse jedes Messwerts gegenüber null sichtbar machen.
component: chart-area
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/chart-area
catalogue:
  category: data
  description: Einen Bestand über die Zeit zeigen und die Grösse jedes Messwerts gegenüber null sichtbar machen.
  shape: area-plot
  keywords: Diagramm Statistik Zeit Entwicklung Flächendiagramm Zeitreihe Messabstand Prognose Datenlücke
contract:
  component: chart-area
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle die Fläche für einen Verlauf, dessen Höhe über einer gemeinsamen Basis wichtig ist. Eine Linie eignet sich besser für kleine Richtungswechsel oder mehrere sich überlagernde Reihen. Für voneinander unabhängige Monatssummen sind Balken leichter zu vergleichen.

<!-- section: example -->

## Beispiel

Folge der oberen Kante vom März über den April zum Mai. Wie viel fehlt dem Mai noch zum März? In der Tabelle stehen 209 gegenüber 237 Besuchen. Die Füllung ist keine Summe aller Monate.

<!-- block: sample-chart-area-example -->

<!-- text: related-topics -->

[Chart Line](chart-line.md)  ·  [Chart Bar](chart-bar.md)  ·  [Beschriftung, Achsen und Legenden](../datenvisualisierung/beschriftung-achsen-legenden.md)

<!-- section: anatomy -->

## Aufbau

Die untere Kante liegt bei null. Die obere Linie und ihre Punkte tragen die Werte, die helle Füllung unterstützt das Lesen. Lass bei positiven und negativen Werten die Nullachse sichtbar in der Fläche liegen. Beschrifte beide Seiten mit Vorzeichen.

<!-- section: variants -->

## Varianten

Verteile die Messtage nach verstrichener Zeit. Vom 2. bis zum 5. April ist die Strecke dreimal so lang wie vom 1. bis zum 2. April. Zwischen den Punkten zeigt die gerade Kante nur die Verbindung. Ein Sprung zu einem bekannten Zeitpunkt braucht eine Stufe.

<!-- block: sample-chart-area-variants -->

<!-- section: states -->

## Zustände und Interaktion

Am 6. April fehlt eine geplante Messung. Die Füllung endet am 5. und setzt am 8. wieder ein. Ein gemessener Nullwert würde die Basis berühren. Beginne eine Prognose am letzten gemessenen Punkt mit einem eigenen Namen und einer gestrichelten Kante.

<!-- section: labels -->

## Beschriftung

Schreibe die Einheit an die Reihe und den letzten erfassten Tag zum Zeitraum. Der Stand vom 10. April beschreibt den Abruf der bis zum 9. April gemessenen Stückzahlen. Unterbrechungen brauchen auch im Text Anfang und Ende.

<!-- section: keyboard -->

## Tastatur und Fokus

Mit Tab erreichst du die Monatsgrafik. Pfeil rechts zeigt den Februar mit 305 Besuchen, zwei weitere Schritte den April mit 73. Pfeil links geht zurück. Escape blendet den Werthinweis aus. Tippe auf die Fläche für den Monatswert. Ein Tipp in die Tabelle schliesst den Hinweis.

<!-- section: semantics -->

## Semantik und Screenreader

Beschreibe die markante Veränderung und gib den exakten Wert in der benannten Tabelle an. Wer auf einem kleinen Bildschirm die Kante schwer trifft, kann dort auch «Nicht erhoben» lesen. Die Farbe der Füllung trägt keine eigene Bedeutung.

<!-- section: sources -->

## Quellen

Das shadcn-Flächenbeispiel liefert die Besuchszahlen. Für diese Probe verbindet Recharts die Messpunkte geradlinig. Der unregelmässige Bestand illustriert eine zweite, eigens erstellte Datenreihe.
