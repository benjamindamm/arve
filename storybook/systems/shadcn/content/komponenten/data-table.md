---
id: shadcn-data-table
title: Data Table
type: component
role: page
parent: shadcn-komponenten
order: 123
pathMode: flat
summary: Datensätze filtern, sortieren und auswählen, ohne den Umfang einer Sammelaktion aus dem Blick zu verlieren.
component: data-table
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/data-table
catalogue:
  category: data
  description: Datensätze filtern, sortieren und auswählen, ohne den Umfang einer Sammelaktion aus dem Blick zu verlieren.
  shape: selectable-table
  keywords: Zahlung Zahlungen Übersicht Tabelle Filter filtern Suche suchen Auswahl Export sortieren Sammelaktion
contract:
  component: data-table
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle Data Table, wenn jemand mit einzelnen Datensätzen arbeitet oder mehrere gemeinsam verarbeitet. Für eine reine Gegenüberstellung reicht Table. Eine Liste mit wenigen Angaben pro Objekt lässt sich oft leichter als Item lesen.

<!-- section: example -->

## Beispiel

Garten und Ufer sind gewählt. Filtere nach «Garten». Sichtbar ist nur noch ein Treffer. «Export prüfen» muss vor jeder Weitergabe beide Projekte und die Summe von CHF 700 nennen. «Auswahl aufheben» entfernt auch den verborgenen Eintrag.

<!-- block: sample-data-table-example -->

<!-- text: decision-context -->

[Table](table.md)  ·  [Item](item.md)  ·  [Suchen und Filtern](../patterns/suchen-filtern.md)

<!-- section: anatomy -->

## Aufbau

Benenne die Tabelle vor den Daten. Halte Projekt und Betrag als Vergleichspaar sichtbar. Auf schmaler Fläche weichen zusätzliche Angaben zuerst. Eine kurze Information kann sich unter der Zeile öffnen. Umfangreiche Bearbeitung gehört auf die Detailseite.

<!-- section: variants -->

## Varianten

Im zweiten Beispiel sind die Details einzeln verfügbar. Mit der ersten Wahl beginnt die Sammelbearbeitung. Sie sperrt konkurrierende Zeilenaktionen. Die Checkbox im Kopf wählt nur erlaubte Einträge der sichtbaren Seite. «Markt» bleibt wegen der laufenden Prüfung ausgeschlossen.

<!-- block: decision-data-table -->

<!-- section: states -->

## Zustände und Interaktion

Filter ändern die sichtbare Menge, Sortieren die Reihenfolge. Behalte gewählte Datensätze über ihre Kennung. Nenne die gesamte Auswahl, davon weggefilterte und auf anderen Seiten liegende Einträge getrennt. Ein Filter ohne Treffer bietet Zurücksetzen an.

<!-- section: labels -->

## Beschriftung

«Export prüfen» zeigt den vorgesehenen Umfang. «Filter löschen» entfernt die Suche. «Auswahl aufheben» löst die Markierungen. Der Unterschied muss vor dem Antippen klar sein.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab führt durch Filter, Sortierung, Auswahl und Seitenaktionen. Leertaste schaltet den Haken um. Nach dem Sortieren bleibt der Fokus am Spaltentitel. Abstände und Trefferflächen trennen Sortieren und Auswählen auch bei direkter Berührung.

<!-- section: semantics -->

## Semantik und Screenreader

Gib jeder Zeile eine Überschrift und jeder Checkbox einen Projektnamen. Setze die Sortierrichtung am Spaltenkopf. Bei mehreren Kopfzeilen muss jede Zelle ihrem Gruppen- und Spaltentitel zugeordnet sein. Melde Treffer und Auswahl zusammen.

<!-- section: sources -->

## Quellen

Data Table wird aus Table, Checkbox und weiteren shadcn/ui-Bausteinen mit TanStack Table zusammengesetzt. Die Auswahl bleibt hier über Filter und Seiten bestehen. Die Vorschau exportiert keine Datei.
