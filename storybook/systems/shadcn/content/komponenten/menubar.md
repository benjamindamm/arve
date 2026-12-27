---
id: shadcn-menubar
title: Menubar
type: component
role: page
parent: shadcn-komponenten
order: 137
pathMode: flat
summary: Häufige Befehle eines Arbeitsbereichs nach Aufgabe in einer Menüleiste ordnen.
component: menubar
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/menubar
catalogue:
  category: navigate
  description: Häufige Befehle eines Arbeitsbereichs nach Aufgabe in einer Menüleiste ordnen.
  shape: menu-bar
  keywords: Navigation Menü Aktion Datei Menüleiste Ansichtsoptionen
contract:
  component: menubar
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze eine Menüleiste für wiederkehrende Arbeit im selben Dokument. Ein Wechsel zwischen Seiten gehört in die Navigation. Bei nur wenigen Befehlen genügt ein Menüknopf.

<!-- section: example -->

## Beispiel

Öffne «Datei» im Monatsbericht. Speichern wirkt sofort. «Bericht löschen …» fragt nach. Unter «Ansicht» lässt sich unabhängig davon die Darstellung anpassen.

<!-- block: sample-menubar-example -->

<!-- text: related-topics -->

[Navigation Menu](navigation-menu.md)  ·  [Dropdown Menu](dropdown-menu.md)

<!-- section: anatomy -->

## Aufbau

Die oberste Reihe benennt Gruppen. Halte die zugehörigen Befehle in jeder Gruppe in stabiler Reihenfolge. Gib dem Finger genug Platz zwischen zwei Auslösern und nutze auf enger Fläche lieber einen sichtbaren Menüknopf.

<!-- section: variants -->

## Varianten

Ein normaler Eintrag ist ein Befehl. Das Raster ist eine unabhängige Option. «Kompakt» und «Komfortabel» schliessen sich gegenseitig aus. Zeige bei Leserechten den Grund für gesperrte Befehle beim Arbeitsbereich.

<!-- block: sample-menubar-variants -->

<!-- section: states -->

## Zustände und Interaktion

Bei wenig Platz passen Speichern, Export, Raster und Dichte in ein einziges Aktionsmenü. Ein Tipp auf den Gruppennamen öffnet das Menü. Das Wechseln der Gruppe führt keinen Befehl aus. Erst ein aktivierter Eintrag ändert Ansicht oder Dokument. Geht es in die Löschfrage, beginnt der Fokus auf «Abbrechen».

<!-- section: labels -->

## Beschriftung

«Datei» fasst Speichern und Exportieren zusammen. Beschrifte die Rückfrage mit dem betroffenen Dokument und kündige sie im Menü an.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht die Leiste. Links und rechts wechseln die Gruppe. Pfeil ab öffnet und springt nach dem letzten Befehl zum ersten. Auch gesperrte Befehle erhalten den Fokus. «e» findet «Exportieren». Rechts öffnet das Untermenü. Innerhalb führt links zurück. In einer gespiegelten Leiste kehren sich diese Richtungen um. Escape bricht ab.

<!-- section: semantics -->

## Semantik und Screenreader

Der zugängliche Name «Monatsbericht bearbeiten» unterscheidet die Menüleiste von der Seitennavigation. Beim Vorlesen soll klar sein, ob das Raster eingeschaltet ist und welche der beiden Dichten gewählt ist.

<!-- section: sources -->

## Quellen

Menubar, DropdownMenu und AlertDialog von shadcn/ui. Die Einteilung nach Datei und Ansicht gilt für diese Aufgabe.
