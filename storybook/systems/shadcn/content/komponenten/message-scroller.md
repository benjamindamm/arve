---
id: shadcn-message-scroller
title: Message Scroller
type: component
role: page
parent: shadcn-komponenten
order: 139
pathMode: flat
summary: Im Gespräch zurücklesen, neue Beiträge bemerken und den Lesefaden wiederfinden.
component: message-scroller
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/message-scroller
catalogue:
  category: talk
  description: Im Gespräch zurücklesen, neue Beiträge bemerken und den Lesefaden wiederfinden.
  shape: conversation-scroll
  keywords: Nachricht Chat Gespräch Verlauf scrollen springen nachladen
contract:
  component: message-scroller
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Verwende Message Scroller für einen begrenzten Gesprächsverlauf mit laufenden Ergänzungen. Eine statische Liste mit Überlauf braucht lediglich eine Scrollfläche. Lesestand und aktuelle Scrollposition sind zwei verschiedene Angaben.

<!-- section: example -->

## Beispiel

Füge am Ende einen Beitrag hinzu. Lies dann weiter oben und füge einen weiteren hinzu. Das Gespräch soll nur am Ende automatisch folgen. «Zum Ende» bringt dich gezielt zurück.

<!-- block: sample-message-scroller-example -->

<!-- text: related-topics -->

[Scroll Area](scroll-area.md)  ·  [Marker](marker.md)

<!-- section: anatomy -->

## Aufbau

Gib dem Verlauf eine erkennbare Höhe und einen Namen. Halte die Sprungtaste frei von anderen Aktionen. Beim Nachladen früherer Beiträge soll derselbe Text an derselben Stelle im Ausschnitt stehen bleiben.

<!-- section: variants -->

## Varianten

Starte beim letzten Beitrag für eine laufende Unterhaltung, beim Anfang für ein Protokoll oder an einem bekannten Beitrag zum Weiterlesen. Der letzte sichtbare Beitrag ist kein verlässlicher Nachweis, dass alles gelesen wurde.

<!-- block: sample-message-scroller-variants -->

<!-- section: states -->

## Zustände und Interaktion

Die zweite Probe springt zu Lea um 09.02 Uhr. Eine neue Antwort darf die Grenze erst nach Bestätigung verschieben. Halte für «Zum Ende» unter dem Verlauf Platz frei. Am Ziel verschwindet die Taste auch für Vorlesesoftware. Unterbrich das automatische Mitlaufen, sobald jemand zurückwischt. Verzichte bei reduzierter Bewegung auf lange Fahrten.

<!-- section: labels -->

## Beschriftung

«Zur ersten ungelesenen Nachricht» und «Zum Ende» haben unterschiedliche Ziele. Uhrzeit und Person kennzeichnen den erreichten Beitrag.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht die Scrollfläche. Pfeile, Bild auf und Bild ab verschieben den Ausschnitt. Nach dem gezielten Sprung in der zweiten Probe wechseln Pfeil hoch und runter den fokussierten Beitrag. Mit Tab verlässt du den Lesepfad.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne den Bereich als Gespräch. Ein ausdrücklicher Sprung führt auch den Fokus zum Beitrag. Automatisches Folgen lässt den Fokus an der Eingabe. Melde neue Inhalte gebündelt, ohne ältere Beiträge erneut vorzulesen.

<!-- section: sources -->

## Quellen

MessageScroller aus shadcn/ui. Die ungelesene Grenze und die Pfeilnavigation ab dem Sprungziel ergänzt die Anwendung.
