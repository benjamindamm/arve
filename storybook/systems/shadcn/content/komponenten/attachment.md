---
id: shadcn-attachment
title: Attachment
type: component
role: page
parent: shadcn-komponenten
order: 108
pathMode: flat
summary: Eine Datei erkennen und genau den betroffenen Anhang öffnen, erneut übertragen oder entfernen.
component: attachment
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/attachment
catalogue:
  category: talk
  description: Eine Datei erkennen und genau den betroffenen Anhang öffnen, erneut übertragen oder entfernen.
  shape: message
  keywords: Datei Dokument Upload Anhang Nachricht Rechte Download
contract:
  component: attachment
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Attachment für einen einzelnen Anhang innerhalb einer Aufgabe. Eine Ablage mit Sortierung, Rechten und vielen Dateieigenschaften braucht eine Liste oder Tabelle.

<!-- section: example -->

## Beispiel

Übertrage nur die Hotelrechnung erneut. Der bereits gespeicherte Bahnbeleg bleibt erhalten. Dateiname, Typ und Grösse unterscheiden beide Belege auch ohne Vorschau.

<!-- block: sample-attachment-example -->

<!-- text: related-topics -->

[Progress](progress.md)  ·  [Empty](empty.md)

<!-- section: anatomy -->

## Aufbau

Dateityp, Name und Status stehen bei der Datei. Halte die Endung sichtbar. Lass lange Dateinamen umbrechen. Öffnen und Entfernen brauchen getrennte Trefferflächen mit Platz für den Finger.

<!-- section: variants -->

## Varianten

Die Zeile passt zu Dokumenten, eine senkrechte Kachel zu einer Vorschau oder einem langen Namen. Verwende default für ausführliche Angaben. sm und xs lohnen sich nur bei genügend Raum für Dateiname und Aktionen.

<!-- block: sample-attachment-variants -->

<!-- section: states -->

## Zustände und Interaktion

Nach dem Hochladen kann die Verarbeitung noch laufen. Melde die Datei erst danach als verfügbar. Bei einem Übertragungsfehler hilft Wiederholen. Bei abgelaufenen Rechten braucht es eine neue Berechtigung. Eine gestellte Anfrage bleibt auch nach dem Wiederherstellen bestehen. Entfernen löst hier die Zuordnung zum Antrag und lässt sich rückgängig machen.

<!-- section: labels -->

## Beschriftung

Stelle Dateityp und Grösse vor einen möglichen Download. «Zugriff anfragen» und «Erneut übertragen» erklären die verschiedenen Folgen besser als «Wiederholen».

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht die Dateiaktionen einzeln. Nach dem Entfernen führt der Fokus zum nächsten Anhang oder bei der letzten Datei zum Rückweg. In der Probe bringt Rückgängig den Fokus zur wiederhergestellten Datei.

<!-- section: semantics -->

## Semantik und Screenreader

Nenne bei gleichen Aktionen jeweils den Dateinamen im zugänglichen Namen. Verbinde die Zustandsmeldung mit der richtigen Datei. Lege keine Schaltfläche in einen Link, der die ganze Kachel umfasst.

<!-- section: sources -->

## Quellen

Attachment von shadcn/ui. Die Beispielbelege, die Rechteanfrage und die Übertragung bleiben lokal.
