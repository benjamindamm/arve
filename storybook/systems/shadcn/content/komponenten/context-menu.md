---
id: shadcn-context-menu
title: Context Menu
type: component
role: page
parent: shadcn-komponenten
order: 122
pathMode: flat
summary: Aktionen für ein bestimmtes Objekt per Kontextmenü und sichtbarem Aktionsknopf anbieten.
component: context-menu
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/context-menu
catalogue:
  category: navigate
  description: Aktionen für ein bestimmtes Objekt per Kontextmenü und sichtbarem Aktionsknopf anbieten.
  shape: pointer-menu
  keywords: Menü Rechtsklick Datei langes Drücken
contract:
  component: context-menu
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Das Kontextmenü beschleunigt wiederkehrende Befehle am Objekt. Halte dieselben Befehle über einen sichtbaren Auslöser erreichbar. Niemand sollte auf Rechtsklick oder langes Drücken angewiesen sein.

<!-- section: example -->

## Beispiel

Öffne das Kontextmenü auf dem Quartalsbericht und blende das Raster aus. Unter «Berichtsaktionen» ist dieselbe Einstellung jetzt abgewählt.

<!-- block: sample-context-menu-example -->

<!-- text: related-topics -->

[Dropdown Menu](dropdown-menu.md)

<!-- section: anatomy -->

## Aufbau

Verankere das Menü an der gewählten Stelle und mache den betroffenen Bericht erkennbar. Trenne die endgültige Aktion von häufigen Befehlen. Der sichtbare Zugang gehört direkt zum Bericht.

<!-- section: variants -->

## Varianten

Ein Befehl führt etwas aus, ein Häkchen steht für eine bleibende Einstellung. Bei Leserechten bleiben gesperrte Befehle erkennbar. Die Ansicht lässt sich lokal weiter ändern.

<!-- block: sample-context-menu-variants -->

<!-- section: states -->

## Zustände und Interaktion

Ein Tipp auf «Berichtsaktionen» öffnet dieselben Befehle. Langes Drücken ist unzuverlässig, weil das Menü beim Loslassen wieder schliessen kann. Eine Wischbewegung muss den Aufruf abbrechen. Das Raster wechselt direkt. Löschen öffnet zuerst eine Rückfrage.

<!-- section: labels -->

## Beschriftung

«Bericht löschen …» kündigt den Zwischenschritt an. «Quartalsbericht löschen» benennt in der Rückfrage das konkrete Objekt.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht «Berichtsaktionen», Enter öffnet das Menü. Die Kontextfläche hat keinen Tabstopp. Pfeil ab springt vom letzten zum ersten Eintrag. Auch mit Leserecht erreichen die Pfeile «Speichern» und «Löschen», beide bleiben gesperrt. Escape schliesst das Menü. Bei einem Menü mit Untermenü schliesst Escape zuerst die offene Unterebene. Die Löschfrage startet auf «Abbrechen» und führt bei Abbruch zum Aktionsknopf zurück.

<!-- section: semantics -->

## Semantik und Screenreader

Ein Menüeintrag mit Häkchen braucht einen erkennbaren Auswahlzustand. Der Löschdialog erhält einen eigenen Namen und beginnt bei «Abbrechen».

<!-- section: sources -->

## Quellen

ContextMenu, DropdownMenu und AlertDialog aus shadcn/ui. Beide Menüs nutzen im Beispiel dasselbe Raster und dieselbe Rückfrage.
