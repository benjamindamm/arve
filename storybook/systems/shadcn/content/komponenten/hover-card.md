---
id: shadcn-hover-card
title: Hover Card
type: component
role: page
parent: shadcn-komponenten
order: 130
pathMode: flat
summary: Ein verlinktes Ziel kurz vorstellen, ohne den Weg dorthin zu ändern.
component: hover-card
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/hover-card
catalogue:
  category: navigate
  description: Ein verlinktes Ziel kurz vorstellen, ohne den Weg dorthin zu ändern.
  shape: link-preview
  keywords: Vorschau Profil Details Zusatzinformation Linkziel
contract:
  component: hover-card
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Hover Card für einen entbehrlichen Vorgeschmack auf ein Linkziel. Wenn Rolle oder Zuständigkeit schon für die Entscheidung nötig sind, zeige sie direkt. Interaktive Zusatzaktionen gehören in ein Popover.

<!-- section: example -->

## Beispiel

Fokussiere Nora Keller oder halte den Zeiger auf dem Namen. Die Vorschau zeigt ihre Rolle. Enter oder ein Tipp führt im Beispiel zum vollständigen Profil mit Team und Aufgabe.

<!-- block: sample-hover-card-example -->

<!-- text: related-topics -->

[Tooltip](tooltip.md)  ·  [Popover](popover.md)

<!-- section: anatomy -->

## Aufbau

Ein echter Link trägt den Namen. Die Karte gehört zum Link und enthält nur kurze, passive Angaben. Halte die Strecke zwischen Link und Karte klein genug, um mit dem Zeiger hinüberfahren zu können.

<!-- section: variants -->

## Varianten

Unter dem Namen ist der übliche Ausgangspunkt. Weiche nach oben oder zur Seite aus, wenn der nächste Eintrag verdeckt würde. Im direkten Vergleich bleibt Leas Rolle auch ohne Vorschau sichtbar.

<!-- block: sample-hover-card-variants -->

<!-- section: states -->

## Zustände und Interaktion

Halte die Vorschau beim Weg vom Namen zur Karte offen. «Projektleitung» lässt sich dann mit dem Zeiger markieren. Beim Verlassen schliesst die Karte. Auf Touch öffnet der erste Tipp das Profil.

<!-- section: labels -->

## Beschriftung

Der Link heisst wie die Person. Eine Rolle allein ist bei mehreren Personen kein eindeutiger Linktext.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht den Namen. Enter öffnet das Profil, von dort führt der Rückweg zum Namen. Die Karte braucht keinen eigenen Tabstopp. Escape schliesst sie, wenn der Fokus im Beispiel liegt. Bei reinem Hover aus dem Handbuch erreicht die Taste das eingebettete Beispiel nicht.

<!-- section: semantics -->

## Semantik und Screenreader

Der Link bleibt als Link erkennbar. Halte Zusatzwissen im Ziel vollständig lesbar, auch wenn eine Vorlesefunktion die Vorschau übergeht.

<!-- section: sources -->

## Quellen

HoverCard von shadcn/ui mit PreviewCard aus Base UI. Das Beispiel verwendet ein lokales Sprungziel.
