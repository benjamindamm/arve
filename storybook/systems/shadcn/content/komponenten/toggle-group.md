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

Tippe auf «Kursiv». Die Zeile «Rückblick auf den Oktober» ist jetzt fett und kursiv. Tippe auf «Fett», um nur diese Formatierung zu lösen. «Bericht anheften» wirkt unabhängig davon.

<!-- block: sample-toggle-group-example -->

<!-- text: related-topics -->

[Button](button.md)  ·  [Radio Group](radio-group.md)  ·  [Tabs](tabs.md)

<!-- section: anatomy -->

## Aufbau

Die beiden Formatierungen teilen sich im Beispiel eine Kontur. Mit `spacing={0}` schliessen die Segmente direkt aneinander an. Reicht die Breite nicht, rückt «Bericht anheften» in die nächste Zeile. Die Gruppe bleibt zusammen.

<!-- section: variants -->

## Varianten

Die [Voreinstellung von shadcn/ui](https://ui.shadcn.com/docs/components/base/toggle-group#changelog) lässt mit `spacing={2}` Platz zwischen den Tasten. Hier stehen die langen Beschriftungen untereinander. Beide Tasten gehören weiterhin zur Gruppe «Textformat».

Die Mehrfachwahl erlaubt beide Formate gleichzeitig. Bei Einfachwahl bleibt höchstens eines gedrückt. Eine erneute Aktivierung kann die Auswahl leeren.

<!-- block: sample-toggle-group-variants -->

<!-- section: states -->

## Zustände und Interaktion

Eine dunkle Fläche zeigt das aktive Format. Die Fokuslinie zeigt, welche Taste du mit der Tastatur bedienen kannst. Auf dem Touchscreen schaltet ein Tipp auf Symbol oder Text das Format sofort um. Ein zweiter Tipp macht die Auswahl rückgängig.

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

[Toggle](https://ui.shadcn.com/docs/components/base/toggle) und [Toggle Group](https://ui.shadcn.com/docs/components/base/toggle-group) von shadcn/ui mit Base UI. Die Beispiele verwenden `variant="outline"` und `size="lg"`. Die stärkere Füllung aktiver Tasten und die Pfeiltasten für die senkrechte Gruppe sind Anpassungen dieser Beispiele.
