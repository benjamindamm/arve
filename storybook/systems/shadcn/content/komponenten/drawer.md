---
id: shadcn-drawer
title: Drawer
type: component
role: page
parent: shadcn-komponenten
order: 126
pathMode: flat
summary: Filter vom Rand aus bearbeiten und erst beim Übernehmen auf die Liste anwenden.
component: drawer
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/drawer
catalogue:
  category: navigate
  description: Filter vom Rand aus bearbeiten und erst beim Übernehmen auf die Liste anwenden.
  shape: bottom-panel
  keywords: Ebene Fenster mobil öffnen Wischen Filter
contract:
  component: drawer
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze den Drawer für eine kurze, zusammenhängende Aufgabe am Bildschirmrand. Ein dauerhaft sichtbarer Filter gehört direkt zur Liste. Kritische Datenänderungen brauchen einen geschützten Abschluss.

<!-- section: example -->

## Beispiel

Öffne den Filter bei 28 Aufträgen. Wähle «Nur offene Aufträge». Erst «12 Aufträge anzeigen» aktualisiert die Liste. Nach Abbrechen beginnt der nächste Aufruf wieder beim angewandten Stand.

<!-- block: sample-drawer-example -->

<!-- text: related-topics -->

[Sheet](sheet.md)  ·  [Dialog](dialog.md)

<!-- section: anatomy -->

## Aufbau

Halte Überschrift und Abschluss sichtbar. In der längeren Probe scrollt nur die Liste der Bedingungen. Der Griff markiert, wo sich die Fläche mit dem Finger bewegen lässt.

<!-- section: variants -->

## Varianten

Die Schliessrichtung bestimmt den Rand. down zieht den unteren Drawer nach unten. up, left und right passen zu den anderen Kanten. Links und rechts bleiben physische Richtungen. Eine Zwischenhöhe lohnt sich, wenn unter dem Drawer ein Bezug sichtbar bleiben muss. In der langen Probe ergeben «Diese Woche fällig» und «Noch ohne Termin» null Treffer. Entferne einen davon.

<!-- block: sample-drawer-variants -->

<!-- section: states -->

## Zustände und Interaktion

Wischen zum Schliessen, Escape und Abbrechen verwerfen nur die vorläufigen Filter. Zum Scrollen eine Bewegung innerhalb der Liste beginnen. Den Griff zum Schliessen nutzen. Eine sichtbare Abbruchaktion bietet denselben Weg ohne Geste.

<!-- section: labels -->

## Beschriftung

Das Verb und die Trefferzahl zeigen die Folge. Bei null Treffern darf die Person Bedingungen wieder lösen. Benenne jede Bedingung so, dass ihre ausgewählte Form eindeutig ist.

<!-- section: keyboard -->

## Tastatur und Fokus

Beim kurzen Filter erreicht die Tastatur die erste Option. Bei längerer Einleitung beginnt der Fokus am Titel. Tab führt über die Bedingungen zum Abschluss. Nach Abbruch geht es zurück zu «Filter öffnen».

<!-- section: semantics -->

## Semantik und Screenreader

Der modale Drawer erhält seinen Namen von der Überschrift. Beschrifte die Checkboxen einzeln und halte die Trefferzahl im Namen der Übernahme aktuell.

<!-- section: sources -->

## Quellen

Drawer von shadcn/ui mit Base UI. Die Anwendung trennt vorläufige und angewandte Filter. Die Zahlen stammen aus einer lokalen Liste.
