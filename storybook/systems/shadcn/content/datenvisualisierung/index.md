---
id: shadcn-datenvisualisierung
title: Datenvisualisierung
type: overview
role: chapter
parent: shadcn-uebersicht
order: 1
chapterRole: guide
pathMode: flat
summary: Wähle die Darstellung nach der Frage, die jemand mit den Daten beantworten soll.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/datenvisualisierung
presentation:
  key: arve.guide-overview
  version: 1.0.0
---

<!-- text: data-viz-guide -->

## Reicht die Zahl?

Für die Gesamtmenge genügen «48 Anfragen» und der Zeitraum. Vergleiche die Tage, um Spitzen zu erkennen. Wie viele Anfragen kamen am Donnerstag? Die Tabelle gibt den genauen Wert.

<!-- block: sample-dataviz-visits -->

<!-- text: dv-start -->

## Welche Entscheidung steht an?

[Zeitfolge oder Zusammenhang?](charts-einordnen.md) Prüfe, ob eine Verbindung zwischen den Punkten sinnvoll ist. Wähle dann den [Diagrammtyp](chart-typen.md).

[Mehrere Kategorien oder ein Grenzwert?](chart-paletten.md) Lege die Bedeutung der Farben fest. Viele Punkte einer Reihe brauchen nur eine Farbe.

[Eine Messung fehlt?](beschriftung-achsen-legenden.md) Benenne den Zeitraum ohne Beobachtung. Lege fest, wie sich ein Wert auch [ohne Maus abrufen](interaktion-und-kleine-ansichten.md) lässt.

<!-- text: dv-boundary -->

## Was muss ohne Grafik erkennbar sein?

«Am Freitag gingen die meisten Anfragen ein» nennt das Ergebnis. Die Tabelle liefert die Zahlen, mit denen sich die Aussage prüfen lässt. [Aussage und Zahlen auch ohne Grafik aktualisieren](zugaenglichkeit.md). Für die Umsetzung findest du [Chart](../komponenten/chart.md) und [Table](../komponenten/table.md) im Katalog.

<!-- text: dv-evidence -->

## Geltung und Quellen

Lokale Beispieldaten der shadcn-Webreferenz. Die beiden Darstellungen ordnen dieselben 48 Anfragen nach Tag und Kontaktweg.

[USWDS · Datenvisualisierung](https://designsystem.digital.gov/components/data-visualizations/) · [Carbon · Übersicht](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview)
