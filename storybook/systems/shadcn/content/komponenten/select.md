---
id: shadcn-select
title: Select
type: component
role: page
parent: shadcn-komponenten
order: 148
pathMode: flat
summary: Eine bekannte Option aus einer kompakten Liste wählen und den bestätigten Wert erkennen.
component: select
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/select
catalogue:
  category: choose
  description: Eine bekannte Option aus einer gestalteten Liste wählen und den bestätigten Wert erkennen.
  shape: select
  keywords: Land Länder Standort Auswahl auswählen Dropdown Liste Versandart Abholort, Region, Option Auswahlliste
contract:
  component: select
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Verwende Select, wenn die Optionen bekannt sind und sichtbare Einzelantworten zu viel Raum brauchen. Für eine Suche nach Wortteilen nimm Combobox. Zum direkten Preisvergleich zeige die Wahlmöglichkeiten als Radio Group.

<!-- section: example -->

## Beispiel

Öffne die Versandart und bewege die Markierung zu Express. Das Häkchen bleibt bis zur Bestätigung beim bisherigen Wert. Escape lässt die Versandart unverändert.

<!-- block: sample-select-example -->

<!-- text: related-topics -->

[Combobox](combobox.md)  ·  [Native Select](native-select.md)  ·  [Radio Group](radio-group.md)

<!-- section: anatomy -->

## Aufbau

Der Auslöser zeigt Wert oder Aufforderung und einen Pfeil. Die offene Liste braucht Platz für den längsten unterscheidenden Zusatz. Beim Abholort gehört die Stadt direkt zum Bahnhof.

<!-- section: variants -->

## Varianten

Wähle die kompakte Grösse nur bei ausreichender Trefferfläche. Eine Mehrfachwahl zeigt alle bestätigten Kanäle. Verwende sie nur, wenn mehrere Zustellungen gleichzeitig sinnvoll sind. Schreibgeschützt lässt sich ein Wert nachlesen, deaktiviert ist das Feld gesperrt.

<!-- block: sample-select-variants -->

<!-- section: states -->

## Zustände und Interaktion

Aktualisiere die Abholorte. Entfällt die Auswahl, benenne den fehlenden Ort und verlange eine neue Entscheidung. Wähle keinen stillen Ersatz. Ein Tipp in der offenen Liste übernimmt die Option, reines Scrollen behält den bisherigen Wert.

<!-- block: sample-select-states -->

<!-- section: labels -->

## Beschriftung

Gleichnamige Ziele brauchen ihren Kontext auch im geschlossenen Feld. «Bahnhof · Basel» bleibt von «Bahnhof · Bern» unterscheidbar. «Abholort wählen» ist die Aufforderung bei fehlender Auswahl.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht den Auslöser. Enter, Leertaste oder Pfeil öffnen die Liste. Pfeile, Home und End bewegen die Markierung. Tippe mehrere Anfangsbuchstaben rasch hintereinander. Enter bestätigt, Escape schliesst. Bei geschlossener Einfachwahl können Anfangsbuchstaben direkt eine Option übernehmen.

<!-- section: semantics -->

## Semantik und Screenreader

Halte Feldname und ausgewählten Wert gemeinsam zugänglich. Kennzeichne gewählte und gesperrte Optionen. Melde eine entfallene Auswahl am Feld und entferne auch den alten Formularwert.

<!-- section: sources -->

## Quellen

Select von shadcn/ui auf Base UI. Die Erneuerung der Abholorte ist eine lokale Anwendungsentscheidung.
