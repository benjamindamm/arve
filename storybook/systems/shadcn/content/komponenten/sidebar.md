---
id: shadcn-sidebar
title: Sidebar
type: component
role: page
parent: shadcn-komponenten
order: 151
pathMode: flat
summary: Arbeitsbereiche dauerhaft erreichbar halten und die aktuelle Seite bei schmalem Platz wiederfinden.
component: sidebar
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/sidebar
catalogue:
  category: navigate
  description: Arbeitsbereiche dauerhaft erreichbar halten und die aktuelle Seite bei schmalem Platz wiederfinden.
  shape: side-nav
  keywords: Navigation Menü Seitenleiste mobile Arbeitsbereich
contract:
  component: sidebar
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Eine Sidebar passt zu wiederkehrenden Wechseln zwischen Arbeitsbereichen. Für die Hierarchie einer einzelnen Seite ist ein Seitenpfad hilfreicher. Für zwei Ansichten desselben Berichts genügen Tabs.

<!-- section: example -->

## Beispiel

Öffne den Umsatzbericht in jeder der drei unabhängigen Anordnungen. Sein Link ist markiert. Der Titel im Inhalt muss denselben Bereich nennen und der Betrag überall CHF 12 400 sein.

<!-- block: sample-sidebar-example -->

<!-- text: decision-context -->

[Tabs](tabs.md)  ·  [Breadcrumb](breadcrumb.md)  ·  [Seitenrahmen und Navigation](../layout/seitenrahmen.md)

<!-- section: anatomy -->

## Aufbau

Gruppiere die Ziele unter einer verständlichen Bezeichnung. Halte Namen und Symbole zusammen. Der Export sieht 16 rem für die offene Leiste vor. Die kleine Probe zeigt nur den Ausschnitt mit den drei Zielen.

<!-- section: variants -->

## Varianten

Die offene Leiste hilft bei unbekannten Begriffen. Eine reduzierte Symbolleiste spart Platz bei vertrauten Zielen. Fehlt der Raum zum Lesen, ist ein vorübergehendes Menü mit ausgeschriebenen Namen verlässlicher. Blende die Leiste bei Platzbedarf ganz aus und entferne dann auch ihre Links aus der Tabfolge.

<!-- block: decision-sidebar -->

<!-- section: states -->

## Zustände und Interaktion

Öffne auf dem kleinen Bildschirm «Bereiche». Schliessen behält den bisherigen Inhalt, eine Zielwahl schliesst und wechselt. Ein sichtbarer Knopf ist auch ohne Wischen erreichbar. Die Referenz trennt den mobilen Öffnungszustand unter 768 px von der Desktopbreite.

<!-- block: sample-sidebar-states -->

<!-- section: labels -->

## Beschriftung

Verwende überall denselben Namen für dasselbe Ziel. Ein erklärender Hover-Text hilft am Desktop. Auf Touch muss der Zugang über lesbare Bezeichnungen möglich bleiben.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht die Links, Enter öffnet das Ziel. Escape führt aus der mobilen Überlagerung zu «Bereiche» zurück. Nach einer Wahl beginnt das Lesen an der neuen Überschrift. Die feste Probe belegt kein globales Tastenkürzel.

<!-- section: semantics -->

## Semantik und Screenreader

Der Navigationsbereich heisst «Arbeitsbereiche». Jeder Link hat auch in der Symbolleiste seinen vollständigen Namen. aria-current kennzeichnet genau den angezeigten Bereich. In der mobilen Überlagerung bleibt der Hintergrund ausserhalb des Fokuswegs.

<!-- section: sources -->

## Quellen

Sidebar und Sheet aus shadcn/ui. Die festen Ausschnitte verwenden collapsible="none". Die mobile Probe setzt die Überlagerung ausdrücklich ein, damit alle drei Anordnungen unabhängig von der Fensterbreite prüfbar sind.
