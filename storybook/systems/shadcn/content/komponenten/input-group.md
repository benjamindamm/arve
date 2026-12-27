---
id: shadcn-input-group
title: Input Group
type: component
role: page
parent: shadcn-komponenten
order: 131
pathMode: flat
summary: Einheit oder lokale Aktion in den Rahmen einer einzelnen Eingabe integrieren.
component: input-group
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/input-group
catalogue:
  category: write
  description: Einheit oder lokale Aktion in den Rahmen einer einzelnen Eingabe integrieren.
  shape: adorned-input
  keywords: Formular Suche suchen Einheit Symbol Präfix Suffix Leeren
contract:
  component: input-group
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Zusatz passt in die Input Group, wenn er nur diesen Wert betrifft. Lange Zusätze passen oberhalb oder unterhalb der Eingabe. Der Formularabschluss gehört ausserhalb. Verwende eine eigene Gruppe je Eingabe.

<!-- section: example -->

## Beispiel

Leere die Berichtssuche und beginne direkt mit einer neuen Eingabe. Das Lupensymbol erklärt den Zweck. «Leeren» ist die einzige zusätzliche Aktion.

<!-- block: sample-input-group-example -->

<!-- text: related-topics -->

[Input](input.md)  ·  [Textarea](textarea.md)

<!-- section: anatomy -->

## Aufbau

Ordne Einheit und Wert so an, dass die Endziffern beim Tippen sichtbar bleiben. Begrenze den Zusatz auf eine kurze Einheit und lasse die Eingabe schrumpfen. Der Löschknopf braucht eine vom Text getrennte Trefferfläche.

<!-- section: variants -->

## Varianten

Ein Präfix hilft bei der Orientierung. Ein Suffix nennt die Einheit. In der Betragsprobe steht CHF zusätzlich im Label. Das Kürzel im Feld ist dadurch rein visuell.

<!-- block: sample-input-group-variants -->

<!-- section: states -->

## Zustände und Interaktion

Ein Tipp auf die Aktion leert nur das Suchfeld. Der Fokus bleibt am Wert. Ein Fehler beim Betrag gehört zur gesamten Eingabe und erläutert das nötige Format unter der Gruppe.

<!-- section: labels -->

## Beschriftung

«Betrag in CHF» macht die Einheit auch ohne den rechten Rand klar. «Leeren» beschreibt die Folge genauer als ein alleinstehendes Kreuz.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht Eingabe und bedienbare Zusätze in Lesereihenfolge. Nach dem Leeren ist sofortiges Weiterschreiben möglich. Statische Einheiten haben keinen eigenen Fokus.

<!-- section: semantics -->

## Semantik und Screenreader

«Leeren» ist ein Button ohne Formularversand. Blende Lupe und zusätzliches CHF für Vorlesesoftware aus. Ziel für die Ansage ist etwa «Betrag in CHF, Eingabefeld, 12.50». Die Einheit kommt einmal im Namen vor. Verknüpfe den Formatfehler mit der Eingabe.

<!-- section: sources -->

## Quellen

InputGroup aus shadcn/ui. Die Probe setzt den Fokusring um die ganze Eingabe. Der Betrag akzeptiert Komma oder Punkt und bis zu zwei Nachkommastellen.
