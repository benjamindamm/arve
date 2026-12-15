---
id: shadcn-message
title: Message
type: component
role: page
parent: shadcn-komponenten
order: 138
pathMode: flat
summary: Absender, Inhalt, Anhang und Zustellung eines einzelnen Beitrags zusammenhalten.
component: message
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/message
catalogue:
  category: talk
  description: Absender, Inhalt, Anhang und Zustellung eines einzelnen Beitrags zusammenhalten.
  shape: message
  keywords: Nachricht Chat Gespräch Absender Versand Zustellung Antwort
contract:
  component: message
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle Message, wenn die Herkunft oder der Versand einer Aussage zählt. Eine Bubble rahmt den Text ein. Für den Verlauf und den Sprung zu neuen Nachrichten ist der umgebende Gesprächsbereich zuständig.

<!-- section: example -->

## Beispiel

Kopiere Leas Nachricht. Der Text gehört zum Support-Beitrag von 10.24 Uhr. Die Datei bleibt ein separat gekennzeichneter Anhang und wird beim Kopieren ausgelassen.

<!-- block: sample-message-example -->

<!-- text: related-topics -->

[Bubble](bubble.md)  ·  [Message Scroller](message-scroller.md)  ·  [Toast](toast.md)

<!-- section: anatomy -->

## Aufbau

Ordne Absender und Zeit vor dem Inhalt an, danach Anhang, Zustellung und Aktionen. Kennzeichne spätere Korrekturen am Beitrag mit «Bearbeitet» und bei Bedarf der Änderungszeit.

<!-- section: variants -->

## Varianten

start und end unterscheiden die Gesprächsseiten entlang der Leserichtung. Wiederhole bei unmittelbar aufeinanderfolgenden Beiträgen derselben Person den Namen nur dort, wo er zur Orientierung nötig ist. Halte jeden Beitrag dennoch einzeln identifizierbar.

<!-- section: states -->

## Zustände und Interaktion

Sende die Antwort. Während der Anfrage bleibt ein zweiter Tipp wirkungslos. Erst die bestätigte Ablehnung erlaubt «Erneut senden». Der neue Versuch aktualisiert denselben Beitrag. Bei ungewissem Ergebnis zuerst den Versandstand abfragen.

<!-- block: sample-message-states -->

<!-- section: labels -->

## Beschriftung

«Zugestellt» bedeutet, dass die Nachricht angekommen ist. Kennzeichne sie erst nach einer Lesebestätigung als gelesen.

<!-- section: keyboard -->

## Tastatur und Fokus

Text und Zeit erhalten keinen Tabstopp. Tab erreicht Kopieren und Senden. Halte den Fokus auch während einer Wiederholung an der Aktion. Zeige sie dauerhaft, damit der Versand ohne Hover möglich ist.

<!-- section: semantics -->

## Semantik und Screenreader

Fasse Person, Zeit und Inhalt als Beitrag zusammen. Melde den Wechsel des Versandstands einmal direkt an der Antwort. Ein Fehler darf weder den Text entfernen noch den ganzen Verlauf neu ankündigen.

<!-- section: sources -->

## Quellen

Message und Attachment aus shadcn/ui. Die Übertragung ist simuliert. Der erste Sendeversuch schlägt absichtlich fehl.
