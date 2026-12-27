---
id: shadcn-skeleton
title: Skeleton
type: component
role: page
parent: shadcn-komponenten
order: 152
pathMode: flat
summary: Beim Laden die Form des erwarteten Inhalts zeigen und fertige Zeilen nutzbar lassen.
component: skeleton
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/skeleton
catalogue:
  category: feedback
  description: Beim Laden die Form des erwarteten Inhalts zeigen und fertige Zeilen nutzbar lassen.
  shape: placeholder
  keywords: Laden warten Platzhalter Ladebild Liste Nachladen
contract:
  component: skeleton
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Skeleton, wenn die Form des Ergebnisses bekannt ist. Bei unbekannter Struktur passt ein Spinner mit Aufgabentext. Eine bereits geladene Liste sollte bei der Aktualisierung lesbar bleiben.

<!-- section: example -->

## Beispiel

Schliesse das Laden ab. Die Kreise werden zu Profilen, die Balken zu Namen. Vergleiche die Höhe der Zeilen vor und nach dem Laden. Die nächste Aktion soll an ihrem Platz bleiben. Die Probe betont die Platzhalter, damit du ihre Kanten vergleichen kannst.

<!-- block: sample-skeleton-example -->

<!-- text: related-topics -->

[Spinner](spinner.md)  ·  [Laden und Fortschritt](../patterns/laden-und-fortschritt.md)

<!-- section: anatomy -->

## Aufbau

Richte Platzhalter an den späteren Inhalten aus. Bei 16 px Grundschrift ist die Kontaktzeile 40 px hoch. Der Kreis reserviert 32 px für das Profilbild, die 16 px hohe Linie den Platz für den Namen. Beide beginnen dort, wo nach dem Laden Bild und Name stehen.

<!-- section: variants -->

## Varianten

Beim ersten Abruf sind beide Kontakte unbekannt. Beim Nachladen ist Nora Keller bereits da. Öffne währenddessen ihre Angaben und schliesse den Abruf ab. Nur der noch fehlende Kontakt braucht einen Platzhalter.

<!-- block: sample-skeleton-variants -->

<!-- section: states -->

## Zustände und Interaktion

Ersetze jede fertige Zeile einzeln. Bei einem Fehler bleiben geladene Kontakte stehen. Zeige an der offenen Stelle die Möglichkeit zur Wiederholung. Bei reduzierter Bewegung genügt eine ruhige Fläche ohne Pulsieren.

<!-- section: labels -->

## Beschriftung

«Kontakte werden geladen» nennt den Bereich. «2 Kontakte geladen» bestätigt das Ergebnis. Leite die genaue Anzahl nur aus einer bekannten Menge ab.

<!-- section: keyboard -->

## Tastatur und Fokus

Platzhalter sind keine Ziele für Tab oder Tipp. Bestehende Aktionen bleiben erreichbar. Lass beim Ersetzen der nächsten Zeile den Fokus am bereits gewählten Kontakt.

<!-- section: semantics -->

## Semantik und Screenreader

Verberge die Formen für die Vorlesefunktion. Kennzeichne die befüllte Liste während des Abrufs als beschäftigt. Ein gemeinsamer Status ausserhalb davon genügt für Beginn und Abschluss.

<!-- section: sources -->

## Quellen

Skeleton aus shadcn/ui. Formen und Zeilenhöhe sind an die Kontaktliste angepasst. Der erste Abschluss erfolgt zur Beobachtung von Hand.
