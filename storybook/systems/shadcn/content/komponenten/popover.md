---
id: shadcn-popover
title: Popover
type: component
role: page
parent: shadcn-komponenten
order: 143
pathMode: flat
summary: Kurze Hilfe oder eine kleine Eingabe direkt am Auslöser öffnen.
component: popover
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/popover
catalogue:
  category: navigate
  description: Kurze Hilfe oder eine kleine Eingabe direkt am Auslöser öffnen.
  shape: floating-panel
  keywords: Ebene Fenster Details Hilfe Zusatzinformation
contract:
  component: popover
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle ein Popover für ergänzende Angaben, die jemand gezielt öffnet. Die Person soll den Bezug zur Seite behalten. Für einen zwingenden Abschluss oder verlustreiche Änderungen ist ein Dialog geeigneter.

<!-- section: example -->

## Beispiel

Ändere den Projektnamen. Speichern übernimmt die Eingabe. Schliessen lässt den bisherigen Namen stehen. Verwende diesen leichten Abbruch nur für rasch wiederholbare Eingaben.

<!-- block: sample-popover-example -->

<!-- text: decision-context -->

[Tooltip](tooltip.md)  ·  [Hover Card](hover-card.md)  ·  [Dialog](dialog.md)

<!-- section: anatomy -->

## Aufbau

Richte die Fläche am Auslöser aus. Lasse bei schmaler Breite einen sichtbaren Rand und halte den Abschluss auch mit Bildschirmtastatur erreichbar.

<!-- section: variants -->

## Varianten

Die Vorgabe liegt mittig 4 px unter dem Auslöser. Bei einer Hilfe am rechten Rand eignet sich die Ausrichtung am Ende. Eine kurze Erklärung braucht ausser dem Schliessweg keine weitere Aktion.

<!-- block: decision-popover -->

<!-- section: states -->

## Zustände und Interaktion

Öffne durch Antippen. Ein weiteres Tippen auf den Auslöser, ein Tipp ausserhalb oder Escape schliesst die Fläche. Der sichtbare Schliessknopf ist besonders wichtig, wenn daneben weitere Aktionen liegen.

<!-- section: labels -->

## Beschriftung

«Was bedeutet das?» steht unmittelbar bei «Freigabe ausstehend». Als Titel der Hilfe dient der erklärte Zustand. Beim Bearbeiten benennt das Feld den veränderbaren Wert.

<!-- section: keyboard -->

## Tastatur und Fokus

Mit Enter landet der Fokus im Feld oder bei der Hilfe auf Schliessen. Beim Antippen erhält zuerst die Fläche den Fokus. So bleibt die Bildschirmtastatur zu, bis jemand ins Feld tippt. Beim Abbruch mit Escape oder Schliessen führt er zurück zum Auslöser. Beim Klick auf ein anderes Ziel darf dieses den Fokus behalten.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne den eingeblendeten Dialog über PopoverTitle. Der Name des Auslösers erklärt die Aktion, sein Öffnungszustand die aktuelle Sichtbarkeit.

<!-- section: sources -->

## Quellen

Popover von shadcn/ui. Die Eingabeprobe setzt ungespeicherten Text beim nächsten Öffnen zurück.
