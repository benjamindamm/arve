---
id: shadcn-progress
title: Progress
type: component
role: page
parent: shadcn-komponenten
order: 144
pathMode: flat
summary: Fortschritt mit einer belastbaren Gesamtmenge zeigen und bei unbekanntem Umfang offenlassen.
component: progress
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/progress
catalogue:
  category: feedback
  description: Fortschritt mit einer belastbaren Gesamtmenge zeigen und bei unbekanntem Umfang offenlassen.
  shape: progress-track
  keywords: Laden Upload Datei Fortschritt warten Dauer Abbrechen
contract:
  component: progress
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle Progress für einen Vorgang, dessen Fortgang wichtig ist. Bei kurzer Wartezeit ohne messbaren Anteil genügt ein Spinner. Verschiedene Arbeitsschritte mit eigenen Ergebnissen brauchen einen Ablauf.

<!-- section: example -->

## Beispiel

8 von 20 MB sind übertragen. Mit «Weitere 4 MB» steigt der Anteil von 40 auf 60 Prozent. Datei und Bezugsgrösse bleiben sichtbar. Nach 20 MB kannst du die Probe zurücksetzen.

<!-- block: sample-progress-example -->

<!-- text: related-topics -->

[Spinner](spinner.md)  ·  [Slider](slider.md)  ·  [Laden und Fortschritt](../patterns/laden-und-fortschritt.md)

<!-- section: anatomy -->

## Aufbau

Die Bezeichnung nennt die Aufgabe, der Balken den Anteil. Der Text ergänzt die Einheit. Nutze dieselbe Gesamtmenge für Zahl und Füllung. Halte Abbrechen auch bei wenig Platz getrennt vom Balken erreichbar.

<!-- section: variants -->

## Varianten

Starte die zweite Übertragung. Während die Grösse ermittelt wird, hat der Balken keinen Zahlenwert. Erst nach der Messung erscheinen 40 Prozent. Das mittlere Segment der unbestimmten Darstellung ist kein Messwert.

<!-- block: sample-progress-variants -->

<!-- section: states -->

## Zustände und Interaktion

Abbrechen stoppt die Übertragung, die Datei bleibt ausgewählt. Bei einem Fehler ersetze den laufenden Balken durch Ursache und nächsten Schritt. Erst die bestätigte Verfügbarkeit schliesst die Aufgabe ab, wenn nach dem Upload noch eine Prüfung folgt.

<!-- section: labels -->

## Beschriftung

«8 von 20 MB übertragen» beschreibt die tatsächliche Arbeit. Eine Restzeit darf nur auf einer verlässlichen Schätzung beruhen. Nenne nach Abbruch, ob ein Neustart oder eine Fortsetzung möglich ist.

<!-- section: keyboard -->

## Tastatur und Fokus

Der Balken selbst ist passiv. Tab erreicht die Aktionen. Nach Abbrechen bleibt der Neustart erreichbar. Ein Tipp auf die Schiene verändert den Wert nicht.

<!-- section: semantics -->

## Semantik und Screenreader

Ordne der Fortschrittsanzeige die Aufgabe zu. Bei unbekannter Dauer entfällt der aktuelle Zahlenwert. Kündige Beginn, Wechsel zur Messung, Störung und Abschluss an. Vermeide eine eigene Ansage für jedes Datenpaket.

<!-- section: sources -->

## Quellen

Progress aus shadcn/ui. Die Probe simuliert die Übertragung von 20 MB. Eine verstärkte Kontur macht die gesamte Strecke des Balkens sichtbar.
