---
id: shadcn-input
title: Input
type: component
role: page
parent: shadcn-komponenten
order: 30
pathMode: flat
summary: Einen kurzen Wert eingeben und Formatfehler im passenden Moment erklären.
component: input
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/input
catalogue:
  category: write
  description: Einen kurzen Wert eingeben und Formatfehler im passenden Moment erklären.
  shape: field
  keywords: Formular Name E-Mail Suche suchen Datei Dateiname Postleitzahl Validierung Pflichtfeld
contract:
  component: input
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Input für eine Zeile mit offenem Wert. Für eine kleine feste Auswahl passen sichtbare Optionen besser. Bei einer mehrzeiligen Begründung wechsle zu Textarea.

<!-- section: example -->

## Beispiel

Gib «30» ein und verlasse das Feld. Erst jetzt ist erkennbar, dass die Postleitzahl unvollständig blieb. Ergänze «11». Die Meldung verschwindet sofort, der Formathinweis bleibt.

<!-- block: sample-input-example -->

<!-- text: decision-context -->

[Textarea](textarea.md)  ·  [Select](select.md)  ·  [Field](field.md)

<!-- section: anatomy -->

## Aufbau

Eine sichtbare Beschriftung benennt den Wert. Beispiel und Einheit bleiben beim Tippen lesbar. Verwende für Postleitzahlen ein Textfeld mit Zifferntastatur, damit führende Nullen erhalten bleiben.

<!-- section: variants -->

## Varianten

Nur lesbare Werte lassen sich fokussieren und kopieren. Deaktiviere erst, wenn eine Eingabe im aktuellen Zustand ausgeschlossen ist. Erkläre die Bedingung daneben. Gib bei begrenzter Länge den verfügbaren Platz schon vor dem Erreichen der Grenze an.

<!-- block: decision-input -->

<!-- section: states -->

## Zustände und Interaktion

Prüfe das Format beim ersten Verlassen oder beim Absenden. Reserviere Platz für die Meldung, damit «Übernehmen» beim ersten Tipp am selben Ort bleibt. Entferne die Meldung nach der Korrektur. Ein Projektname aus Leerzeichen gilt als leer. Kürze Leerraum am Rand nur, wenn er für den Wert bedeutungslos ist.

<!-- block: sample-input-states -->

<!-- section: labels -->

## Beschriftung

Lass den Feldnamen auch nach der Eingabe sichtbar. Bei einem festen Format genügt «4 Ziffern». Für freie Projektnamen hilft «28 von 40 Zeichen». Auch zu langer eingefügter Text bleibt erhalten. Nenne die Anzahl der überzähligen Zeichen. «Name vergeben» verlangt eine andere Korrektur als «Gib einen Projektnamen ein».

<!-- section: keyboard -->

## Tastatur und Fokus

Tab bewegt den Fokus. Beim Absenden einer fehlerhaften Eingabe kehrt er ins Feld zurück. Ein Tipp auf die Beschriftung erreicht denselben Wert. Bei eingeblendeter Bildschirmtastatur müssen Feld und Korrektur sichtbar bleiben.

<!-- section: semantics -->

## Semantik und Screenreader

Verknüpfe Hilfe und aktuelle Fehlermeldung über aria-describedby. Setze aria-invalid erst nach der Prüfung. Ein Zähler muss nicht jede Eingabe vorlesen.

<!-- section: sources -->

## Quellen

Input und Label aus shadcn/ui. Die Kontur des leeren Felds ist hier dunkler als in der Vorlage. Vier Ziffern gelten für die Schweizer Postleitzahl im Beispiel. Den Projektnamen prüft ein lokaler Vergleich.
