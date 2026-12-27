---
id: shadcn-navigation-menu
title: Navigation Menu
type: component
role: page
parent: shadcn-komponenten
order: 141
pathMode: flat
summary: Seitenziele so gruppieren, dass der aktuelle Ort auch beim Öffnen eines anderen Bereichs erkennbar bleibt.
component: navigation-menu
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/navigation-menu
catalogue:
  category: navigate
  description: Seitenziele so gruppieren, dass der aktuelle Ort auch beim Öffnen eines anderen Bereichs erkennbar bleibt.
  shape: navigation-bar
  keywords: Navigation Menü Seiten Hauptnavigation Seitenziele
contract:
  component: navigation-menu
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Navigation Menu für die Hauptwege einer Website. Ein Dropdown Menu enthält vorwiegend Befehle. Eine Menubar ordnet Werkzeuge eines Arbeitsbereichs. Tabs wechseln den Inhalt innerhalb derselben Seite.

<!-- section: example -->

## Beispiel

Öffne «Berichte». Du bist weiterhin in der Übersicht. Erst «Kostenbericht» führt zum Betrag. Öffne die Gruppe nochmals und prüfe, welches Ziel jetzt markiert ist.

<!-- block: sample-navigation-menu-example -->

<!-- text: decision-context -->

[Dropdown Menu](dropdown-menu.md)  ·  [Menubar](menubar.md)  ·  [Tabs](tabs.md)

<!-- section: anatomy -->

## Aufbau

Halte häufige Einzelziele direkt sichtbar. Ein Gruppenname wie «Berichte» öffnet die zugehörigen Links. Begrenze den Abstand zur aufgeklappten Fläche, damit der Zeiger sie ohne ungewolltes Schliessen erreicht.

<!-- section: variants -->

## Varianten

Wenn Titel oder Trefferflächen nicht mehr nebeneinander passen, sammle dieselben Ziele unter «Bereich wählen». Die kompakte Probe enthält auch die Übersicht. Wähle in beiden Proben denselben Bericht. Titel und Betrag müssen übereinstimmen. Der aktuelle Link ist beim Wiederöffnen sichtbar.

<!-- block: decision-navigation-menu -->

<!-- section: states -->

## Zustände und Interaktion

Unterscheide geöffnete Gruppe, fokussierten Link und aktuelle Seite. Ein Tipp öffnet die Gruppe ohne Hover. Nach der Zielwahl muss sie geschlossen bleiben, auch wenn der Mauszeiger noch auf «Berichte» steht. Escape und ein Tipp ausserhalb schliessen sie ohne Zielwechsel.

<!-- section: labels -->

## Beschriftung

«Umsatzbericht» und «Kostenbericht» sagen mehr als zwei Links mit «Anzeigen». Übernimm die Namen der Zielseiten. Verwende «Hauptnavigation» für die Leiste und «Seitenpfad» für die Hierarchie.

<!-- section: keyboard -->

## Tastatur und Fokus

Mit Tab erreichst du die Navigation. Bei mehreren Öffnern wechseln links und rechts den Fokus. Pfeil ab öffnet die Gruppe, Tab führt zu den Links. Nach Escape bleibt der bisherige Inhalt. Eine Zielwahl führt hier zur neuen Überschrift.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne den Navigationsbereich. Verknüpfe den Öffnungszustand mit dem Auslöser und kennzeichne genau den gewählten Link mit aria-current. Das Hervorheben einer Gruppe allein beschreibt das Ziel zu ungenau.

<!-- section: sources -->

## Quellen

NavigationMenu von shadcn/ui. Die beiden Proben verwenden dieselben drei lokalen Linkziele. Die Anordnung richtet sich nach dem Platz für die Namen.
