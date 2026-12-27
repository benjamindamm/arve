---
id: shadcn-trace
title: Trace
type: component
role: page
parent: shadcn-komponenten
order: 161
pathMode: flat
summary: Erkennen, welcher Arbeitsschritt fehlgeschlagen ist und was eine Wiederholung tatsächlich ändert.
component: trace
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/trace
catalogue:
  category: talk
  description: Erkennen, welcher Arbeitsschritt fehlgeschlagen ist und was eine Wiederholung tatsächlich ändert.
  shape: step-log
  keywords: Nachricht Chat Gespräch Verlauf Prozess Schritte Protokoll Parallelität
contract:
  component: trace
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Trace, wenn einzelne Schritte für die nächste Entscheidung wichtig sind. Genügt die verbleibende Menge, ist Progress kompakter. Eine einzige Bestätigung braucht kein Ablaufprotokoll.

<!-- section: example -->

## Beispiel

Die Daten sind bereits eingelesen. Wiederhole nur die Berechnung. Der erste Fehler bleibt mit seiner Zeit sichtbar. Ein weiterer Eintrag bestätigt den zweiten Versuch, danach folgt der Export.

<!-- block: sample-trace-example -->

<!-- text: related-topics -->

[Progress](progress.md)  ·  [Laden und Fortschritt](../patterns/laden-und-fortschritt.md)

<!-- section: anatomy -->

## Aufbau

Ordne Ereignisse nach ihrem Eintritt. Halte Zeitpunkt, Schritt und Ergebnis in der Zeile. Eine längere Ursache kann direkt darunter aufgeklappt werden. Zeige wichtige Folgen bereits in der Kurzfassung.

<!-- section: variants -->

## Varianten

Gliedere parallele Prüfungen unter dem gemeinsamen Start. Die Beträge sind geprüft, die Belegprüfung ist unterbrochen. Der Export wartet auf genau diese Prüfung. Ohne gemeinsame Ursache genügen gleichrangige Zeilen.

<!-- block: sample-trace-variants -->

<!-- section: states -->

## Zustände und Interaktion

Unterscheide ausstehend, laufend, erfolgreich, fehlgeschlagen und bewusst übersprungen. Ein wartender Export hat noch kein eigenes Fehlerergebnis. Ergänze einen neuen Versuch als Ereignis und bewahre den fehlgeschlagenen Versuch.

<!-- section: labels -->

## Beschriftung

«Export wartet auf die Belegprüfung» nennt die Abhängigkeit. «Berechnung wiederholen» macht den Umfang deutlich. Nenne bei einer Störung, welche Ergebnisse erhalten bleiben.

<!-- section: keyboard -->

## Tastatur und Fokus

Die Ereignisse selbst brauchen keinen Tabstopp. Enter und Leertaste öffnen Details. Auf Touch ist die ganze beschriftete Zeile der Auslöser. Die Wiederholung ist eine getrennte Aktion.

<!-- section: semantics -->

## Semantik und Screenreader

Der Auslöser meldet offen oder geschlossen. Beschreibe Fehler und Abhängigkeiten auch als Text. Kündige neue Hindernisse und den Abschluss gebündelt an. Vermeide das erneute Vorlesen der gesamten Historie.

<!-- section: sources -->

## Quellen

Trace mit TraceCollapsible von shadcn/ui. Zeiten, Parallelität und Wiederholung sind für diesen Bericht gesetzt.
