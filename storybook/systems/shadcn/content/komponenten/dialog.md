---
id: shadcn-dialog
title: Dialog
type: component
role: page
parent: shadcn-komponenten
order: 125
pathMode: flat
summary: Eine kurze Aufgabe über der Seite bearbeiten und ungespeicherte Eingaben schützen.
component: dialog
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/dialog
catalogue:
  category: navigate
  description: Eine kurze Aufgabe über der Seite bearbeiten und ungespeicherte Eingaben schützen.
  shape: dialog
  keywords: Fenster Modal Formular bestätigen Abbrechen Entwurfsverlust Archivieren
contract:
  component: dialog
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Öffne einen Dialog, wenn die Person eine begrenzte Aufgabe abschliessen soll, bevor sie auf der Seite weiterarbeitet. Für eine einzelne Zusatzinfo genügt ein Popover. Mehrere voneinander abhängige Schritte brauchen eine eigene Seite.

<!-- section: example -->

## Beispiel

Ändere «Lageplan» und drücke zweimal Escape. Du landest mit deinem neuen Titel im Feld. Erst «Verwerfen» löscht die Eingabe.

<!-- block: sample-dialog-example -->

<!-- text: decision-context -->

[Alert Dialog](alert-dialog.md)

<!-- section: anatomy -->

## Aufbau

Der Titel nennt Objekt und Aufgabe. Halte Eingabe, Fehlermeldung und Abschluss beieinander. Lass zwischen «Abbrechen» und der verlustreichen Aktion genug Platz für den Finger.

<!-- section: variants -->

## Varianten

Die Probe setzt den Fokus auch bei Berührung ausdrücklich ins Feld. Wenn erst eine Erklärung gelesen werden soll, bleibt die Bildschirmtastatur mit Fokus auf dem Titel geschlossen.

Modal sperrt die Seite dahinter. Nichtmodal eignet sich für eine parallele Aufgabe. Die Einstellung trap-focus hält die Tastatur innen, lässt Zeiger und Seitenscrollen aber zu.

<!-- block: decision-dialog -->

<!-- section: states -->

## Zustände und Interaktion

Prüfe alle Ausgänge gemeinsam. Ohne Änderung schliesst «Abbrechen» direkt. Mit Änderung führt auch ein Tipp ausserhalb zur Rückfrage. «Weiterbearbeiten» erhält den Text. Archivieren ist erst nach dem Speichern wieder möglich.

<!-- section: labels -->

## Beschriftung

«Archivieren» verschiebt die Unterlage. «Verwerfen» betrifft nur den neuen Titel. Nenne im Fehlerfall die erforderliche Korrektur direkt unter dem Feld.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab und Umschalt+Tab bleiben im modalen Dialog. Escape in der Rückfrage bringt den Fokus zurück ins Feld. Nach dem Speichern führt er zum Auslöser. Fällt dieser weg, folgt der nächste Eintrag, am Listenende der vorherige. Bei leerer Liste erhält die Überschrift den Fokus.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne den Dialog über seinen sichtbaren Titel. Die Beschreibung erläutert die Folge. Beim Wechsel zur Rückfrage müssen Frage und sichere Aktion zusammen wahrnehmbar sein. Verbinde einen Eingabefehler mit dem betroffenen Feld.

<!-- section: sources -->

## Quellen

Dialog aus shadcn/ui auf Base UI. Die Rückfrage, der Speicherschutz und die Auswahl des nächsten Eintrags gehören zum Beispiel.
