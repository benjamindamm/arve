---
id: shadcn-card
title: Card
type: component
role: page
parent: shadcn-komponenten
order: 115
pathMode: flat
summary: Einen eigenständigen Gegenstand mit seinen Angaben und nächsten Aktionen zusammenhalten.
component: card
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/card
catalogue:
  category: data
  description: Einen eigenständigen Gegenstand mit seinen Angaben und nächsten Aktionen zusammenhalten.
  shape: content
  keywords: Inhalt Übersicht Karte Projektkarte Raster Überschrift
contract:
  component: card
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Eine Card lohnt sich, wenn ein Projekt als Einheit verstanden und unabhängig geöffnet werden soll. Für viele gleichartige Kurzzeilen reicht Item. Sollen Werte je Spalte vergleichbar sein, nutze eine Tabelle.

<!-- section: example -->

## Beispiel

Öffne die Details des Bibliotheksumbaus. Titel und nächste Besprechung bleiben sichtbar. Der Button ändert seinen Namen und schliesst dieselbe Ergänzung wieder.

<!-- block: sample-card-example -->

<!-- text: decision-context -->

[Table](table.md)  ·  [Kartenraster](../layout/page-layouts/card-grid.md)

<!-- section: anatomy -->

## Aufbau

Setze Titel und Kontext nach oben, die eigentlichen Angaben in den Inhalt und den Abschluss in den Fuss. Bleibt der Kopf informativ, kann die Person bereits vor dem Öffnen entscheiden.

<!-- section: variants -->

## Varianten

Nutze default für die Einzelansicht und sm für kompakte Gruppen. Richte bei unterschiedlicher Textlänge die Aktionen unten aus. Auf schmalen Geräten stehen die Karten untereinander in derselben Reihenfolge.

<!-- block: decision-card -->

<!-- section: states -->

## Zustände und Interaktion

Eine ganze Karte kann ein einziges Ziel verlinken. Bei mehreren Aktionen brauchen diese eigene, getrennte Trefferflächen. In der Probe ist ausschliesslich «Details» antippbar. Ein Hover-Effekt über der ganzen Fläche wäre irreführend.

<!-- section: labels -->

## Beschriftung

Der Titel benennt das Projekt. «Details» ist im Kontext verständlich. Im zugänglichen Namen ergänzt «Details · Kursraum» das konkrete Ziel.

<!-- section: keyboard -->

## Tastatur und Fokus

Der Rahmen entfällt in der Tabfolge. Enter oder Leertaste öffnen die Angaben. Der Fokus bleibt am zugehörigen Button. Nach dem Umbruch folgt der Tastaturweg der sichtbaren Reihenfolge.

<!-- section: semantics -->

## Semantik und Screenreader

Wähle den Überschriftenrang nach der Seite. Unter einem Seitentitel sind gleichrangige Projekttitel Überschriften zweiter Ebene. Die Probe benennt beide Artikel in einer Gruppe und ergänzt die Position, etwa «2 von 2».

<!-- section: sources -->

## Quellen

Card aus shadcn/ui. Überschriften, Gruppierung und die ausgerichteten Aktionen ergänzt die Anwendung.
