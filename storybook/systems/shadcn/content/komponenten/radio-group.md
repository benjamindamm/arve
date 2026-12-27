---
id: shadcn-radio-group
title: Radio Group
type: component
role: page
parent: shadcn-komponenten
order: 146
pathMode: flat
summary: Genau eine von wenigen sichtbaren Antworten auswählen.
component: radio-group
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/radio-group
catalogue:
  category: choose
  description: Genau eine von wenigen sichtbaren Antworten auswählen.
  shape: radio-options
  keywords: Auswahl auswählen Einfachauswahl Radiobutton Einzelauswahl Zustellung Preis
contract:
  component: radio-group
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Verwende Radio Group für gegenseitig ausschliessende Optionen, deren Unterschiede man sofort vergleichen soll. Eine Checkbox steht für eine unabhängige Entscheidung. Bei wenig Raum und vielen bekannten Einträgen passt Select.

<!-- section: example -->

## Beispiel

Prüfe zunächst ohne Wahl. Du gelangst zur Frage zurück. Wähle Express. Die erste Wahl schliesst die anderen aus und zeigt den Zuschlag von 12 CHF.

<!-- block: sample-radio-group-example -->

<!-- text: related-topics -->

[Checkboxen](checkbox.md)  ·  [Select](select.md)

<!-- section: anatomy -->

## Aufbau

Der Kreis misst 16 px, der innere Punkt 8 px. Nutze die gesamte beschriftete Zeile zum Antippen. Ordne den Aufpreis der richtigen Option zu, auch bei einem Umbruch.

<!-- section: variants -->

## Varianten

Beginne leer, wenn eine ausdrückliche Entscheidung nötig ist. Eine schon gespeicherte oder vereinbarte Zustellart darf vorbelegt sein. Ist nur der Schalter geschlossen, sperre die Abholung mit Begründung. Die anderen Zustellarten bleiben wählbar.

<!-- block: sample-radio-group-variants -->

<!-- section: states -->

## Zustände und Interaktion

Beim Wechsel gilt sofort genau eine Option. Ein erneuter Tipp hebt die Wahl nicht auf. Wenn «Keine» fachlich möglich ist, biete dafür eine eigene Antwort an. Eine fehlende Wahl erzeugt einen Fehler für die Gruppe.

<!-- section: labels -->

## Beschriftung

Stelle die Frage vor die Optionen. Der Preis gehört in den Optionsnamen, damit er ohne Blick auf eine separate Summe verständlich ist.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab führt zur gewählten Option, vor der ersten Wahl zur ersten verfügbaren. Pfeile wechseln Auswahl und Fokus gemeinsam. Links von Standard geht es zur Abholung. Ist sie gesperrt, springt rechts von Express direkt zu Standard. Die Leertaste wählt die fokussierte Option. Tab verlässt die Gruppe.

<!-- section: semantics -->

## Semantik und Screenreader

Der Name der Radiogruppe ist die gemeinsame Frage. Ordne den Fehler dieser Gruppe zu. Der einzelne Radiobutton benennt die Antwort und vermittelt die aktuelle Auswahl.

<!-- section: sources -->

## Quellen

RadioGroup von shadcn/ui auf Base UI. Der Zuschlag gilt für die Beispielzustellung. Die Probe verstärkt die Kontur der verfügbaren, noch leeren Kreise, damit die Wahlmöglichkeit auch auf Weiss sichtbar ist.
