---
id: shadcn-toast
title: Toast
type: component
role: page
parent: shadcn-komponenten
order: 158
pathMode: flat
summary: Kurz über eine abgeschlossene Aktion informieren und den Rückweg im Inhalt erhalten.
component: toast
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/toast
catalogue:
  category: feedback
  description: Kurz über eine abgeschlossene Aktion informieren und den Rückweg im Inhalt erhalten.
  shape: feedback
  keywords: Fehler Erfolg gespeichert Benachrichtigung Rückmeldung Rückgängig
contract:
  component: toast
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Toast eignet sich für eine kurze Rückmeldung, wenn die Person ohne Antwort weiterarbeiten kann. Fehler, die eine Korrektur verlangen, bleiben beim betroffenen Eintrag.

<!-- section: example -->

## Beispiel

Schliesse den Hinweis zur Sitzungsnotiz. Du kannst sie im Archiv weiterhin wiederherstellen. Die Schliessaktion entfernt nur die Meldung.

<!-- block: sample-toast-example -->

<!-- text: related-topics -->

[Alert](alert.md)  ·  [Alert Dialog](alert-dialog.md)

<!-- section: anatomy -->

## Aufbau

Nutze einen kurzen Titel, bei Bedarf einen Satz und höchstens eine passende Folgeaktion. Platziere die Meldung so, dass sie weder den letzten Listeneintrag noch eine Aktion über der Bildschirmtastatur verdeckt.

<!-- section: variants -->

## Varianten

Fasse gleichartige Erfolge zusammen. Zwei archivierte Notizen brauchen nur eine Erfolgsmeldung. Bleibt «Budget» übrig, braucht dieser Fehler einen eigenen, dauerhaft auffindbaren Weg zum Wiederholen. Gib dem Toast einen deckenden Grund. Prüfe Text, Rand und Schliessaktion auch über wechselnden Fotos und in beiden Themes.

<!-- block: sample-toast-variants -->

<!-- section: states -->

## Zustände und Interaktion

Ein Toast schliesst regulär nach fünf Sekunden. Zeigerkontakt und Fokus im Meldungsbereich pausieren den Ablauf. Die erste Probe bleibt zum Ausprobieren stehen. Wischen oder Tippen zum Schliessen darf keine Archivierung rückgängig machen.

<!-- section: labels -->

## Beschriftung

«2 Notizen archiviert» nennt die erfolgreiche Menge. «Budget konnte nicht archiviert werden» nennt den Ausnahmefall. Vermeide unklare Gesamterfolge.

<!-- section: keyboard -->

## Tastatur und Fokus

Die Meldung erscheint, ohne den Fokus zu übernehmen. F6 führt zum Meldungsbereich. Escape führt von dort zurück und lässt den Hinweis stehen. Gehe nach F6 mit Tab in die Meldung. Jetzt schliesst Escape den Hinweis und bringt den Fokus im zweiten Beispiel zu «Archiv» zurück. Die Wiederherstellung bleibt im Archiv möglich.

<!-- section: semantics -->

## Semantik und Screenreader

Unterbrich nur, wenn sofortiges Handeln einen Datenverlust verhindert. Gib blockierende Fehler vor gesammelten Erfolgen aus. Hier beschreibt der Fehler zu «Budget» die fokussierte Überschrift «Archiv». Ein zusätzlicher Alarm würde denselben Fehler doppelt ansagen.

<!-- section: sources -->

## Quellen

Toaster und Toast-Manager aus shadcn/ui. Die Beispiele verwenden nur lokale Notizen. Der erste Hinweis hat keine Zeitbegrenzung.
