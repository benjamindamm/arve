---
id: shadcn-spinner
title: Spinner
type: component
role: page
parent: shadcn-komponenten
order: 154
pathMode: flat
summary: Kurzes Warten anzeigen und bei Verzögerung, Fehler oder messbarem Fortschritt gezielt weiterführen.
component: spinner
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/spinner
catalogue:
  category: feedback
  description: Kurzes Warten anzeigen und bei Verzögerung, Fehler oder messbarem Fortschritt gezielt weiterführen.
  shape: loading-ring
  keywords: Laden warten beschäftigt Warten Fehler erneut
contract:
  component: spinner
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze den Spinner für laufende Arbeit ohne belastbaren Prozentwert. Bei sofortigem Ergebnis vermeide kurzes Aufblitzen. Ist die spätere Anordnung wichtig, zeigt ein Skeleton schon den Platzbedarf.

<!-- section: example -->

## Beispiel

Die Kontaktabfrage läuft. Mit «Laden abschliessen» erscheint die Liste. Für die Beurteilung bleibt die erste Probe so lange im Wartezustand, bis du den Abschluss auslöst.

<!-- block: sample-spinner-example -->

<!-- text: related-topics -->

[Progress](progress.md)  ·  [Skeleton](skeleton.md)  ·  [Laden und Fortschritt](../patterns/laden-und-fortschritt.md)

<!-- section: anatomy -->

## Aufbau

Platziere das Symbol bei der Aufgabe. Die Referenz nutzt 16 px. Stimme abweichende Grössen auf die benachbarte Schrift ab. Reserviere den Platz im Voraus, damit ein benachbartes Ziel nicht verrutscht.

<!-- section: variants -->

## Varianten

Sobald Gesamtmenge und erledigter Anteil verlässlich gemessen sind, wechsle zu Progress. Bei der Übertragung sind das beispielsweise 8 von 20 MB. Dauert die Arbeit länger als für diese Aktion üblich, ergänze die laufende Phase und gegebenenfalls Abbrechen oder Weiterarbeiten. Erfinde keine Restzeit.

<!-- section: states -->

## Zustände und Interaktion

Starte die zweite Abfrage. Der Spinner endet beim Verbindungsfehler. «Erneut laden» bringt die Kontakte zurück. Erhalte bei Abbruch oder Störung schon vorhandene Eingaben und Ergebnisse. Ein erneuter Tipp während des Abrufs startet keinen zweiten Auftrag.

<!-- block: sample-spinner-states -->

<!-- section: labels -->

## Beschriftung

«Kontakte werden geladen» bleibt auch bei stillstehendem Symbol aussagekräftig. «Verbindung unterbrochen» beschreibt, warum gerade keine Daten vorliegen.

<!-- section: keyboard -->

## Tastatur und Fokus

Die Anzeige selbst hat keinen Tastaturstopp. Lass den Fokus an der auslösenden Aktion und erkläre ihre vorübergehende Sperre. Wiederholen muss auch bei schmaler Breite sichtbar und antippbar sein.

<!-- section: semantics -->

## Semantik und Screenreader

Nutze eine gemeinsame Statusmeldung für Aufgabe und Ergebnis. Bei sichtbarem Meldungstext bleibt das Symbol stumm. Die Drehung liefert keine zusätzliche Information und darf bei reduzierter Bewegung entfallen.

<!-- section: sources -->

## Quellen

Spinner von shadcn/ui. Der Verbindungsabbruch ist lokal simuliert. Seine Dauer ist keine Empfehlung für eine allgemeine Wartezeit.
