---
id: shadcn-aspect-ratio
title: Aspect Ratio
type: component
role: page
parent: shadcn-komponenten
order: 107
pathMode: flat
summary: Die Fläche für ein Medium vor dem Laden festlegen und den entscheidenden Ausschnitt erhalten.
component: aspect-ratio
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/aspect-ratio
catalogue:
  category: data
  description: Die Fläche für ein Medium vor dem Laden festlegen und den entscheidenden Ausschnitt erhalten.
  shape: content
  keywords: Bild Video Medien Format Seitenverhältnis Bildausschnitt Beschnitt Vorschau
contract:
  component: aspect-ratio
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Aspect Ratio, wenn die Breite variabel und das Seitenverhältnis bekannt ist. Bei Belegen, Plänen und Diagrammen dürfen Randangaben nicht abgeschnitten werden. Zeige dann das ganze Motiv mit freiem Rand.

<!-- section: example -->

## Beispiel

Vergleiche die beiden Ufer des Bergsees. 16∶9 zeigt die ganze Breite. Im mittigen 4∶3-Ausschnitt fehlt auf beiden Seiten ein Teil des Ufers.

<!-- block: sample-aspect-ratio-example -->

<!-- text: related-topics -->

[Avatar](avatar.md)

<!-- section: anatomy -->

## Aufbau

Die Breite ergibt mit dem Verhältnis die Höhe. Bei 320 px Breite benötigt 16∶9 genau 180 px, 4∶3 dagegen 240 px. Der Rahmen reserviert diesen Raum vor dem Laden. Das Medium bestimmt, ob beschnitten oder eingepasst wird.

<!-- section: variants -->

## Varianten

Behalte das Verhältnis auf kleinen Geräten bei, solange der wichtige Bildteil erkennbar bleibt. In der 4∶3-Vorschau verschwindet der Baum links beim Beschneiden. Beim Einpassen bleibt er sichtbar, dafür entstehen freie Ränder. Ein Quadrat eignet sich für mittige Motive, 9∶16 für Hochformat, 21∶9 für einen breiten Ausschnitt.

<!-- block: sample-aspect-ratio-variants -->

<!-- section: states -->

## Zustände und Interaktion

Nutze beim Laden und bei fehlendem Medium dieselbe Fläche. Bei einem anderen Ausschnitt den Schwerpunkt ausdrücklich setzen. Eine Vergrösserung braucht einen sichtbaren Weg, der auch per Tipp erreichbar ist.

<!-- section: labels -->

## Beschriftung

Die Bildunterschrift erklärt den Bezug zum Inhalt. In der Probe benennt sie das Verhältnis. Für ein komplexes Motiv gehört eine ausführliche Erklärung oder Datentabelle unmittelbar daneben.

<!-- section: keyboard -->

## Tastatur und Fokus

Der reine Rahmen braucht keinen Fokus. Bei verlinkten Motiven oder Videos müssen die wirklichen Bedienelemente erreichbar und ihre Fokusringe auch am beschnittenen Rand sichtbar bleiben.

<!-- section: semantics -->

## Semantik und Screenreader

Gib dem Bild die passende Textalternative, dem eingebetteten Inhalt einen Titel. Die Dekoration um das Medium bleibt stumm. Ein Bildtext beschreibt nur, was im gezeigten Ausschnitt tatsächlich erkennbar ist.

<!-- section: sources -->

## Quellen

AspectRatio von shadcn/ui. Die identische Vektorgrafik füllt beide Rahmen mit mittigem Beschnitt. Die schmalen Vorschaubreiten sind lokal gewählt.
