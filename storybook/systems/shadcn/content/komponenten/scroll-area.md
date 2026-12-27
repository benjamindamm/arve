---
id: shadcn-scroll-area
title: Scroll Area
type: component
role: page
parent: shadcn-komponenten
order: 147
pathMode: flat
summary: Eine begrenzte Inhaltsfläche vollständig erreichen, auch wenn die Scrollleiste verschwindet.
component: scroll-area
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/scroll-area
catalogue:
  category: navigate
  description: Eine begrenzte Inhaltsfläche vollständig erreichen, auch wenn die Scrollleiste verschwindet.
  shape: scroll-track
  keywords: scrollen blättern Überlauf Scrollen Zeitplan
contract:
  component: scroll-area
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Scroll Area für eine eigenständige Liste oder einen Zeitplan, wenn die Umgebung sichtbar bleiben soll. Für längere Lesetexte genügt meist der Seitenscroll. Vermeide zwei ineinanderliegende Flächen mit derselben Scrollrichtung.

<!-- section: example -->

## Beispiel

Suche den ältesten der sieben Einträge im Schulhaus West. Das Datum unter der Fläche zeigt, wie weit die Liste reicht. Am 6. November wurde das Projekt angelegt.

<!-- block: sample-scroll-area-example -->

<!-- text: related-topics -->

[Message Scroller](message-scroller.md)

<!-- section: anatomy -->

## Aufbau

Begrenze den Ausschnitt, ohne die letzte Zeile unerreichbar zu machen. Reserviere genug Rand für Leiste und Fokus. Eine teilweise sichtbare Folgezeile gibt einen zusätzlichen Hinweis auf mehr Inhalt.

<!-- section: variants -->

## Varianten

Die Liste läuft senkrecht. Der Zeitplan behält die räumliche Folge von links nach rechts. Ein angeschnittener Abschnitt und der Hinweis auf die Abnahme zeigen, wo weitere Phasen folgen.

<!-- block: sample-scroll-area-variants -->

<!-- section: states -->

## Zustände und Interaktion

Ist die Position im langen Verlauf wichtig, lass die Leiste möglichst sichtbar. Manche Systeme blenden sie nach der Bedienung aus. Zeige deshalb auch den Umfang, etwa «8 von 24». Beim seitlichen Verschieben des Zeitplans muss eine senkrechte Wischbewegung weiterhin die Seite erreichen.

<!-- section: labels -->

## Beschriftung

Benenne die Liste nach ihrem Inhalt, etwa «Aktivitäten». «Seitlich bis zur Abnahme scrollen» nennt die Richtung und das letzte Ziel.

<!-- section: keyboard -->

## Tastatur und Fokus

Bei Überlauf erreicht Tab den inneren Ausschnitt. Pfeile verschieben den Inhalt, Pos1 und Ende den Anfang oder Schluss einer senkrechten Liste. Tab und Umschalt+Tab verlassen die Fläche, ohne vorher bis zum Rand scrollen zu müssen.

<!-- section: semantics -->

## Semantik und Screenreader

Ein eigenständiger Bereich braucht einen verständlichen Namen und eine sichtbare Fokusmarkierung. Lies den Inhalt in derselben Reihenfolge, in der er auf der Fläche erscheint. Die Leiste selbst ist kein zweiter Lesepfad.

<!-- section: sources -->

## Quellen

ScrollArea aus shadcn/ui mit zusätzlicher horizontaler ScrollBar für den Zeitplan. Die Probe verstärkt den Kontrast des Scrollgriffs und nennt den Umfang der Liste.
