---
id: shadcn-datenvisualisierung-chart-paletten
title: Chart-Paletten
type: guide
role: page
parent: shadcn-datenvisualisierung
order: 1
pathMode: ancestry
summary: Verwende eine Farbe für dieselbe Bedeutung. Lege bei jeder Reihe fest, woran sie zusätzlich zur Farbe
  erkennbar ist.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/datenvisualisierung/chart-paletten
---

<!-- text: data-viz-guide -->

## Was soll die Farbe zeigen?

Die sechs Beispiele verwenden die [Grundpalette](../grundlagen/farben.md) auf Weiss. Für eine Kategorie entscheidet die Identität, für eine geordnete Grösse die Rangfolge. Eine Abweichung braucht einen benannten Bezug.

<!-- text: dv-palette-single -->

## Eine Reihe

Eine Farbe hält den Verlauf zusammen. Die Zahl der Messpunkte ändert daran nichts.

Grundpalette: blue.70 (#21618C).

<!-- text: dv-palette-categorical -->

## Kategorien unterscheiden

Blau, Violett und Dunkelgrau als Ausgangspunkt. Jede Kategorie behält ihre Farbe; bereits belegte Bedeutungen aussparen.

Grundpalette: blue.70 (#21618C) · purple.70 (#633974) · neutral.70 (#525252).

<!-- block: legend-order -->

<!-- text: dv-palette-sequential -->

## Niedrige bis hohe Werte

Helligkeitsstufen zeigen eine geordnete Grösse. Sie sind keine Palette für beliebige Kategorien.

Grundpalette: blue.20 (#DCEDF9) · blue.40 (#85C1E9) · blue.50 (#3498DB) · blue.70 (#21618C) · blue.90 (#0F2B3D).

<!-- block: sample-dataviz-light -->

<!-- text: dv-light-check -->

## Was ändert sich auf dunkler Fläche?

Auf Weiss hat Blau 90 gegenüber dem Hintergrund ein Kontrastverhältnis von 14,65 zu 1. Blau 20 erreicht nur 1,20 zu 1. Auf Neutral 100 ist es umgekehrt. Blau 20 erreicht 14,96 zu 1 und Blau 90 nur 1,22 zu 1. Daher haben die Balken kontrastierende Konturen und direkte Werte.

Die dunkle Zuordnung ist eine Prüfvariante. Sie gilt nur für die geordnete Skala. Eine Kategorie wie «Telefon» wechselt beim Wechsel des Hintergrunds nicht ihre Bedeutung.

<!-- text: dv-palette-diverging -->

## Unter oder über einem Bezug

Bezugspunkt null: −20 liegt darunter, +30 darüber. Violett/Blau bedeuten hier unterhalb/oberhalb, nicht schlecht/gut.

Grundpalette: purple.70 (#633974) · purple.40 (#C39BD3) · neutral.20 (#F5F5F5) · blue.40 (#85C1E9) · blue.70 (#21618C).

<!-- text: dv-palette-semantic -->

## Einen Zustand erkennen

Grenze 60: Der Wert 35 liegt innerhalb, 75 darüber. Text und Zeichen ergänzen die Farbe.

Grundpalette: green.70 (#196F3D) · red.70 (#943126).

<!-- text: dv-palette-reference -->

## Zusätzlich: Wert und Referenz

Die Hauptreihe steht vorn; Ziel oder Vorperiode bleiben als beschriftete, gestrichelte Referenz sichtbar.

Grundpalette: blue.70 (#21618C) · neutral.70 (#525252).

<!-- block: sample-dataviz-conflict -->

<!-- text: dv-conflicts -->

## Wenn eine Farbe bereits belegt ist

Bei Ein- und Auszahlungen stehen Rot und Grün für die Richtung. Zeige eine neue Gebühr mit den übrigen Ausgaben. Ist die Marke selbst rot oder grün, kann sie im Seitenrahmen stehen. Für einen neutralen Messwert eignet sich Blau.

Ein blauer Button ausserhalb der Grafik belegt keine Datenfarbe. Steht Blau innerhalb der Grafik schon für Auswahl, prüfe, ob Violett oder Dunkelgrau für den Messwert noch frei sind. Halte Amber für Warnungen frei, wo es diese Rolle schon hat. Wenn keine freie Farbe lesbar ist, teile die Grafik oder beschrifte die Reihen direkt.

<!-- text: dv-form-choice -->

## Wo reicht ein Farbfeld als Prüfung nicht aus?

Teste dünne Linien und kleine Punkte in ihrer tatsächlichen Grösse. Helle Füllungen brauchen auf Weiss oft eine Kontur. Vergleiche benachbarte Segmente auch in Graustufen. Bei überlagerten Flächen können Mischfarben eine zusätzliche Kategorie vortäuschen. Trenne dann die Flächen oder nutze Linien.

<!-- text: dv-links -->

## Im Einsatz prüfen

[Monatsrechnung mit Budget](charts-einordnen.md#abschnitt-welche-werte-gehoren-zusammen) · [Farbwerte und Kontraste](../grundlagen/farben.md) · [Datenalternative](zugaenglichkeit.md)

<!-- text: dv-evidence -->

## Geltung und Quellen

Berechnet wurden die ungemischten Farbwerte der Grundpalette gegen Weiss und Neutral 100 (#171717). Die vier Verhältnisse betreffen die beiden Endstufen. Sie belegen keine allgemeine Eignung für feine Linien, angrenzende Flächen oder ein dunkles Theme.

[Carbon · Farbskalen](https://www.carbondesignsystem.com/building-blocks/data-visualization/color-palettes) · [Cloudscape · Zuordnung über Ansichten](https://cloudscape.design/foundation/visual-foundation/data-vis-colors/) · [Atlassian · Datenfarben](https://atlassian.design/foundations/color/data-visualization-color/)
