---
id: shadcn-marker
title: Marker
type: component
role: page
parent: shadcn-komponenten
order: 136
pathMode: flat
summary: Eine Grenze im Gespräch markieren, die auch bei neuen Beiträgen an ihrem Platz bleibt.
component: marker
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/marker
catalogue:
  category: talk
  description: Eine Grenze im Gespräch markieren, die auch bei neuen Beiträgen an ihrem Platz bleibt.
  shape: reading-mark
  keywords: Nachricht Chat Gespräch Markierung Lesestand Grenze ungelesen Verlauf
contract:
  component: marker
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Marker für eine kurze Einordnung im laufenden Inhalt. Die Markierung sagt, wo etwas beginnt oder wie viel hinzugekommen ist. Ein Sprung dorthin braucht eine eigene Aktion.

<!-- section: example -->

## Beispiel

Merke dir Noahs Beitrag um 09.10 Uhr. Er steht unmittelbar nach der Grenze. Erst «Als gelesen markieren» entfernt diese Grenze und bestätigt den neuen Stand.

<!-- block: sample-marker-example -->

<!-- text: related-topics -->

[Separator](separator.md)  ·  [Button](button.md)  ·  [Message Scroller](message-scroller.md)

<!-- section: anatomy -->

## Aufbau

Setze die Markierung vor den ersten ungelesenen Beitrag. Der Zähler am Ende gehört zur Gruppe. Beide bleiben beim Umbruch zusammen mit dem benachbarten Text lesbar.

<!-- section: variants -->

## Varianten

separator kennzeichnet den Übergang zwischen zwei Abschnitten. default fügt eine schlichte Notiz ein, border betont sie durch eine Linie. Um 09.12 Uhr ist der Zähler höher, die Grenze vor Noah bleibt gleich.

<!-- block: sample-marker-variants -->

<!-- section: states -->

## Zustände und Interaktion

Neue Beiträge oder nachgeladene ältere Nachrichten verschieben den Lesestand nicht. Verankere die Grenze an der Kennung des Beitrags. Lege fest, wann die Person einen Beitrag als gelesen markiert. Die Probe verlangt eine ausdrückliche Handlung.

<!-- section: labels -->

## Beschriftung

«Ab hier ungelesen» benennt die Richtung. «Ein neuer Beitrag» und «Zwei neue Beiträge» nennen die Menge. Ein zusätzlicher Uhrzeitstempel allein würde den Lesestand offenlassen.

<!-- section: keyboard -->

## Tastatur und Fokus

Die Grenze selbst bleibt ausserhalb der Tabfolge. Eine Aktion zum Bestätigen muss separat mit Tastatur und Tipp erreichbar sein. Ein Gespräch mit vielen Beiträgen braucht zusätzlich einen Sprung zum ersten ungelesenen Beitrag.

<!-- section: semantics -->

## Semantik und Screenreader

Der Marker bleibt Teil des Leseflusses. Melde eine Änderung der Anzahl als kurzen Status. Vermeide, dass der gesamte Verlauf mit jeder Aktualisierung erneut vorgelesen wird.

<!-- section: sources -->

## Quellen

Marker und MarkerContent aus shadcn/ui. Der Lesestand und die Bestätigung werden hier von der Anwendung geführt.
