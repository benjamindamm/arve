---
id: shadcn-avatar
title: Avatar
type: component
role: page
parent: shadcn-komponenten
order: 109
pathMode: flat
summary: Personen auch ohne Bild eindeutig unterscheiden und ihre Verfügbarkeit erklären.
component: avatar
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/avatar
catalogue:
  category: data
  description: Personen auch ohne Bild eindeutig unterscheiden und ihre Verfügbarkeit erklären.
  shape: portrait
  keywords: Person Profil Bild Absender Kürzel Initialen Status
contract:
  component: avatar
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Avatar erleichtert das Wiedererkennen. Bei Verantwortung, Empfängern oder ähnlichen Namen bleibt der volle Name sichtbar. Ein Bild oder ein Kürzel allein genügt dafür nicht.

<!-- section: example -->

## Beispiel

Wer ist heute für den Bericht erreichbar? Nora Keller und Noah Kunz teilen die Initialen NK. Erst Name, Funktion und Verfügbarkeit unterscheiden sie eindeutig.

<!-- block: sample-avatar-example -->

<!-- text: related-topics -->

[Item](item.md)

<!-- section: anatomy -->

## Aufbau

Plane neben dem Bild Platz für den Namen und unten rechts für ein Abzeichen. In Gruppen dürfen sich die Kreise überlappen. Die Angabe «+3» zählt die drei zusätzlich beteiligten Personen.

<!-- section: variants -->

## Varianten

Bei 16 px Grundschrift passt sm mit 24 px in dichte Listen, default mit 32 px in übliche Zeilen und lg mit 40 px zu hervorgehobenen Personen. Bleibe in einer Liste bei einer Grösse. Passen beide Initialen bei grösserer Schrift nicht in eine Zeile, zeigt die Probe nur den ersten Buchstaben. Der volle Name bleibt lesbar.

<!-- block: sample-avatar-variants -->

<!-- section: states -->

## Zustände und Interaktion

Beim Laden oder Bildfehler bleiben die Initialen stehen. Fehlt auch ein Name, nutze ein neutrales Personenzeichen mit «Unbekannte Person». Leite die Erreichbarkeit nur aus einer aktuellen Angabe ab.

<!-- section: labels -->

## Beschriftung

«Heute erreichbar» ergänzt den Punkt. Bei einer Gruppe nennt «Fünf Beteiligte» den Gesamtumfang. Ein Kontaktweg zu einzelnen Personen erfordert ihre Namen.

<!-- section: keyboard -->

## Tastatur und Fokus

Das Bild selbst ist kein Tabstopp. Öffnet sich ein Profil, verlinke den Namen und das Bild als gemeinsames Ziel. Ein Tipp muss ohne vorherige Vorschau ans Ziel führen.

<!-- section: semantics -->

## Semantik und Screenreader

Neben ausgeschriebenen Namen sind Bild, Kürzel und Punkt dekorativ. Blende sie für die Vorlesefunktion aus. Ein alleinstehendes interaktives Bild braucht den Namen der Person und ein erkennbares Ziel.

<!-- section: sources -->

## Quellen

Avatar, AvatarFallback und AvatarGroup von shadcn/ui. Die Anwendung ergänzt Status, Personenzahl und Ersatztext. Die Restzahl hat in der Probe einen dunkleren Text für mehr Kontrast.
