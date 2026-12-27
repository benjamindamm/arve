---
id: shadcn-chart-pie
title: Chart Pie
type: component
role: page
parent: shadcn-komponenten
order: 165
pathMode: flat
summary: Wenige Anteile eines bekannten Ganzen zeigen und zusammengefasste kleine Gruppen nachvollziehbar machen.
component: chart-pie
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/chart-pie
catalogue:
  category: data
  description: Wenige Anteile eines bekannten Ganzen zeigen und zusammengefasste kleine Gruppen nachvollziehbar machen.
  shape: sectors
  keywords: Diagramm Statistik Kreis Anteil Kreisdiagramm Ganzes Ringdiagramm Rundung Weitere
contract:
  component: chart-pie
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle einen Kreis, wenn jede Anmeldung genau einem Kanal zugeordnet ist und alle Kanäle zusammen die 200 Anmeldungen ergeben. Für fast gleiche Anteile, Überschneidungen oder negative Beiträge sind Balken besser geeignet.

<!-- section: example -->

## Beispiel

Über welchen Kanal kommt die Hälfte der Anmeldungen? Beginne oben und lies im Uhrzeigersinn. Die erste Hälfte gehört der Webseite. Die Tabelle zeigt, wie sich die übrigen 100 auf vier weitere Kanäle verteilen.

<!-- block: sample-chart-pie-example -->

<!-- text: related-topics -->

[Chart Bar](chart-bar.md)  ·  [Chart-Typen](../datenvisualisierung/chart-typen.md)

<!-- section: anatomy -->

## Aufbau

Die Fläche eines Segments entspricht seinem Anteil am Ganzen. Nenne die Gesamtzahl beim Titel. Auch ein Ring braucht dieselbe Bezugsgrösse. In seiner Mitte ist Platz für die Summe, sofern sie bei kleiner Breite lesbar bleibt.

<!-- section: variants -->

## Varianten

Bündele kleine Gruppen unter «Weitere», wenn ihre Einzelwerte für die Entscheidung zweitrangig sind. Nenne die Bestandteile. Geht es um den Zugang per Brief, muss der Brief einen eigenen Platz behalten, auch bei nur sechs Anmeldungen.

<!-- block: sample-chart-pie-variants -->

<!-- section: states -->

## Zustände und Interaktion

Fehlt ein Kanal, kläre vor dem Zeichnen, ob die Summe noch vollständig ist. Bei null Anmeldungen gibt es keine Anteile. Zeige den Zeitraum mit «Keine Anmeldungen». Bei einer neuen Erhebung ändern sich Summe, Segmente und Stand gemeinsam.

<!-- section: labels -->

## Beschriftung

Gib neben dem Namen Anzahl und Prozent an. Berechne die Winkel aus den Ausgangswerten. Ergibt die gerundete Anzeige 99 oder 101 Prozent, erkläre die Rundung an der Tabelle. Ändere keine einzelne Zahl zum Ausgleich.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab fokussiert den Kreis. Pfeil rechts wechselt von der Webseite zum Telefon mit 60 Anmeldungen. Pfeil links führt zurück. Escape blendet den Hinweis aus. Die Tabelle darunter folgt derselben Reihenfolge. Tippe auf das Segment für die Zahl und ausserhalb zum Schliessen.

<!-- section: semantics -->

## Semantik und Screenreader

Halte den Start oben und die Leserichtung bei. So lassen sich Segmente auch ohne Farbzuordnung verfolgen. Niemand muss das schmale Segment «Weitere» antippen, um seine Zusammensetzung zu erfahren.

<!-- section: sources -->

## Quellen

Der shadcn-Rahmen enthält ein Recharts-Kreisdiagramm. Die fünf frei gewählten Kanalwerte bleiben in beiden Proben gleich. In der zweiten sind Brief und E-Mail zusammengefasst.
