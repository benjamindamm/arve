---
id: shadcn-checkbox
title: Checkbox
type: component
role: page
parent: shadcn-komponenten
order: 40
pathMode: flat
summary: Mehrere unabhängige Optionen oder eine ausdrückliche Zustimmung erfassen.
component: checkbox
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/checkbox
catalogue:
  category: choose
  description: Mehrere unabhängige Optionen oder eine ausdrückliche Zustimmung erfassen.
  shape: check
  keywords: Auswahl auswählen Mehrfachauswahl Datei Export Zustimmung Mehrfachwahl gemischt alle
contract:
  component: checkbox
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle Checkbox, wenn mehrere Antworten gleichzeitig gelten dürfen. Für genau eine Auswahl nutze Radio Group. Soll eine Einstellung unmittelbar gespeichert werden, passt Switch.

<!-- section: example -->

## Beispiel

Wähle Teile des Exports und übernimm die Auswahl. Entferne danach einen Haken. Der zuletzt übernommene Stand bleibt sichtbar, bis du erneut bestätigst.

<!-- block: sample-checkbox-example -->

<!-- text: related-topics -->

[Radio Group](radio-group.md)  ·  [Switch](switch.md)

<!-- section: anatomy -->

## Aufbau

Das Kästchen misst im Export 16 px. Die anklickbare Beschriftung vergrössert das Ziel. Halte benachbarte Zeilen so weit auseinander, dass ein Tipp eindeutig eine Option trifft.

<!-- section: variants -->

## Varianten

«Alle Projekte» fasst zwei Einträge zusammen. Bei einer Teilmenge zeigt der Strich den gemischten Zustand. Ein Tipp wählt dann alle. Ein zweiter entfernt alle. Die frühere Teilmenge wird hier nicht wiederhergestellt.

<!-- block: sample-checkbox-variants -->

<!-- section: states -->

## Zustände und Interaktion

Verlange bei einer Pflichtgruppe mindestens eine Wahl und erkläre die gesperrte Übernahme schon vorher. Bei einer einzelnen erforderlichen Zustimmung steht die Korrektur direkt beim Kästchen.

<!-- block: sample-checkbox-states -->

<!-- section: labels -->

## Beschriftung

Nenne in der Gruppenfrage, was gewählt werden kann. Ist «Keine davon» eine gültige Antwort, biete sie ausdrücklich an. Sie hebt jede andere Wahl auf. Wer danach eine einzelne Option markiert, wählt «Keine davon» wieder ab. Eine leere Gruppe kann auch unbeantwortet sein.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab durchläuft die verfügbaren Kästchen. Leertaste ändert den aktuellen Haken. Der Gruppenstatus folgt jeder Einzelwahl. Die Übernahme ist eine eigene Aktion.

<!-- section: semantics -->

## Semantik und Screenreader

Eine Legende benennt die Gruppe. Jedes Kästchen braucht einen eigenen Namen. Lass den Sammelzustand als teilweise gewählt ausgeben. Bei einem gesperrten Eintrag muss lesbar bleiben, ob er enthalten ist.

<!-- section: sources -->

## Quellen

Checkbox aus shadcn/ui. Der leere Rahmen ist in der Probe stärker sichtbar. Welche Teilmenge die Gruppe umfasst und wann die Auswahl gilt, bestimmt die Exportaufgabe.
