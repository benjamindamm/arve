---
id: shadcn-datenvisualisierung-charts-einordnen
title: Charts einordnen
type: guide
role: page
parent: shadcn-datenvisualisierung
order: 0
pathMode: ancestry
summary: Prüfe zuerst, wofür ein Punkt steht und welche Werte du vergleichen willst. Welche Form zeigt den
  Unterschied? Wie dicht liegen die Werte? Welche Farben haben bereits eine Bedeutung?
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/datenvisualisierung/charts-einordnen
---

<!-- text: dv-visits -->

## Reicht die Zahl?

Für die Gesamtmenge genügen «48 Anfragen» und der Zeitraum. Vergleiche die Tage, um Spitzen zu erkennen. Wie viele Anfragen kamen am Donnerstag? Die Tabelle gibt den genauen Wert.

<!-- block: sample-dataviz-visits -->

<!-- text: dv-boundary -->

## Was muss ohne Grafik erkennbar sein?

«Am Freitag gingen die meisten Anfragen ein» nennt das Ergebnis. Die Tabelle liefert die Zahlen, mit denen sich die Aussage prüfen lässt. [Aussage und Zahlen auch ohne Grafik aktualisieren](zugaenglichkeit.md). Für die Umsetzung findest du [Chart](../komponenten/chart.md) und [Table](../komponenten/table.md) im Katalog.

<!-- text: data-viz-guide -->

## Darf ich die Punkte verbinden?

Im ersten Diagramm folgt ein Tag auf den anderen. Die Linie macht den Verlauf lesbar. In der zweiten Grafik ist jeder Punkt eine Bestellung. Zwei Bestellungen mit derselben Artikelzahl können verschiedene Beträge haben. Eine Linie würde eine Reihenfolge erfinden.

<!-- block: sample-dataviz-orders -->

<!-- text: dv-visual-flows -->

## Welche Werte gehören zusammen?

Einzahlungen von 4’000 CHF und Auszahlungen von 2’500 CHF ergeben einen Saldo von +1’500 CHF. Die Ausgaben liegen 200 CHF unter dem Budget von 2’700 CHF. Auf die Miete entfallen 1’500 CHF, auf Sonstiges 950 CHF und auf Gebühren 50 CHF. Die gestrichelte Linie markiert die Grenze. Rot zeigt die Richtung der Ausgaben und ist hier keine Fehlermeldung.

<!-- text: dv-visual-density -->

## Brauchen mehr Punkte eine weitere Farbe?

Beide Linien stehen für je eine Reihe. Zusätzliche Messungen erhöhen die Dichte. Stationen einer geordneten Skala haben eine Rangfolge. Kanäle wie Telefon oder Post sind gleichrangig. Eine neue Farbe hilft erst, wenn sie weitere Reihen oder Kategorien unterscheidbar macht.

<!-- text: dv-archetypes -->

## Welche Bedeutung hat deine Reihe?

Entscheide nach der Rolle im Vergleich. Eine gestrichelte Linie zeigt zum Beispiel das Ziel von 60 Minuten. Auf der Differenzskala liegt das Ziel bei null. Bei 55 Minuten beträgt die Abweichung −5 Minuten. Ob das gut ist, hängt davon ab, ob 60 die Mindestdauer oder die Obergrenze ist.

<!-- text: dv-archetype-neutral -->

## Eine Reihe

Verwende für den Verlauf eine gleichbleibende Farbe. Die Steigung gibt die Richtung an. Ist Blau im Diagramm für Auswahl reserviert, prüfe Violett oder Dunkelgrau. Eine gestrichelte Linie kann den Vorjahreswert ergänzen.

<!-- text: dv-archetype-categories -->

## Mehrere Kategorien

Gleichrangige Kategorien brauchen unterscheidbare Kennzeichen. Beginne mit Blau, Violett und Dunkelgrau. Gehen die Farben aus, beschrifte die Reihen direkt oder teile sie auf. Eine neue Kategorie erhält keine bereits vergebene Farbe ohne weiteres Merkmal.

<!-- text: dv-archetype-flows -->

## Ein- und Auszahlungen

Hier tragen Grün und Plus den Zufluss, Rot und Minus den Abfluss. Eine neue Ausgabe gehört zur roten Seite. Der Saldo ist ein Ergebnis. Er erscheint als Zahl, damit ihn niemand als weiteren Geldfluss liest.

<!-- text: dv-archetype-parts -->

## Anteile eines Ganzen

Jeder Eintrag zählt genau einmal zum Total. Halte die Kategorienfarben stabil. Bei vielen kleinen Anteilen sind getrennte Balken besser lesbar. Einzahlungen und Auszahlungen sind Gegenrichtungen und ergeben keine gemeinsame Torte.

<!-- text: dv-archetype-deviation -->

## Abweichung von einem Ziel

Benenne zuerst die Mitte. Bei einem Ziel von 60 Minuten liegt ein Wert von 55 fünf Minuten darunter. Auf der Differenzskala ist das −5, die Mitte ist null. Violett und Blau unterscheiden die Seiten. Eine Bewertung braucht eine fachliche Regel.

<!-- text: dv-archetype-threshold -->

## Wert mit Grenze

Zeige die Messung neutral und die Grenze grau gestrichelt. Erst eine vereinbarte Schwelle erlaubt «überschritten». Gib die Folge als Text an und reserviere Warnfarben für diesen Zustand.

<!-- text: dv-start -->

## Welche Entscheidung steht an?

Zeitfolge oder Zusammenhang? Prüfe, ob eine Verbindung zwischen den Punkten sinnvoll ist. Wähle dann den [Diagrammtyp](chart-typen.md).

[Mehrere Kategorien oder ein Grenzwert?](chart-paletten.md) Lege die Bedeutung der Farben fest. Viele Punkte einer Reihe brauchen nur eine Farbe.

[Eine Messung fehlt?](beschriftung-achsen-legenden.md) Benenne den Zeitraum ohne Beobachtung. Lege fest, wie sich ein Wert auch [ohne Maus abrufen](interaktion-und-kleine-ansichten.md) lässt.

<!-- text: dv-next -->

## Vom Vergleich zum Entwurf

Lege [Farbe und Kennzeichen](chart-paletten.md) für alle zugehörigen Ansichten fest. Prüfe anschliessend, ob [Linien, Punkte oder Flächen](chart-typen.md) die Frage am klarsten beantworten.

<!-- text: dv-evidence -->

## Geltung und Quellen

Lokale Beispieldaten der shadcn-Webreferenz. Die beiden Darstellungen ordnen dieselben 48 Anfragen nach Tag und Kontaktweg.

Die Rollen sind eine lokale Ordnung der shadcn-Referenz. Monatsrechnung und Bestellungen sind voneinander unabhängige Beispieldaten.

[Carbon: Diagrammformen](https://www.carbondesignsystem.com/building-blocks/data-visualization/simple-charts), [Carbon: Farbpaletten](https://www.carbondesignsystem.com/building-blocks/data-visualization/color-palettes)
