---
id: shadcn-label
title: Label
type: component
role: page
parent: shadcn-komponenten
order: 135
pathMode: flat
summary: Eine sichtbare Bezeichnung direkt mit der passenden Eingabe verbinden.
component: label
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/label
catalogue:
  category: write
  description: Eine sichtbare Bezeichnung direkt mit der passenden Eingabe verbinden.
  shape: field
  keywords: Formular Beschriftung Pflichtfeld anklickbar Feldname
contract:
  component: label
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Label für einen einzelnen Wert. Wenn mehrere Antworten eine Frage teilen, braucht die Gruppe zusätzlich eine Legende. Für längere Hilfen und Fehlermeldungen bietet Field den passenden Aufbau.

<!-- section: example -->

## Beispiel

Tippe auf die Rechnungsfrage. Auf schmaler Fläche führt auch die zweite Zeile ins Feld. Der Hinweis darunter bleibt beim Schreiben lesbar.

<!-- block: sample-label-example -->

<!-- text: related-topics -->

[Field](field.md)

<!-- section: anatomy -->

## Aufbau

Stelle ein Textlabel über das Feld oder neben ein Kästchen. Halte die gesamte Zeile antippbar. Platziere einen Link zu Bedingungen separat, damit sein Aufruf die Wahl nicht verändert.

<!-- section: variants -->

## Varianten

Beschrifte Textfelder und Zustimmungen passend zu ihrer Funktion. Der Feldname benennt die Angabe. Die Zustimmung beschreibt, was ein gesetzter Haken bedeutet.

<!-- block: sample-label-variants -->

<!-- section: states -->

## Zustände und Interaktion

Die Beschriftung bleibt auch beim Ausfüllen und nach einem Fehler sichtbar. Kennzeichne Pflichten und freiwillige Angaben in der Gruppe nach einer gemeinsamen Regel.

<!-- section: labels -->

## Beschriftung

«Unter welchem Namen sollen wir die Rechnung ausstellen?» benennt den Zweck. «Vor- und Nachname oder Firma» erklärt das Format. Halte beides auseinander.

<!-- section: keyboard -->

## Tastatur und Fokus

Die Tabfolge enthält das Steuerelement. Ein zusätzlich fokussierbares Label würde denselben Weg doppelt anbieten. Durch Klick und Tipp muss genau das zugehörige Feld reagieren.

<!-- section: semantics -->

## Semantik und Screenreader

Nutze eine eindeutige Kennung für die Verbindung. Hilfe und aktueller Fehler ergänzen den Namen über die Beschreibung. In einer Gruppe soll jede Option eine eindeutige Antwort haben.

<!-- section: sources -->

## Quellen

Label, Input und Checkbox von shadcn/ui. Beide Proben koppeln den Text direkt an die Eingabe.
