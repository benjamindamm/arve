---
id: shadcn-kbd
title: Kbd
type: component
role: page
parent: shadcn-komponenten
order: 134
pathMode: flat
summary: Eine Tastenkombination oder Tastenfolge zeigen, die für die aktuelle Aufgabe funktioniert.
component: kbd
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/kbd
catalogue:
  category: write
  description: Eine Tastenkombination oder Tastenfolge zeigen, die für die aktuelle Aufgabe funktioniert.
  shape: button
  keywords: Tastatur Shortcut Tastenkürzel Taste Kürzel Tastenkombination Folge
contract:
  component: kbd
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Kbd als Lesehilfe zu einer verfügbaren Aktion. Der Hinweis ersetzt weder einen sichtbaren Button noch eine Erklärung des Ergebnisses. Status und Anzahl gehören in eine Kennzeichnung wie Badge.

<!-- section: example -->

## Beispiel

Gib zuerst einen Berichtstitel ein. Drücke im Eingabefeld Strg und Enter gleichzeitig, auf dem Mac die Befehlstaste und Enter. «Titel übernehmen» führt zum selben Ergebnis.

<!-- block: sample-kbd-example -->

<!-- text: related-topics -->

[Button](button.md)  ·  [Badge](badge.md)

<!-- section: anatomy -->

## Aufbau

Eine Tastenkappe steht für eine Taste. Das Plus innerhalb einer Gruppe bedeutet gleichzeitig drücken. Das Wort «dann» trennt aufeinanderfolgende Schritte. Halte Kombinationen beim Umbruch zusammen.

<!-- section: variants -->

## Varianten

Vergleiche den direkten Kurzbefehl mit der Folge Tab, dann Enter. Diese Folge nutzt die normale Fokusreihenfolge und funktioniert auch ohne eigenen Kurzbefehl.

<!-- block: sample-kbd-variants -->

<!-- section: states -->

## Zustände und Interaktion

Binde das Kürzel nur im angegebenen Bereich. Überlasse Adressleiste, Tabwechsel und Systemkürzel dem Browser oder Betriebssystem. Während einer laufenden Zeicheneingabe darf die Bestätigung kein halbfertiges Wort übernehmen.

<!-- section: labels -->

## Beschriftung

Richte Symbole und Tastennamen nach der Plattform aus. Nenne bei schwer verständlichen Symbolen zusätzlich den Tastennamen. Bei Touch bleibt der ausgeschriebene Befehl das direkte Ziel.

<!-- section: keyboard -->

## Tastatur und Fokus

Der Hinweis erhält keinen Fokus. Im zweiten Beispiel bewegt Tab den Fokus vom Feld zum Knopf. Erst Enter übernimmt den Titel. Der direkte Kurzbefehl lässt den Fokus im Feld.

<!-- section: semantics -->

## Semantik und Screenreader

Verwende kbd für die Bezeichnung der Taste. Erhalte eine eindeutige Lesereihenfolge und halte die Aktion auch ohne das Lesen des Kürzels auffindbar.

<!-- section: sources -->

## Quellen

Kbd und KbdGroup aus shadcn/ui. Die Tastenkappen stellen nur die Hinweise dar. Die Anwendung verarbeitet die Kombination im Feld. Die Probe hebt den Textkontrast auf den Tastenkappen an.
