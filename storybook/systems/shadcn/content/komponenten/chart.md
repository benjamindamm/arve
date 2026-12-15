---
id: shadcn-chart
title: Chart
type: component
role: page
parent: shadcn-komponenten
order: 117
pathMode: flat
summary: Eine Grafik mit klarer Aussage, lesbaren Einzelwerten und nachvollziehbarem Datenstand zusammenstellen.
component: chart
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/chart
catalogue:
  category: data
  description: Eine Grafik mit klarer Aussage, lesbaren Einzelwerten und nachvollziehbarem Datenstand zusammenstellen.
  shape: chart
  keywords: Diagramm Statistik Daten Visualisierung Stand Aktualisierung Messzeitraum Diagrammtyp Tabelle
contract:
  component: chart
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Zeige eine Grafik, wenn ein Vergleich schneller ins Auge fallen soll. Ein einzelner Kontostand braucht oft nur eine Zahl. Für exaktes Nachschlagen genügt eine Tabelle. Bei beiden Aufgaben zusammen gehört die Tabelle direkt zur Grafik.

<!-- section: example -->

## Beispiel

In welchem Monat kamen die meisten Besuche vom Desktop? Suche den höchsten Balken und lies in der Tabelle nach, wie weit der April zurückliegt. Prüfe dann am Lagerbestand weiter unten, welchen Stand du nach einem fehlgeschlagenen Abruf noch verwenden kannst.

<!-- block: sample-chart-example -->

<!-- text: decision-context -->

[Chart Bar](chart-bar.md)  ·  [Chart Line](chart-line.md)  ·  [Table](table.md)  ·  [Datenvisualisierung](../datenvisualisierung/index.md)  ·  [Chart-Paletten](../datenvisualisierung/chart-paletten.md)  ·  [Chart-Typen](../datenvisualisierung/chart-typen.md)  ·  [Zugänglichkeit](../datenvisualisierung/zugaenglichkeit.md)

<!-- section: anatomy -->

## Aufbau

Der Rahmen hält Grafik und Reihen zusammen. Wähle die Form nach der Frage. Balken vergleichen Mengen, Linien zeigen den Verlauf. Stelle Messgrösse und Zeitraum darüber, eine konkrete Beobachtung und die benannten Werte darunter.

<!-- section: variants -->

## Varianten

Halte die Zahl gleichzeitig sichtbarer Reihen so klein, dass man jede von der Legende bis zum Wert verfolgen kann. Trenne sich kreuzende Reihen in gleich skalierte Grafiken. Prüfe bei hellem und dunklem Hintergrund die Konturen, die Schrift und die Zuordnung über Namen oder Linienmuster.

<!-- section: states -->

## Zustände und Interaktion

Fordere den Lagerbestand neu an. Während des Abrufs und nach dem ersten Fehler bleiben die 28 Stück vom 3. April sichtbar. Erst beim erfolgreichen zweiten Abruf wechseln Punkt, Zahl und Abrufzeit gemeinsam. Fehlt ein gültiger Stand, zeige den Fehler mit einem neuen Versuch.

<!-- block: decision-chart -->

<!-- section: labels -->

## Beschriftung

«1. bis 3. April» benennt die Messung. «Abruf 4. April · 09.30 Uhr» bezeichnet die Aktualität. Nenne eine abweichende Zeitzone ausdrücklich. Auf schmalen Flächen dürfen Achsentexte kürzer werden, sofern Einheit und Datum in der Tabelle erhalten bleiben.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht die Monatsgrafik einmal. Pfeil rechts wechselt von Januar zu Februar mit 305 Besuchen. Escape schliesst den Hinweis. Beim Lagerbestand kommt vor der Grafik die Aktion zum Aktualisieren. Der Fokus bleibt beim Abruf auf dieser Aktion. Tippe auf einen Wert für den Hinweis und zum Schliessen in die Tabelle.

<!-- section: semantics -->

## Semantik und Screenreader

Gib der Grafik einen Namen mit Zeitraum. Ein Tipp auf einen Wert darf Details ergänzen. Niemand muss dafür einen schmalen Balken treffen. Die folgende Tabelle hat eine Überschrift und Zeilenköpfe. Melde eine Korrektur einmal mit Tag und neuem Wert.

<!-- section: sources -->

## Quellen

Die shadcn-Bausteine ChartContainer und ChartTooltip arbeiten hier mit Recharts. Die sechs Besuchszahlen stammen aus der Referenz. Lagerbestand, Datenstand und der erste fehlgeschlagene Abruf sind ein lokales Übungsszenario.
