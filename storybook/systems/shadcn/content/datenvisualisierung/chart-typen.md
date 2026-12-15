---
id: shadcn-datenvisualisierung-chart-typen
title: Chart-Typen
type: guide
role: page
parent: shadcn-datenvisualisierung
order: 2
pathMode: ancestry
summary: Trenne die Frage nach einzelnen Kategorien von der Frage nach einer Verteilung. Dieselben sechs
  Lieferungen beantworten beides.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/datenvisualisierung/chart-typen
---

<!-- text: data-viz-guide -->

## Gebiete oder Zeitintervalle?

Für Nord und Süd stehen [getrennte Balken](../komponenten/chart-bar.md). Beim Histogramm schliessen die Gruppen direkt aneinander an. Die Breite steht für ein Intervall von zehn Minuten. Bei ganzen Minuten gehört die 10 schon zur zweiten Gruppe.

<!-- block: sample-dataviz-delivery -->

<!-- text: dv-type-bars -->

## Wann ist die Punktwolke besser?

Zu jeder Lieferung gehört ein Paar aus Strecke und Dauer. Die Punkte zeigen, wie sich kurze und lange Strecken verteilen. Ihre zeitliche Reihenfolge ist hier bedeutungslos. Aus einem Zusammenhang allein folgt keine Ursache.

<!-- block: sample-dataviz-distance -->

<!-- text: dv-centre -->

## Reicht die mittlere Dauer?

An beiden Tagen beträgt der Mittelwert 16 Minuten. Wer die Verlässlichkeit einer Lieferzeit beurteilt, braucht auch die Streuung. Die Spannweite ist der Abstand zwischen schnellster und langsamster Fahrt. Sortiere die sechs Zeiten. Der Durchschnitt der beiden mittleren ist hier der Median. Eine einzelne extrem lange Fahrt zieht den Mittelwert nach oben, der Median beschreibt dann oft die typische Dauer besser.

Am Dienstag dauerten zwei Fahrten je 16 Minuten. Die Punkte stehen übereinander, damit beide sichtbar bleiben. Lies die Dauer an der waagrechten Achse ab.

<!-- block: sample-dataviz-spread -->

<!-- text: dv-type-line -->

## Zeit, Bestand oder Ziel?

Eine [Linie](../komponenten/chart-line.md) verbindet Messungen in zeitlicher Reihenfolge. Eine [Fläche](../komponenten/chart-area.md) hebt die Menge über der Basis hervor. Verdecken sich Flächen, trenne sie in gleich skalierte Ansichten. Nutze für eine Grenze eine beschriftete Linie und für einen erlaubten Bereich ein Band. Lasse [Messpausen](beschriftung-achsen-legenden.md) offen.

<!-- text: dv-type-parts -->

## Anteile oder Zu- und Abflüsse?

Bei wenigen Teilen eines bekannten Ganzen ist ein [Kreis](../komponenten/chart-pie.md) möglich. Für ähnlich grosse Anteile vergleiche Balken mit derselben Nullbasis. Gruppiere Balken nebeneinander, wenn es auf den direkten Vergleich ankommt. Ein Stapel zeigt Teile und Summe. Ein 100-Prozent-Stapel zeigt nur die Verhältnisse.

Zeige Einzahlungen als Säulen oberhalb und Auszahlungen unterhalb derselben Nulllinie. Schreibe das Ergebnis separat dazu. [Monatsrechnung mit positiven und negativen Beiträgen](charts-einordnen.md#abschnitt-welche-werte-gehoren-zusammen).

<!-- text: dv-evidence -->

## Geltung und Quellen

Histogramm, Punktwolke und Verteilungsvergleich sind lokale Studien im Diagrammrahmen. Der Katalog weist sie nicht als eigenständige Komponenten aus. Die verlinkten Formen sind dokumentierte Komponenten.

[Carbon · Diagrammformen](https://www.carbondesignsystem.com/building-blocks/data-visualization/simple-charts) · [Chart im Katalog](../komponenten/chart.md)
