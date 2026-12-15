---
id: shadcn-datenvisualisierung-interaktion-und-kleine-ansichten
title: Interaktion und kleine Ansichten
type: guide
role: page
parent: shadcn-datenvisualisierung
order: 4
pathMode: ancestry
summary: Erhalte auf wenig Platz die wichtigen Werte. Zeige, wie man zwischen Reihen wechselt und einen
  geöffneten Hinweis wieder schliesst.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/datenvisualisierung/interaktion-und-kleine-ansichten
---

<!-- text: data-viz-guide -->

## Welche Angaben bleiben sichtbar?

Auch schmal brauchen Anfang und Ende ein Datum. Markiere die entscheidende Ausnahme und nenne die Einheit. Hier bleibt der Tiefpunkt 75 sichtbar. Den 15. April findet man in der Tabelle. Beim Jahreswechsel braucht der Januar das Jahr.

<!-- block: timeline-width -->

<!-- text: dv-input -->

## Wie lese ich zwei Regionen am selben Tag?

Tippe am 1. Januar auf den linken Balken für Nord, dann auf den rechten für Süd. Der Hinweis wechselt von 65 auf 54 Stück. «Hinweis schliessen» führt zum zuletzt gewählten Balken zurück. Die Angabe links oder rechts in der Legende ergänzt die Farbe.

Mit Tab geht es einmal in die Grafik. Enter hält den Wert fest. Links und rechts wechseln das Datum, oben und unten die Region am selben Tag. Escape schliesst den Hinweis, ohne den gewählten Balken zu wechseln. Der nächste Tab führt aus der Grafik. Bei offenem Hinweis erreicht er zuerst den Schliessknopf.

<!-- block: sample-dataviz-inspect -->

<!-- text: dv-small -->

## Was passiert bei einer Vergrösserung?

Zeige Anfang und Ende des sichtbaren Zeitraums. Bei einer zoombaren Zeitachse führt «Gesamten Zeitraum zeigen» auch ohne Zwei-Finger-Geste zurück. Die Probe oben zeigt bereits den ganzen Zeitraum.

Ein Filter verändert die Auswahl der Daten. Nenne die aktiven Filter, ausgeblendete Reihen und die Gruppierung, etwa Wochen statt Tage. [So bleiben die Zahlen auch ohne Grafik lesbar](zugaenglichkeit.md).

<!-- text: dv-evidence -->

## Geltung und Quellen

Tastenfolge und Tippflächen sind lokale Entscheidungen für zwei Reihen. Die Aprilgrafik und die Lieferung über den Jahreswechsel verwenden getrennte Beispieldaten.

[WAI APG · Tastatur](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) · [Cloudscape · Diagramme](https://cloudscape.design/patterns/general/data-vis/) · [Carbon · Achsen](https://www.carbondesignsystem.com/building-blocks/data-visualization/axes-and-labels)
