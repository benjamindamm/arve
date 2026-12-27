---
id: shadcn-breadcrumb
title: Breadcrumb
type: component
role: page
parent: shadcn-komponenten
order: 111
pathMode: flat
summary: Den Standort in einer Hierarchie zeigen und einen direkten Weg zur übergeordneten Ebene geben.
component: breadcrumb
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/breadcrumb
catalogue:
  category: navigate
  description: Den Standort in einer Hierarchie zeigen und einen direkten Weg zur übergeordneten Ebene geben.
  shape: trail
  keywords: Navigation Pfad zurück Brotkrumen Seitenpfad Hierarchie
contract:
  component: breadcrumb
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Breadcrumb, wenn eine Seite in mehreren Ebenen liegt. Der Pfad folgt der Seitenstruktur, unabhängig vom zuletzt besuchten Ziel. Für häufige Wechsel zwischen Arbeitsbereichen ist eine Sidebar geeigneter.

<!-- section: example -->

## Beispiel

Gehe vom Schulhaus Nord zu «Bauprojekte» und von dort zurück zum Schulhaus. Prüfe, wie viel Platz der vollständige Projektname braucht.

<!-- block: sample-breadcrumb-example -->

<!-- text: related-topics -->

[Sidebar](sidebar.md)  ·  [Seitenrahmen und Navigation](../layout/seitenrahmen.md)

<!-- section: anatomy -->

## Aufbau

Setze den Seitenpfad über den Titel. Halte die Reihenfolge vom Einstieg bis zur aktuellen Seite ein. Die Trennzeichen gehören zur Gliederung. Die aktuelle Seite braucht keine erneute Navigation.

<!-- section: variants -->

## Varianten

Zeige möglichst alle Ebenen. Die kurze Probe behält Start, direkte Elternseite und aktuellen Ort. Die zwei Zwischenebenen lassen sich am Auslassungszeichen aufrufen. Der aktuelle Projektname darf vollständig umbrechen.

<!-- block: sample-breadcrumb-variants -->

<!-- section: states -->

## Zustände und Interaktion

Eine blosse Auslassung ist passiv. Die Probe ergänzt dafür eine echte Menüaktion. Halte sie getrennt von den Nachbarlinks antippbar. Der vollständige Name muss auch ohne Hover erreichbar sein.

<!-- section: labels -->

## Beschriftung

Verwende die Namen der Zielseiten. Wenn zwei Navigationsbereiche vorkommen, benenne sie zum Beispiel «Hauptnavigation» und «Seitenpfad».

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht die übergeordneten Links und die Auslassungsaktion. Enter öffnet ein Ziel. Escape schliesst das Menü ohne Wechsel. Nach einem Wechsel führt der Fokus im Beispiel zur neuen Überschrift.

<!-- section: semantics -->

## Semantik und Screenreader

Eine geordnete Liste vermittelt die Reihenfolge. Markiere den aktuellen Ort mit aria-current. Die Trennzeichen und der Pfeil bleiben stumm. Der aktuelle Ort liegt ausserhalb der Tabfolge.

<!-- section: sources -->

## Quellen

Breadcrumb und DropdownMenu von shadcn/ui. Die Auswahl der sichtbaren Ebenen ist eine Gestaltungsentscheidung für diesen Pfad.
