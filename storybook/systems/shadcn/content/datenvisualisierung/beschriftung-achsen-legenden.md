---
id: shadcn-datenvisualisierung-beschriftung-achsen-legenden
title: Beschriftung, Achsen und Legenden
type: guide
role: page
parent: shadcn-datenvisualisierung
order: 3
pathMode: ancestry
summary: Benenne Messgrösse, Einheit und Zeitraum. Wer einen Wert abliest, muss auch die Grenzen der Messung erkennen.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/datenvisualisierung/beschriftung-achsen-legenden
---

<!-- text: data-viz-guide -->

## Lass Messpausen sichtbar

Markiere beide Ränder der Lücke und lass die Linie dort offen. Ein gemessener Wert von null wäre ein eigener Punkt auf der Achse.

<!-- block: timeline-gap -->

<!-- text: dv-labels -->

## Was darf die Achse runden?

Beim Wechsel von Dezember zu Januar bleibt das Jahr an beiden Rändern stehen. Die Skala zeigt ganze Zehnerschritte. Zum Nachschlagen nennt die Tabelle die gemessenen 79.6 und 96.4 Liter mit einer Nachkommastelle. Der erste Punkt liegt knapp unter 80. Verwende im Detail dieselbe Einheit und Messgenauigkeit.

Die Füllstandsskala zeigt den Ausschnitt von 70 bis 100 Litern. Balken, deren Länge Mengen vergleicht, beginnen dagegen bei null.

<!-- block: sample-dataviz-newyear -->

<!-- text: dv-legend -->

## Was ist bedienbar?

Der blaue Punkt neben «Füllstand» erklärt die Messung. Das beschriftete Kontrollkästchen schaltet die gestrichelte Zielmarke ein und aus. Die Messwerte bleiben dabei unverändert. Beschrifte kurze Reihen direkt. Nutze für vergleichbare Ansichten denselben Massstab. Behalte Einheit, Anfang, Ende, Jahreswechsel und Ränder von Lücken. Dünne zuerst die übrigen Zwischenwerte aus. Ein Tooltip liefert Zusatzwerte. [Einen Messwert aufrufen](interaktion-und-kleine-ansichten.md) · [Chart Tooltip](../komponenten/chart-tooltip.md)

<!-- text: dv-percentage -->

## Wie beschrifte ich eine Änderung in Prozent?

Steigt der Anteil pünktlicher Lieferungen von 40 auf 45 Prozent, beträgt der Abstand 5 Prozentpunkte. Relativ zum Ausgangswert sind es 12,5 Prozent mehr. Schreibe direkt an die Zahl, welchen Vergleich du meinst.

<!-- text: dv-evidence -->

## Geltung und Quellen

Die beiden Messpausen sind unabhängige Beispiele. Die Füllstandsdaten sind auf Zehntelliter gerundet. Die Zielmarke dient der Orientierung.

[Carbon · Achsen und Beschriftungen](https://www.carbondesignsystem.com/building-blocks/data-visualization/axes-and-labels)
