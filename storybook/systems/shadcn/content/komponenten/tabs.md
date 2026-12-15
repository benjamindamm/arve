---
id: shadcn-tabs
title: Tabs
type: component
role: page
parent: shadcn-komponenten
order: 156
pathMode: flat
summary: Zusammengehörige Ansichten eines Berichts wechseln und Fokus von Auswahl unterscheiden.
component: tabs
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/tabs
catalogue:
  category: navigate
  description: Zusammengehörige Ansichten eines Berichts wechseln und Fokus von Auswahl unterscheiden.
  shape: menu
  keywords: Navigation Reiter Register Registerkarte Ansicht wechseln
contract:
  component: tabs
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Tabs für wenige gleichrangige Ansichten desselben Gegenstands. Soll der Inhalt direkt vergleichbar bleiben, zeige die Angaben nebeneinander. Mehrere gleichzeitig offene Erklärungen passen in ein Accordion.

<!-- section: example -->

## Beispiel

Fokussiere die Übersicht und drücke Pfeil rechts. «Einzelheiten» hat jetzt den Fokus, die Übersicht bleibt sichtbar. Erst Enter zeigt die Aufteilung der 24 abgeschlossenen Aufträge.

<!-- block: sample-tabs-example -->

<!-- text: related-topics -->

[Accordion](accordion.md)

<!-- section: anatomy -->

## Aufbau

Halte die Leiste unmittelbar am Inhalt. Jede Registerkarte steuert genau einen Bereich. Bei wenig Platz müssen auch weiter rechts liegende Reiter erkennbar und per Tipp erreichbar bleiben. Schiebe den fokussierten Reiter beim Bewegen in den sichtbaren Ausschnitt.

<!-- section: variants -->

## Varianten

Vergleiche zuerst die gefüllten Reiter. In der ersten Probe bestätigt Enter die Auswahl. In der zweiten wechselt der Inhalt beim Fokussieren. Darunter steht derselbe sofortige Wechsel mit einer Linie. Wähle die Darstellung unabhängig davon, wie schnell der neue Inhalt verfügbar ist.

<!-- block: sample-tabs-variants -->

<!-- section: states -->

## Zustände und Interaktion

Aktiviere beim Fokussieren nur, wenn der neue Inhalt sofort bereitsteht. Bei Ladezeit ist die ausdrückliche Bestätigung günstiger. Ein Tipp auf einen verfügbaren Reiter aktiviert ihn direkt. Bewahre ungespeicherte Eingaben vor dem Wechsel, auch wenn der verborgene Inhalt neu aufgebaut wird.

<!-- section: labels -->

## Beschriftung

«Übersicht» und «Einzelheiten» benennen den Inhalt. Der Titel «Monatsbericht · Aufträge» gibt beiden den gemeinsamen Bezug. Benenne die Leiste auch für die Vorlesefunktion.

<!-- section: keyboard -->

## Tastatur und Fokus

Links und rechts bewegen den Fokus, Pos1 und Ende erreichen die äusseren Reiter. Tab führt danach zum Inhalt, auch wenn er nur aus Text besteht. Der Export reicht eine senkrechte Anordnung nicht an die Tastensteuerung weiter. Verwende ihn waagrecht.

<!-- section: semantics -->

## Semantik und Screenreader

Der ausgewählte Reiter ist mit dem sichtbaren Panel verknüpft. Verborgene Panels dürfen keine erreichbaren Aktionen enthalten. Wird ein optionaler Reiter entfernt, plane den nächsten verfügbaren Nachbarn als Fokusziel.

<!-- section: sources -->

## Quellen

Tabs aus shadcn/ui. Die Beispiele unterscheiden die Einstellung activateOnFocus. Für die Flächenvariante verstärkt die Probe die Innenkante der Auswahl. Inaktive Reiter haben eine dunklere Schrift.
