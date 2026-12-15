---
id: shadcn-slider
title: Slider
type: component
role: page
parent: shadcn-komponenten
order: 153
pathMode: flat
summary: Einen Wert auf einer Skala abschätzen und ohne Ziehen präzise einstellen.
component: slider
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/slider
catalogue:
  category: choose
  description: Einen Wert auf einer Skala abschätzen und ohne Ziehen präzise einstellen.
  shape: select
  keywords: Auswahl auswählen Bereich Lautstärke Regler Schieberegler Stufen
contract:
  component: slider
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Slider passt, wenn man die Wirkung eines Werts direkt beurteilen kann. Bei exakten Zielwerten braucht es zusätzlich eine genaue Eingabe oder einzeln wählbare Schritte.

<!-- section: example -->

## Beispiel

Verändere die Lautstärke von 40 auf 45 Prozent. Ziehen, die Plus-Taste und die Prozentliste führen zum selben Ergebnis. Die aktuelle Zahl ist jederzeit ablesbar.

<!-- block: sample-slider-example -->

<!-- text: related-topics -->

[Input](input.md)  ·  [Progress](progress.md)

<!-- section: anatomy -->

## Aufbau

Die Schiene zeigt den Bereich. Der Griff markiert den Wert, die Füllung den zurückgelegten Anteil. Setze die Grenzwerte direkt unter die Enden der Schiene. Bei wenig Platz kommt die genaue Eingabe darunter. Lass neben dem Griff Raum zum Scrollen der Seite. Zwei Griffe brauchen unterscheidbare Namen.

<!-- section: variants -->

## Varianten

Nutze für kontinuierliche Werte eine beschriftete Skala. Bei drei verständlichen Stufen sind «Leise», «Normal» und «Laut» hilfreicher als nackte Zahlen. Zeige dieselben Stufen als direkt wählbare Ziele.

<!-- block: sample-slider-variants -->

<!-- section: states -->

## Zustände und Interaktion

Ein Tipp auf die Schiene oder ein Ziehen kann viele Zwischenwerte erzeugen. Aktualisiere die Vorschau sofort. Eine teure Berechnung gehört ans Ende der Änderung. Schütze gleichzeitiges Scrollen und gib einen Weg ohne Geste.

<!-- section: labels -->

## Beschriftung

Benenne den Wert samt Einheit. Die Proben haben jeweils einen Griff. Für einen Bereich brauchen «Untergrenze» und «Obergrenze» eigene Namen. Lege fest, ob beide Werte gleich sein dürfen. Wenn ja, stoppt der erste Griff am zweiten, sonst einen zulässigen Schritt davor. Halte die Tabfolge Untergrenze, Obergrenze auch beim Verschieben stabil.

<!-- section: keyboard -->

## Tastatur und Fokus

Pfeile ändern die Lautstärke um fünf Prozentpunkte. Home und End wählen die Grenzen, Bild auf und Bild ab grössere Schritte. Mit mobiler Vorlesefunktion müssen auch die einzelnen Tasten und der genaue Wert erreichbar sein.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne den Griff direkt und gib seinen aktuellen Wert an. Im Beispiel beschriftet «Lautstärke in Prozent» die Auswahl. Der Griff hat denselben zugänglichen Namen. Die zweite Probe meldet zusätzlich die Stufe. Prüfe auf dem Zielgerät, ob sich der Wert auch ohne Ziehen ändern lässt.

<!-- section: sources -->

## Quellen

Slider aus shadcn/ui. Die freie Bahn ist hier dunkler als in der Vorlage. Schrittweite und gekoppelte Auswahl passen zur Lautstärke.
