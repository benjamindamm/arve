---
id: shadcn-accordion
title: Accordion
type: component
role: page
parent: shadcn-komponenten
order: 104
pathMode: flat
summary: Mehrere Fragen überblicken und nur die gerade benötigten Antworten öffnen.
component: accordion
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/accordion
catalogue:
  category: navigate
  description: Mehrere Fragen überblicken und nur die gerade benötigten Antworten öffnen.
  shape: expand-rows
  keywords: aufklappen zuklappen FAQ Details Fragen Antworten Baumansicht
contract:
  component: accordion
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Setze ein Accordion für gleichrangige Fragen ein. Eine einzelne Ergänzung passt in ein Collapsible. Wer durch Ordner und Unterordner navigiert, braucht eine Baumansicht. Eine Kursabsage muss schon vor dem Öffnen lesbar sein.

<!-- section: example -->

## Beispiel

Suche die Anreise und prüfe gleichzeitig, was du mitbringen musst. Die Absage steht über den Fragen. Die gesperrte Abmeldung hat einen sichtbaren Ersatzweg.

<!-- block: sample-accordion-example -->

<!-- text: related-topics -->

[Collapsible](collapsible.md)

<!-- section: anatomy -->

## Aufbau

Die ganze Frage öffnet die Antwort. Lass lange Fragen umbrechen und reserviere eine eigene Spalte für den Pfeil. Ein Tipp am Zeilenende muss dasselbe tun wie ein Tipp auf den Text.

<!-- section: variants -->

## Varianten

Eine offene Antwort spart Platz, wenn du nur eine ausführliche Erklärung nachschlägst. Braucht jemand zwei Angaben zusammen, lass mehrere offen. Öffne in beiden Gruppen die Materialfrage und vergleiche, wo die Anreise sichtbar bleibt.

<!-- block: sample-accordion-variants -->

<!-- section: states -->

## Zustände und Interaktion

Halte beim Öffnen die Frage im Blick. Die Referenz entfernt die Antwort beim Schliessen. Mit keepMounted bleiben lokale Eingaben verborgen erhalten. Ein Ausdruck im geschlossenen Zustand lässt Antworten aus. Öffne für eine vollständige Druckansicht alle Abschnitte und stelle danach die bisherige Auswahl wieder her.

<!-- section: labels -->

## Beschriftung

«Was bringe ich mit?» bleibt offen und geschlossen verständlich. Vermeide mehrere Fragen mit demselben Titel «Weitere Informationen».

<!-- section: keyboard -->

## Tastatur und Fokus

Tab und Umschalt+Tab erreichen die Fragen und die Aktionen in offenen Antworten. Enter oder Leertaste schalten um. Pfeiltasten, Pos1 und Ende wechseln hier keine Fragen. Beim Schliessen darf der Fokus nicht in der verborgenen Antwort bleiben.

<!-- section: semantics -->

## Semantik und Screenreader

Der Auslöser sitzt im Export in einer Überschrift der dritten Ebene. Stelle die Gruppe unter eine passende Überschrift zweiter Ebene. Der Button meldet offen oder geschlossen. Die Referenz benennt jede offene Antwort als Region. Das lohnt sich besonders bei umfangreichen Antworten mit Unterabschnitten. Viele sehr kurze Regionen erschweren die Orientierung.

<!-- section: sources -->

## Quellen

Accordion von shadcn/ui mit Base UI. Der Kurs und der Abmeldeschluss sind Beispieldaten.
