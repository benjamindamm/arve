---
id: shadcn-sheet
title: Sheet
type: component
role: page
parent: shadcn-komponenten
order: 150
pathMode: flat
summary: Details einer Unterlage am Rand bearbeiten und sicher in die Liste zurückkehren.
component: sheet
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/sheet
catalogue:
  category: navigate
  description: Details einer Unterlage am Rand bearbeiten und sicher in die Liste zurückkehren.
  shape: side-panel
  keywords: Ebene Fenster Seitenpanel Abbruch Fokus
contract:
  component: sheet
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze ein Sheet, wenn eine Aufgabe zu einem Listeneintrag gehört und die Liste als Orientierung sichtbar bleiben soll. Ein dauerhaftes Nebeneinander zweier Arbeitsflächen braucht ein Seitenlayout.

<!-- section: example -->

## Beispiel

Öffne die Details des Lageplans. Ein geänderter Titel blockiert das Archivieren bis zum Speichern. Ohne Änderung führt Archivieren direkt zur nächsten Unterlage.

<!-- block: sample-sheet-example -->

<!-- text: decision-context -->

[Dialog](dialog.md)  ·  [Drawer](drawer.md)

<!-- section: anatomy -->

## Aufbau

Die Kante verbindet die Fläche mit der Seite. Halte den Titel beim Einstieg sichtbar. Lasse auf kleinen Geräten genug Platz für Feld, Fehlermeldung und die Abschlussaktionen oberhalb der Bildschirmtastatur.

<!-- section: variants -->

## Varianten

Rechts ist die Vorgabe. Links und rechts eignen sich für kurze Angaben untereinander, oben und unten für Inhalte mit mehr Breitenbedarf. Wichtig bei längerer Einleitung ist der sichtbare Anfang der Aufgabe.

<!-- block: decision-sheet -->

<!-- section: states -->

## Zustände und Interaktion

Verlassen ohne Änderung schliesst direkt. Bei offenem Entwurf führen Abbrechen, Escape und Tippen ausserhalb zur selben Frage. «Weiterbearbeiten» bewahrt den Titel, «Verwerfen» verwirft nur die Bearbeitung.

<!-- section: labels -->

## Beschriftung

Benenne das Objekt in der Überschrift. Erkläre beim Archivieren, wo es danach zu finden ist. «Abbrechen» ist der sichtbare Schliessweg ohne Wischen.

<!-- section: keyboard -->

## Tastatur und Fokus

Bei kurzer Aufgabe startet der Fokus im Feld, bei erklärungsbedürftiger am Titel. Escape in der Rückfrage führt zum Feld. Nach dem Archivieren geht der Fokus zur verbleibenden Zeile oder zum Leerzustand.

<!-- section: semantics -->

## Semantik und Screenreader

Nutze den Dialognamen und die Beschreibung des Sheets. Solange die modale Fläche offen ist, sind die übrigen Listeneinträge für Tastatur und Vorlesefunktion gesperrt.

<!-- section: sources -->

## Quellen

Sheet aus shadcn/ui auf der Dialoggrundlage von Base UI. Entwurfsschutz und Archivierung sind Entscheidungen der Beispielanwendung.
