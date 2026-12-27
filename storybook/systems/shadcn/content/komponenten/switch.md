---
id: shadcn-switch
title: Switch
type: component
role: page
parent: shadcn-komponenten
order: 50
pathMode: flat
summary: Eine Einstellung unmittelbar ein- oder ausschalten und den bestätigten Stand zeigen.
component: switch
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/switch
catalogue:
  category: choose
  description: Eine Einstellung unmittelbar ein- oder ausschalten und den bestätigten Stand zeigen.
  shape: switch
  keywords: aktivieren deaktivieren Einstellung Schalter speichern
contract:
  component: switch
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Switch eignet sich für eine Einstellung mit sofortiger Wirkung. Sammelst du mehrere Angaben vor einem gemeinsamen Speichern, verwende Checkboxen.

<!-- section: example -->

## Beispiel

Schalte den Wochenbericht ein. Der erste Versuch scheitert, der Bericht bleibt aus. Wiederhole die Aktion. Erst mit der Bestätigung gilt die neue Einstellung.

<!-- block: sample-switch-example -->

<!-- text: decision-context -->

[Checkbox](checkbox.md)  ·  [Radio Group](radio-group.md)  ·  [Button](button.md)

<!-- section: anatomy -->

## Aufbau

Die Bahn misst 32 × 18 px, kompakt 24 × 14 px. Das sichtbare Mass allein sagt wenig über die Bedienbarkeit aus. In der Probe gehört die ganze beschriftete Zeile zur Trefferfläche.

<!-- section: variants -->

## Varianten

Auch beim kompakten Schalter muss die Zeile gut zu treffen sein. Benenne bei einer Sperre die Einstellung und den Grund getrennt. «Tagesbericht» sagt, was du siehst. Den Hinweis, wer es ändern darf, liest du darunter. Ein gesperrter Schalter kann ein- oder ausgeschaltet sein.

<!-- block: decision-switch -->

<!-- section: states -->

## Zustände und Interaktion

Während der Anfrage bleibt der letzte bestätigte Zustand erkennbar. Die Aktion ist vorübergehend gesperrt. Ein Doppeltipp darf keine zweite Anfrage auslösen. Nach einem Fehler sind bisheriger Wert und Wiederholung wieder zugänglich.

<!-- section: labels -->

## Beschriftung

«Wochenbericht» bleibt in beiden Stellungen gleich. «Ein», «Aus» und «Wird gespeichert» sind Zustände der Einstellung.

<!-- section: keyboard -->

## Tastatur und Fokus

Mit Tab den Schalter erreichen und mit Leertaste betätigen. Ein Tipp auf den Text wirkt genauso wie ein Tipp auf die Bahn. Ziehen ist unnötig. Den Fokus nach der Antwort am Schalter lassen.

<!-- section: semantics -->

## Semantik und Screenreader

Name, Schalterrolle und Ein- oder Aus-Zustand bilden die Grundansage. Melde das Ergebnis zusätzlich am selben Ort. Eine angekündigte Sperre muss auch technisch weitere Aufrufe verhindern.

<!-- section: sources -->

## Quellen

Switch aus shadcn/ui. Die Probe verstärkt den Kontrast zwischen Schieber und ausgeschalteter Bahn. Sie simuliert eine verzögerte Antwort und einen ersten Fehler. Sie ändert keine Benachrichtigungen.
