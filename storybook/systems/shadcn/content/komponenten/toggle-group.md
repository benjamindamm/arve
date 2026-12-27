---
id: shadcn-toggle-group
title: Toggle & Toggle Group
type: component
role: page
parent: shadcn-komponenten
order: 159
pathMode: flat
summary: Werkzeuge ein- und ausschalten, ohne ihren gedrückten Zustand mit dem Tastaturfokus zu verwechseln.
component: toggle-group
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/toggle-group
catalogue:
  category: choose
  description: Werkzeuge ein- und ausschalten, ohne ihren gedrückten Zustand mit dem Tastaturfokus zu verwechseln.
  shape: pressed-buttons
  keywords: Auswahl auswählen Werkzeug Formatierung Toggle Schalter Gruppierung
contract:
  component: toggle-group
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Toggle für eine bleibende Einstellung am Objekt und Toggle Group für verwandte Werkzeuge. Eine einmalige Aktion gehört auf einen Button. Muss immer genau eine Antwort gewählt sein, passt eine Radio Group.

<!-- section: example -->

## Beispiel

Schalte Kursiv für die bereits fette Zeile «Rückblick auf den Oktober» hinzu. Danach kannst du Fett wieder lösen. «Bericht anheften» verändert den Bericht unabhängig von beiden Formatierungen.

<!-- block: sample-toggle-group-example -->

<!-- text: related-topics -->

[Button](button.md)  ·  [Radio Group](radio-group.md)  ·  [Tabs](tabs.md)

<!-- section: anatomy -->

## Aufbau

Beschrifte die Gruppe nach ihrem gemeinsamen Gegenstand. Trenne die einzelne Berichtsfunktion räumlich ab. Bei wenig Breite verschiebe zuerst die ganze Gruppe unter den Text. Trenne die zwei Formatierungen nicht voneinander.

<!-- section: variants -->

## Varianten

Bei Mehrfachwahl können Fett und Kursiv zusammen wirken. Bei Einfachwahl bleibt höchstens eines gedrückt. Erneutes Aktivieren kann die Wahl leeren. default und outline unterscheiden die Begrenzung, sm und lg den Platzbedarf. Nimm bei häufiger Berührung die grössere Fläche.

<!-- block: sample-toggle-group-variants -->

<!-- section: states -->

## Zustände und Interaktion

Eine gedrückte Fläche zeigt die aktuelle Wirkung. Die Fokuslinie zeigt das nächste bedienbare Werkzeug. Beide müssen zugleich erkennbar sein. Lass zwischen getrennten Aufgaben genug Raum für einen sicheren Tipp.

<!-- section: labels -->

## Beschriftung

Halte «Bericht anheften» als Aktionsnamen stabil. Die gedrückte Stellung und der Status zeigen, ob er angeheftet ist. Lange Beschriftungen gehören bei wenig Platz als Einheit untereinander.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht die Gruppe. Links und rechts bewegen den Fokus, Pos1 und Ende springen an die Ränder. Erst Leertaste oder Enter schalten um. Die lange Probe ergänzt hoch und runter für die senkrechte Anordnung. Der nächste Tab erreicht Anheften.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne die Gruppe «Textformat». Jedes Werkzeug meldet seinen eigenen gedrückten Zustand. Ein Wechsel des Fokus allein darf weder das Format noch den angehefteten Bericht ändern.

<!-- section: sources -->

## Quellen

Toggle und ToggleGroup aus shadcn/ui. Die Probe unterstreicht aktive Tasten. Die Vorlage richtet die Gruppe senkrecht aus. Pfeil hoch und Pfeil runter ergänzt das Beispiel.
