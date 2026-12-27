---
id: shadcn-date-picker
title: Date Picker
type: component
role: page
parent: shadcn-komponenten
order: 124
pathMode: flat
summary: Ein Datum im Formular auswählen und nach dem Schliessen Aufgabe und Wert wiederfinden.
component: date-picker
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/date-picker
catalogue:
  category: choose
  description: Ein Datum im Formular auswählen und nach dem Schliessen Aufgabe und Wert wiederfinden.
  shape: date-field
  keywords: Datum Termin Tag Zeitraum Auswahl Kalender Lieferdatum Datumswahl
contract:
  component: date-picker
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Date Picker für eine gelegentliche Datumswahl im Formular. Wer Termine oder mehrere Wochen intensiv vergleicht, profitiert vom ständig sichtbaren Kalender. Bei schon bekanntem Datum prüfe eine direkte Texteingabe.

<!-- section: example -->

## Beispiel

Öffne «Lieferdatum · 30. November 2026». Gehe mit den Pfeilen in den Dezember und brich mit Escape ab. Der Novembertermin bleibt erhalten. Wiederhole den Weg und bestätige den 3. Dezember.

<!-- block: sample-date-picker-example -->

<!-- text: related-topics -->

[Calendar](calendar.md)  ·  [Tastatur und Fokus](#keyboard)

<!-- section: anatomy -->

## Aufbau

Der Knopf verbindet Feldname, Wert und Kalendersymbol. Die Fläche öffnet in seiner Nähe. Halte den Monat und den Schliessweg auch auf einem kleinen Gerät erreichbar. Ein Tipp auf das Symbol zählt wie ein Tipp auf den Wert.

<!-- section: variants -->

## Varianten

Das vereinbarte Datum bleibt bei einem Abbruch erhalten. Die optionale Probe beginnt mit «Datum wählen». Ein ausgesuchter Tag lässt sich dort über «Datum löschen» wieder entfernen. Bei Zeiträumen müssen beide Grenzen in den Auslöser passen.

<!-- block: sample-date-picker-variants -->

<!-- section: states -->

## Zustände und Interaktion

Antippen oder Bestätigen eines verfügbaren Tages übernimmt den Wert und schliesst die Fläche. Schliessen ohne Wahl lässt den Wert stehen. Nenne einen gesperrten Termin vor dem Öffnen. Prüfe bei einer Pflichtangabe, ob sie vor dem Speichern weiterhin zulässig ist.

<!-- section: labels -->

## Beschriftung

Am Schweizer Lieferort beginnt die Woche hier am Montag. Für die Tagesgrenze gilt die Ortszeit von Zürich. Stimme Datumsformat und Wochenbeginn mit der Region ab. «3. Dezember 2026» verhindert die Verwechslung von Monat und Tag.

<!-- section: keyboard -->

## Tastatur und Fokus

Enter öffnet am gewählten Tag. Links und rechts bewegen um einen Tag, oben und unten um eine Woche. Bild auf und ab wechseln den Monat. Der 2. Dezember wird übersprungen. Nach Enter oder Escape kehrt der Fokus zum Auslöser zurück.

<!-- section: semantics -->

## Semantik und Screenreader

Gib der offenen Fläche einen Namen. Der Monatswechsel wird im Kalender angekündigt. Nach der Rückkehr sind «Lieferdatum» und der tatsächlich gewählte Wert gemeinsam zugänglich, auch wenn die Datumswahl leer ist.

<!-- section: sources -->

## Quellen

Date Picker kombiniert hier Button, Popover und Calendar aus shadcn/ui. Die lokale Bindung am Tagesbutton korrigiert den fehlenden Fokusverweis des ursprünglichen Exports. Das automatische Schliessen nach Wahl ist eine Anwendungsentscheidung.
