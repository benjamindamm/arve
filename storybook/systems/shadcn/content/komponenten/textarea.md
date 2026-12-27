---
id: shadcn-textarea
title: Textarea
type: component
role: page
parent: shadcn-komponenten
order: 157
pathMode: flat
summary: Mehrzeilige Texte erfassen und eine zu lange Antwort ohne Verlust korrigieren.
component: textarea
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/textarea
catalogue:
  category: write
  description: Mehrzeilige Texte erfassen und eine zu lange Antwort ohne Verlust korrigieren.
  shape: multiline-field
  keywords: Formular Nachricht Kommentar Beschreibung Mehrzeilig Zeichenzähler Kürzen
contract:
  component: textarea
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Textarea für eine Antwort mit eigenen Absätzen. Ein kurzer Name oder eine Referenz braucht nur eine Zeile. Für strukturierte Inhalte wie eine Anschrift können getrennte Felder die spätere Verarbeitung erleichtern.

<!-- section: example -->

## Beispiel

Die Rückmeldung enthält 85 Zeichen. Versuche sie zu übernehmen. Der gesamte Text bleibt stehen. Kürze ihn um fünf Zeichen und übernimm die korrigierte Fassung.

<!-- block: sample-textarea-example -->

<!-- text: decision-context -->

[Input](input.md)

<!-- section: anatomy -->

## Aufbau

Plane die Anfangshöhe nach der typischen Antwort. Die Referenz hat eine Mindesthöhe von 64 px. Bei längeren Eingaben müssen die aktuelle Zeile, die Grenze und die Korrektur auch mit sichtbarer Bildschirmtastatur erreichbar bleiben.

<!-- section: variants -->

## Varianten

Für die Postadresse genügen hier zwei Zeilen, der Reisebericht beginnt mit fünf. Dafür ist die Mindesthöhe lokal aufgehoben. Die Proben begrenzen die Höhe auf 224 px. Darüber scrollt der Text innerhalb des Feldes.

<!-- block: decision-textarea -->

<!-- section: states -->

## Zustände und Interaktion

Kürze eingefügten Text nie still. Zeige den Überschuss und erhalte die Auswahl beim Korrigieren. Die Übernahme darf erst mit gültiger Länge gelingen. Nach einer Korrektur entfällt die Meldung.

<!-- section: labels -->

## Beschriftung

Stelle die Grenze vor die Eingabe. Unter dem Feld bleibt die aktuelle Länge sichtbar. Bei Überschreitung hilft «Kürze den Text um 5 Zeichen» mehr als ein allgemeiner Formatfehler.

<!-- section: keyboard -->

## Tastatur und Fokus

Enter schreibt einen Zeilenumbruch. Tab wechselt zur nächsten Aktion. Nach einem misslungenen Versuch kehrt der Fokus zur Rückmeldung zurück. Lass die native Textauswahl per langem Druck und das Einfügen zu. Ein Tipp ins Feld darf den eingefügten Text nicht überschreiben.

<!-- section: semantics -->

## Semantik und Screenreader

Hinweis und Fehler sind der Eingabe zugeordnet. Zeige den laufenden Zähler als normalen Text. Eine Statusansage bei der Prüfung genügt. Vermeide eine neue Ansage nach jeder Taste.

<!-- section: sources -->

## Quellen

Textarea aus shadcn/ui. Die Grenze von 80 Zeichen gilt in dieser Vorschau. Ein «ä» oder ein zusammengesetztes Emoji zählt hier als ein Zeichen. Die Rückmeldung bleibt in der Vorschau.
