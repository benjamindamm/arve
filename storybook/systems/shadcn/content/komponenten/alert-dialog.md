---
id: shadcn-alert-dialog
title: Alert Dialog
type: component
role: page
parent: shadcn-komponenten
order: 106
pathMode: flat
summary: Eine irreversible Aktion mit einer eindeutigen Rückfrage absichern.
component: alert-dialog
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/alert-dialog
catalogue:
  category: feedback
  description: Eine irreversible Aktion mit einer eindeutigen Rückfrage absichern.
  shape: confirmation
  keywords: Löschen Warnung Fehler bestätigen Abbrechen Dialog unwiderruflich löschen
contract:
  component: alert-dialog
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Alert Dialog verlangt eine kurze, ausdrückliche Entscheidung mit Folgen. Frage beim Schliessen eines Formulars nur nach, wenn Änderungen verloren gehen. «Weiterbearbeiten» erhält die Eingabe. Bei leicht umkehrbaren Aktionen genügt oft «Rückgängig».

<!-- section: example -->

## Beispiel

Lösche im Beispiel das Projekt «Sommerfest» oder brich ab. Die Frage bezieht sich auf das ganze Projekt einschliesslich seiner Dateien.

<!-- block: sample-alert-dialog-example -->

<!-- text: decision-context -->

[Alert](alert.md)  ·  [Dialog](dialog.md)

<!-- section: anatomy -->

## Aufbau

Frage, betroffene Daten und zwei eindeutige Aktionen genügen. Halte die sichere Aktion zuerst erreichbar. Auch bei wenig Platz müssen sich beide Ziele einzeln antippen lassen.

<!-- section: variants -->

## Varianten

Die Standardbreite reicht bis 424 px. Die kleine Form mit höchstens 320 px passt zu einer knappen Frage. Die zweite Probe betrifft eine einzelne Unterlage und zeigt auch den Fehler beim ersten Versuch.

<!-- block: decision-alert-dialog -->

<!-- section: states -->

## Zustände und Interaktion

Abbrechen lässt die Unterlage stehen. Nach einem fehlgeschlagenen Versuch bleibt die Rückfrage offen. Ermögliche einen erneuten Versuch. Sperre eine noch laufende Anfrage gegen Doppeltippen.

<!-- section: labels -->

## Beschriftung

«Unterlage löschen» entfernt alle Fassungen. Für eine entfernbare Verknüpfung wäre «Aus Liste entfernen» genauer. Beschreibe den Verlust im Satz unter der Frage.

<!-- section: keyboard -->

## Tastatur und Fokus

Die kurze Rückfrage startet auf «Abbrechen». Escape bricht ab. Nach dem Löschen folgt der Fokus der nächsten Unterlage oder der Überschrift der leeren Liste. Für längere Erklärungen oder mehrere Fragen wähle einen Dialog. Fokussiere dort zuerst den Titel am oberen Rand, damit der Anfang beim Öffnen sichtbar und in Lesereihenfolge bleibt.

<!-- section: semantics -->

## Semantik und Screenreader

Der Alert Dialog benötigt einen zugänglichen Titel und die Beschreibung der Folge. Halte die Fehlermeldung im Dialog und lass sie einmal ansagen.

<!-- section: sources -->

## Quellen

AlertDialog und Button aus dem shadcn/ui-Export. Die Anwendung entscheidet über Erfolg, Fehler und das Schliessen nach der Antwort.
