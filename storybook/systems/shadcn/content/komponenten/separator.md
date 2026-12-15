---
id: shadcn-separator
title: Separator
type: component
role: page
parent: shadcn-komponenten
order: 149
pathMode: flat
summary: Benachbarte Bereiche trennen, wenn Abstand und Überschriften allein die Gliederung nicht deutlich machen.
component: separator
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/separator
catalogue:
  category: data
  description: Benachbarte Bereiche trennen, wenn Abstand und Überschriften allein die Gliederung nicht deutlich machen.
  shape: content
  keywords: Trennlinie Gruppierung Abstand Gliederung
contract:
  component: separator
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Beginne mit Abstand. Ergänze eine Linie, wenn zwei eng stehende Gruppen sonst ineinanderlaufen. Wiederholte Linien zwischen jeder Angabe erschweren das Erkennen grösserer Zusammenhänge.

<!-- section: example -->

## Beispiel

Welche Angaben gehören allein anhand der Titel zusammen? «Kontakt» und «Versand» erklären die Zuordnung bereits. Die Trennung unterstützt hier nur das schnelle Überfliegen.

<!-- block: sample-separator-example -->

<!-- text: related-topics -->

[Marker](marker.md)  ·  [Abstände und Grössen](../grundlagen/abstaende.md)

<!-- section: anatomy -->

## Aufbau

Positioniere die Linie in der Lücke zwischen den Gruppen. Gleiche Abstände auf beiden Seiten halten sie neutral. Ziehe sie nur über die Breite des gemeinsamen Bereichs.

<!-- section: variants -->

## Varianten

Eine horizontale Linie trennt übereinanderliegende Abschnitte, eine vertikale trennt gleichrangige Angaben in einer Zeile. Beim Umbruch der kompakten Übersicht untereinander entfällt die senkrechte Linie.

<!-- block: sample-separator-variants -->

<!-- section: states -->

## Zustände und Interaktion

Prüfe die Ansicht ohne Farbe und mit grösserer Schrift. Trägt die Linie allein die Unterscheidung, muss sie auf beiden angrenzenden Flächen klar erkennbar bleiben. Ergänze im Zweifel eine Benennung oder mehr Abstand.

<!-- section: labels -->

## Beschriftung

Kontakt und Versand stehen bei ihren Angaben. Trägt die Grenze selbst eine Aussage wie «Ab hier ungelesen», nutze eine beschriftete Markierung.

<!-- section: keyboard -->

## Tastatur und Fokus

Die Linie bleibt beim Tabben und Antippen passiv. Lasse genug Platz zwischen den benachbarten Aktionen. Ein verschiebbarer Trenner braucht eine eigene Bedienung und erkennbare Griffe.

<!-- section: semantics -->

## Semantik und Screenreader

Eine schmückende Linie bleibt für Vorlesesoftware stumm. Drückt sie selbst die inhaltliche Trennung aus, verwende die Rolle separator. Sie gilt als waagrecht. Gib bei einer senkrechten Trennung zusätzlich aria-orientation mit dem Wert vertical an. Prüfe auch ohne Linie die Lesereihenfolge.

<!-- section: sources -->

## Quellen

Separator von shadcn/ui. Die kompakte Zeile blendet die vertikalen Linien beim Wechsel zur Spaltenanordnung aus.
