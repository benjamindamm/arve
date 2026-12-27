---
id: shadcn-chart-bar
title: Chart Bar
type: component
role: page
parent: shadcn-komponenten
order: 163
pathMode: flat
summary: Mengen von derselben Nullbasis aus vergleichen und lange Namen in einer Rangfolge lesbar halten.
component: chart-bar
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/chart-bar
catalogue:
  category: data
  description: Mengen von derselben Nullbasis aus vergleichen und lange Namen in einer Rangfolge lesbar halten.
  shape: columns
  keywords: Diagramm Statistik Säule Vergleich Balkendiagramm Rangfolge Nullachse sortieren Kategorien
contract:
  component: chart-bar
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Balken für die Frage «Wie viel mehr?». Monate behalten ihre Reihenfolge. Ungeordnete Kategorien dürfen nach Wert sortiert werden, wenn der Rang zählt. Für die Richtung zwischen vielen Messzeitpunkten eignet sich eine Linie.

<!-- section: example -->

## Beispiel

Vergleiche Mai und Juni. An der Höhe allein ist der Abstand kaum zu erkennen. Die Zahlen an der Kante zeigen 209 und 214 Besuche. Der Unterschied beträgt fünf.

<!-- block: sample-chart-bar-example -->

<!-- text: related-topics -->

[Chart Line](chart-line.md)  ·  [Chart-Typen](../datenvisualisierung/chart-typen.md)  ·  [Chart Tooltip](chart-tooltip.md)

<!-- section: anatomy -->

## Aufbau

Gleich breite Balken beginnen bei null. Lass einen sichtbaren Abstand zur nächsten Kategorie. Negative Werte laufen von der Nullachse in die Gegenrichtung. Eine abgeschnittene Achse würde kleine Abstände vergrössern.

<!-- section: variants -->

## Varianten

Wechsle zu waagrechten Balken, sobald Namen wie «Veranstaltungen» gedreht oder gekürzt werden müssten. Stelle Reihen für den direkten Vergleich nebeneinander. Stapele sie nur, wenn die Summe und ihre Zusammensetzung zählen.

<!-- block: sample-chart-bar-variants -->

<!-- section: states -->

## Zustände und Interaktion

Bei einer Aktualisierung bleiben die Monate an ihrem Platz. In einer Rangliste darf sich die Position ändern. Erhalte die markierte Kategorie über ihren Namen und aktualisiere den Stand. Schreibe eine gemessene Null an die Grundlinie, eine fehlende Zahl als «Nicht erhoben» in die Tabelle.

<!-- section: labels -->

## Beschriftung

Gib an, was gezählt wurde. «Aufrufe nach Thema» und «Desktop-Besuche» bezeichnen verschiedene Grössen. Auf engem Raum haben vollständige Kategorien und die Einheit Vorrang vor zusätzlichen Gitternetzlinien.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab fokussiert die Grafik einmal. Mit Pfeil rechts gelangst du vom Januar zum Februar mit 305 Besuchen, Pfeil links führt zurück. In der Rangliste führt Pfeil abwärts zur nächsten Zeile, Pfeil aufwärts zurück. Escape blendet den Hinweis aus. Ein Tipp auf den Balken öffnet die Werte, ein Tipp daneben schliesst sie.

<!-- section: semantics -->

## Semantik und Screenreader

Die Rangfolge ist auch die Reihenfolge der Tabellenzeilen. Stelle den Wert neben das Balkenende, wenn Platz ist. Das erleichtert den Vergleich auf Touchscreens, auf denen der Finger die Beschriftung überdecken kann.

<!-- section: sources -->

## Quellen

Die Monatsreihe folgt dem Balkenbeispiel von shadcn mit Recharts. Das Jahr und der Abrufzeitpunkt dienen hier der Einordnung. Die Themenrangfolge und ihre Bedienung mit Pfeil aufwärts und abwärts sind lokal ergänzt.
