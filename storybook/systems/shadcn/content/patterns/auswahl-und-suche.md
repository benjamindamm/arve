---
id: shadcn-auswahl-und-suche
title: Auswahl und Suche
type: pattern
role: page
parent: shadcn-patterns
order: 101
pathMode: ancestry
summary: Vergleiche eine sichtbare, eine kompakte und eine durchsuchbare Auswahl für dieselbe Aufgabe.
authoringSkillMode: inherit
skill: arve-pattern-handbook
skillSource: chapter
path: /systems/shadcn/patterns/auswahl-und-suche
---

<!-- text: aufgabe -->

## Aufgabe

Vergleiche dieselbe Aufgabe in drei Ansichten. Die Zahl der Beispielorte ist kein Grenzwert für die Wahl einer Komponente.

<!-- text: beispiel -->

## Beispiel

Wähle in jeder Ansicht Bern. Suche danach nach Basel und prüfe, was ausgewählt bleibt. Übernimm die neue Wahl erst im letzten Schritt.

```arve-demo
locations
```

<!-- text: regeln -->

## Regeln

Zeige die Möglichkeiten direkt, wenn Menschen sie vergleichen sollen. Nutze eine kompakte Auswahl, wenn Platz knapp ist und die Werte vertraut sind. Eine Suche hilft bei langen Listen mit gut benennbaren Einträgen.

<!-- text: zustaende-und-grenzen -->

## Zustände und Grenzen

Der Suchtext filtert nur. Ein nicht mehr sichtbarer Wert bleibt ausgewählt. Zeige bei null Treffern eine Möglichkeit zum Leeren der Suche. Unterscheide dies von einer leeren Datenquelle oder einem Ladefehler.

- [Weitere Zustände](systemzustaende.md)
