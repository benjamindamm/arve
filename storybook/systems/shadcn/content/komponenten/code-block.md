---
id: shadcn-code-block
title: Code Block
type: component
role: page
parent: shadcn-komponenten
order: 118
pathMode: flat
summary: Einen Ausschnitt vollständig lesen und ohne Hilfszeichen übernehmen.
component: code-block
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/code-block
catalogue:
  category: data
  description: Einen Ausschnitt vollständig lesen und ohne Hilfszeichen übernehmen.
  shape: content
  keywords: Code Programmierung kopieren Quelltext Zwischenablage Kopieren JSON
contract:
  component: code-block
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Code Block für mehrzeiligen Quelltext oder eine präzise Eingabevorlage. Einzelne technische Bezeichner gehören in den Satz. Für einen bearbeitbaren Wert ist ein Eingabefeld geeigneter.

<!-- section: example -->

## Beispiel

Kopiere bericht.json. Der Inhalt besteht aus Sprache und Ausgabeformat. Zeilennummern und Dateiname gehören nicht in die Zwischenablage.

<!-- block: sample-code-block-example -->

<!-- text: related-topics -->

[Textarea](textarea.md)

<!-- section: anatomy -->

## Aufbau

Der Kopf hält Dateiname und Aktion zusammen. Reserviere bei langen Zeilen einen eigenen waagrechten Scrollbereich. Scrolle nur den Ausschnitt, damit die übrige Seite und die Kopieraktion im Blick bleiben.

<!-- section: variants -->

## Varianten

Nutze 14 px für längere Ausschnitte. 12 px passen zu kurzen Änderungen mit wenig Platz. Im Vergleich entfällt CSV, PDF kommt hinzu. Minus und Plus tragen dieselbe Information wie die Farben. Kopieren übernimmt nur den neuen Stand.

<!-- block: sample-code-block-variants -->

<!-- section: states -->

## Zustände und Interaktion

Melde Erfolg erst nach bestätigtem Kopieren. Blockiert der Browser den Zugriff, ist der bereinigte neue Stand im Textfeld bereits markiert. Kopiere ihn über das Gerätemenü oder die Tastatur. Der Knopf bleibt ohne Hover sichtbar.

<!-- section: labels -->

## Beschriftung

Benenne die Datei und liefere nur den übernehmbaren Inhalt. Lass Zeilenzähler, Änderungszeichen und private Werte aus der Kopie. Ein Beispielwert muss als solcher erkennbar sein.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht Kopieren und den Code. Enter oder Leertaste starten die Übernahme. Pfeile verschieben lange Zeilen im fokussierten Bereich. Auf Touch müssen seitliches Verschieben und Textauswahl möglich bleiben.

<!-- section: semantics -->

## Semantik und Screenreader

Erhalte Einrückungen und Zeilenumbrüche. Benenne den Ausschnitt und melde Erfolg oder Ablehnung kurz. Nach einer Ablehnung wechselt der Fokus hier ins Textfeld für die manuelle Kopie.

<!-- section: sources -->

## Quellen

CodeBlock und Button von shadcn/ui. Die lokale Kopieraktion behandelt auch die Ablehnung durch Browser oder einbettende Seite. Die Probe verdunkelt die entfernte Zeile und den Hinweis im Fuss für mehr Kontrast.
