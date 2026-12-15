---
id: shadcn-carousel
title: Carousel
type: component
role: page
parent: shadcn-komponenten
order: 116
pathMode: flat
summary: Gleichartige Vorschauen nacheinander durchsehen, ohne verdeckte Aktionen zu erreichen.
component: carousel
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/carousel
catalogue:
  category: data
  description: Gleichartige Vorschauen nacheinander durchsehen, ohne verdeckte Aktionen zu erreichen.
  shape: content
  keywords: Bild Bilder Galerie Medien Karussell Folie wischen Position
contract:
  component: carousel
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Carousel passt, wenn eine Vorschau allein verständlich ist und die Reihenfolge beim Stöbern hilft. Für einen direkten Vergleich nutze ein Raster. Wichtige Entscheidungen dürfen nicht nur in einer späteren Folie stehen.

<!-- section: example -->

## Beispiel

Blättere von der Übersicht zu den Erträgen. Öffne dort die Summe. Beim Wechsel zu den Kosten ist nur noch die Aktion des Kostenberichts erreichbar.

<!-- block: sample-carousel-example -->

<!-- text: related-topics -->

[Tabs](tabs.md)

<!-- section: anatomy -->

## Aufbau

Halte Vorschau, Position und beide Pfeile im selben Blickfeld. Die Pfeile stehen hier unter dem Inhalt und verdecken weder Titel noch Aktion. Die Vorschau benennt den Inhalt. Nach dem Öffnen steht die genaue Summe beim Bericht.

<!-- section: variants -->

## Varianten

Beide Proben verwenden dieselben drei Berichte ohne Schleife. Am Anfang ist Zurück gesperrt, am Ende Weiter. Eine Schleife eignet sich nur, wenn der Übergang vom letzten zum ersten Inhalt sinnvoll bleibt.

<!-- block: sample-carousel-variants -->

<!-- section: states -->

## Zustände und Interaktion

Wischen und Antippen der Pfeile führen zum selben Ziel. Halte die Seite senkrecht scrollbar. Verzichte bei Lesetexten auf automatische Wechsel. Bei einer automatischen Folge braucht es eine Pause und einen Stopp bei Fokus oder Zeigerkontakt. Erst ein bewusster Neustart setzt die Folge fort.

<!-- section: labels -->

## Beschriftung

«Bericht 2 von 3» zeigt Standort und Umfang. «Erträge öffnen» nennt das Ziel genauer als drei gleiche Aktionen namens «Öffnen».

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht das Karussell, die sichtbare Aktion und beide Pfeile. Links und rechts blättern. Verschwindet der fokussierte Inhalt, führt die Probe den Fokus zum Karussell zurück. Auch bei vertikaler Optik bleiben links und rechts im Export die Blättertasten.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne den Bereich und jede Folie. Ausser Sicht liegende Folien dürfen weder vorgelesen noch mit Tab erreicht werden. Kündige nur die neue Position an. Bei reduzierter Bewegung genügt ein unmittelbarer Wechsel.

<!-- section: sources -->

## Quellen

Carousel aus shadcn/ui mit Embla. Die Probe setzt verdeckte Folien auf inert und erhält die gesperrten Pfeile als erreichbare Orientierungspunkte.
