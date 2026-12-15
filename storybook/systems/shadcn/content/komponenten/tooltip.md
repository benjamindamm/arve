---
id: shadcn-tooltip
title: Tooltip
type: component
role: page
parent: shadcn-komponenten
order: 160
pathMode: flat
summary: Eine bereits verständliche Aktion um einen kurzen Hinweis ergänzen.
component: tooltip
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/tooltip
catalogue:
  category: navigate
  description: Eine bereits verständliche Aktion um einen kurzen Hinweis ergänzen.
  shape: dialog
  keywords: Hilfe Hinweis Erklärung Hover Kurzinfo
contract:
  component: tooltip
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Tooltip für eine knappe Ergänzung zu einem fokussierbaren Ziel. Unbekannte Begriffe brauchen eine lesbare Erklärung am Text oder eine gezielt aufrufbare Hilfe. Eine zwingende Bedingung gehört neben die Aktion.

<!-- section: example -->

## Beispiel

Fokussiere «Entwurf speichern». Der Hinweis erklärt die Sichtbarkeit. Der sichtbare Text benennt die Aktion und das aktuelle Projekt bleibt erkennbar.

<!-- block: sample-tooltip-example -->

<!-- text: related-topics -->

[Popover](popover.md)

<!-- section: anatomy -->

## Aufbau

Halte Hinweis und Auslöser nah beieinander. Der Text darf keinen Nachbarknopf verdecken, den jemand im selben Moment braucht. Links und Schaltflächen im Hinweis würden einen eigenen Fokusweg erfordern.

<!-- section: variants -->

## Varianten

Der Hinweis soll ohne Verzögerung mittig 4 px über dem Auslöser erscheinen. Fehlt der Platz, kann er wie hier nach unten ausweichen. Halte den Text auch seitlich im sichtbaren Bereich. Ein einzelnes Symbol eignet sich nur bei vertrauter Bedeutung. Im Zweifel zeigt die Schaltfläche zusätzlich das Verb.

<!-- block: sample-tooltip-variants -->

<!-- section: states -->

## Zustände und Interaktion

Ein Tipp aktiviert den Knopf direkt. Plane keinen ersten Tipp zum Erklären ein. Mit der Maus muss der Hinweis beim Weg vom Knopf in die Hinweisfläche lesbar bleiben.

<!-- section: labels -->

## Beschriftung

Ein Symbolknopf braucht unabhängig vom Hinweis einen verständlichen Namen wie «Entwurf speichern». Die sichtbare Hilfe kann den Ablageort nennen.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab lässt den Fokus am Auslöser. Bei Fokus im Beispiel schliesst Escape den Hinweis. Enter löst danach weiter die Aktion aus. Beim nächsten Tab verschwindet der Hinweis. Bei reinem Hover mit Fokus ausserhalb des eingebetteten Beispiels erreicht Escape die Probe nicht.

<!-- section: semantics -->

## Semantik und Screenreader

Unterscheide den zugänglichen Namen der Aktion von einer ergänzenden Beschreibung. Vermeide doppelte Ansagen desselben Wortlauts.

<!-- section: sources -->

## Quellen

Tooltip und TooltipProvider von shadcn/ui. Beide Speicheraktionen melden das Ergebnis innerhalb der Probe.
