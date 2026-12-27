---
id: shadcn-field
title: Field
type: component
role: page
parent: shadcn-komponenten
order: 129
pathMode: flat
summary: Beschriftung, Eingabe, Hilfe und Korrektur als zusammengehörige Frage anordnen.
component: field
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/field
catalogue:
  category: write
  description: Beschriftung, Eingabe, Hilfe und Korrektur als zusammengehörige Frage anordnen.
  shape: labelled-field
  keywords: Formular Fehler Pflichtfeld Validierung Pflichtangabe freiwillig
contract:
  component: field
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Field, wenn zu einer Beschriftung eine Hilfe oder eine Korrektur gehört. Für mehrere Felder einer gemeinsamen Aufgabe ergänzt ein FieldSet die Gruppenüberschrift. Ein einzelnes Label reicht für ein einfaches Feld.

<!-- section: example -->

## Beispiel

Ergänze «lea@» zu einer gültigen Adresse. Der Grund für die Angabe bleibt stehen. Nur die Fehlermeldung entfällt. Die Telefonnummer ist freiwillig.

<!-- block: sample-field-example -->

<!-- text: decision-context -->

[Input](input.md)  ·  [Label](label.md)  ·  [Textarea](textarea.md)

<!-- section: anatomy -->

## Aufbau

Ordne Name und Hilfe bei der zugehörigen Eingabe an. Ein Fehler darf die Hilfe nach unten verschieben, sie muss aber erhalten bleiben. Für kurze Paare eignet sich die waagrechte Anordnung. Die responsive Variante wechselt ab 28 rem Breite der Feldgruppe von untereinander zu nebeneinander.

<!-- section: variants -->

## Varianten

Bei wenigen Pflichtangaben kennzeichne diese einzeln. Überwiegen sie, markiere die Ausnahmen als optional. Stelle die Regel vor die Felder und nenne die Gruppe in beiden Fällen «Lieferkontakt».

<!-- block: decision-field -->

<!-- section: states -->

## Zustände und Interaktion

Prüfe beim Verlassen oder Absenden. Ein bereits festgestellter Fehler verschwindet, sobald die Angabe stimmt. Gesperrte und nur lesbare Felder haben unterschiedliche Folgen für Bearbeitung und Kopieren.

<!-- section: labels -->

## Beschriftung

Die Gruppenüberschrift erklärt, wofür die Daten gebraucht werden. Der Feldname nennt die einzelne Angabe. Formuliere die Korrektur als nächsten Schritt.

<!-- section: keyboard -->

## Tastatur und Fokus

Ein Tipp auf das Label setzt den Fokus ins zugehörige Feld. Tab bewegt ihn zum nächsten Steuerelement. Nach einem fehlgeschlagenen Absenden muss die fehlerhafte Eingabe mit ihrer Hilfe erreichbar bleiben.

<!-- section: semantics -->

## Semantik und Screenreader

Verbinde FieldLabel über die Kennung mit der Eingabe. Verweise bei einem Fehler auf Beschreibung und Meldung. Bei Auswahlgruppen benennt die Legende die Frage und jede Option ihre eigene Antwort.

<!-- section: sources -->

## Quellen

Field, FieldSet, FieldLabel und FieldError aus shadcn/ui. Die Beispielgruppen unterscheiden nur die Verteilung der Pflichtfelder.
