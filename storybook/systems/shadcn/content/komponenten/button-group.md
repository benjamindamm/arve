---
id: shadcn-button-group
title: Button Group
type: component
role: page
parent: shadcn-komponenten
order: 113
pathMode: flat
summary: Zusammengehörige Befehle für dasselbe Objekt als Gruppe kenntlich machen.
component: button-group
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/button-group
catalogue:
  category: write
  description: Zusammengehörige Befehle für dasselbe Objekt als Gruppe kenntlich machen.
  shape: joined-buttons
  keywords: Speichern Aktionen Werkzeugleiste Gruppe Toolbar
contract:
  component: button-group
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Bündle wenige gleichwertige Befehle. Eine häufig genutzte Werkzeugleiste mit vielen Zielen und eigener Pfeilnavigation braucht ein Toolbar-Konzept. Für eine bleibende Formatauswahl passt Toggle Group.

<!-- section: example -->

## Beispiel

Speichere den Monatsbericht und bereite anschliessend den Export vor. Jede Aktion hat eine eigene Rückmeldung und beide gelten für denselben Bericht.

<!-- block: sample-button-group-example -->

<!-- text: related-topics -->

[Button](button.md)  ·  [Radio Group](radio-group.md)  ·  [Toggle Group](toggle-group.md)

<!-- section: anatomy -->

## Aufbau

Die äussere Rundung fasst die Gruppe zusammen. Eine sichtbare Innenkante trennt die Trefferflächen. Halte eine endgültige Löschaktion ausserhalb einer dichten Gruppe.

<!-- section: variants -->

## Varianten

Waagrecht lassen sich kurze Aktionen schnell scannen. Reicht die Breite für verständliche Verben nicht aus, ordne dieselben Aktionen senkrecht an. Behalte die Reihenfolge bei.

<!-- block: sample-button-group-variants -->

<!-- section: states -->

## Zustände und Interaktion

Hover, Fokus, Druck und Sperre gelten für den einzelnen Befehl. Beim Antippen darf nur der getroffene Befehl wirken. Wenn ein Vorgang die andere Aktion ausschliesst, erkläre die gemeinsame Sperre.

<!-- section: labels -->

## Beschriftung

Nutze parallele Verben wie «Entwurf speichern» und «PDF exportieren». Ergänze das Objekt im Gruppennamen, wenn mehrere Berichte gleichzeitig sichtbar sind.

<!-- section: keyboard -->

## Tastatur und Fokus

Jeder verfügbare Button hat einen eigenen Tabstopp. Enter und Leertaste aktivieren den jeweiligen Befehl. Die optische Gruppe erzeugt keine Pfeilnavigation.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne die Gruppe nach ihrer Aufgabe und bewahre die einzelnen Buttonnamen. Der letzte Befehl bleibt eine Aktion ohne Auswahlzustand.

<!-- section: sources -->

## Quellen

ButtonGroup und Button aus shadcn/ui. Die Proben verstärken die Trennlinie zwischen den Tasten. Beide Anordnungen lösen dieselben Aktionen aus.
