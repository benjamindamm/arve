---
id: shadcn-bubble
title: Bubble
type: component
role: page
parent: shadcn-komponenten
order: 112
pathMode: flat
summary: Beiträge eines Gesprächs visuell gruppieren und Reaktionen der richtigen Aussage zuordnen.
component: bubble
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/bubble
catalogue:
  category: talk
  description: Beiträge eines Gesprächs visuell gruppieren und Reaktionen der richtigen Aussage zuordnen.
  shape: message
  keywords: Nachricht Chat Gespräch Reaktion Sprechblase
contract:
  component: bubble
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Die Bubble fasst eine kurze Aussage ein. Für Absender, Zeit, Dateien oder Versandstatus verwende einen vollständigen Nachrichtenbeitrag. Eine Blase allein erklärt keinen Gesprächsverlauf.

<!-- section: example -->

## Beispiel

Lea meldet den fertigen Bericht. Reagiere mit «Danke». Nur die Zahl an Leas Aussage ändert sich. Ein zweiter Tipp zieht deine Reaktion zurück.

<!-- block: sample-bubble-example -->

<!-- text: related-topics -->

[Alert](alert.md)  ·  [Card](card.md)  ·  [Message](message.md)

<!-- section: anatomy -->

## Aufbau

Stelle Absender und Zeit vor die zugehörige Gruppe. Verwende Anfang und Ende der Leserichtung für die Ausrichtung. Reserviere Raum für Reaktionen, auch wenn Text umbricht. Die Probe setzt sie unter den Text.

<!-- section: variants -->

## Varianten

Die Probe kombiniert muted für Leas Beitrag mit default für die Antwort. Eine kräftige Fehlerfarbe passt erst bei einer wirklichen Störung. Verlasse dich für die Zuordnung auf den Namen.

<!-- block: sample-bubble-variants -->

<!-- section: states -->

## Zustände und Interaktion

Fasse direkt aufeinanderfolgende Aussagen derselben Person zusammen. Wiederhole den Namen nach einem Sprecherwechsel oder einer längeren Pause. Bei einer ausgehenden Nachricht gehören «Wird gesendet», «Zugestellt» und «Nicht zugestellt» zum Beitrag.

<!-- section: labels -->

## Beschriftung

Die zweite Probe ergänzt «Bitte lies auch den Anhang». Das Danke bezieht sich weiterhin auf den fertigen Bericht. Benenne eine Reaktion so, dass auch ohne Blick auf ihre Position klar ist, wem sie gilt.

<!-- section: keyboard -->

## Tastatur und Fokus

Nur die Aktion wird mit Tab erreicht. Enter und Leertaste ändern den eigenen Reaktionszustand. Lass die Aktion auch ohne Hover erreichbar. Vermeide einen zusätzlichen Tabstopp an jeder Textblase.

<!-- section: semantics -->

## Semantik und Screenreader

Ein Beitrag mit Person und Zeit bildet die Einheit für das Durchgehen eines langen Gesprächs. Der Reaktionsknopf meldet, ob die eigene Reaktion gesetzt ist. Halte die Leserichtung im Dokument chronologisch.

<!-- section: sources -->

## Quellen

Bubble und BubbleGroup aus shadcn/ui. Artikel gruppieren die Aussagen. Die umrandete Reaktion unter der Nachricht ist eine lokale Lösung für enge Breiten.
