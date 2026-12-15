---
id: shadcn-calendar
title: Calendar
type: component
role: page
parent: shadcn-komponenten
order: 114
pathMode: flat
summary: Verfügbare Tage im Monat vergleichen und ein Datum oder einen Zeitraum bewusst auswählen.
component: calendar
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/calendar
catalogue:
  category: choose
  description: Verfügbare Tage im Monat vergleichen und ein Datum oder einen Zeitraum bewusst auswählen.
  shape: calendar
  keywords: Datum Termin Tag Zeitraum Auswahl Kalender Sperre Monatswechsel
contract:
  component: calendar
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Zeige Calendar direkt, wenn Wochentage, Sperren und Nachbartage die Entscheidung bestimmen. Für ein einzelnes Datum in einem längeren Formular spart Date Picker Platz. Bei einem bekannten Geburtsdatum ist eine direkte Eingabe meist schneller.

<!-- section: example -->

## Beispiel

Der 30. November 2026 ist gewählt. Bewege den Fokus mit Pfeil rechts in den Dezember. Der 2. Dezember ist gesperrt. Mit dem zweiten Pfeil rechts erreichst du den 3. Dezember, ohne die Lieferung schon umzubuchen.

<!-- block: sample-calendar-example -->

<!-- text: related-topics -->

[Date Picker](date-picker.md)  ·  [Tastatur und Fokus](#keyboard)

<!-- section: anatomy -->

## Aufbau

Monatskopf und Wochentage rahmen sieben Spalten. Die Vorlage sieht 38 px pro Tag vor, kompakt 28 px und gross 48 px. Die Probe passt die Zellen lokal an den Platz an, bei schmaler Einbettung auf rund 31 px. Gib grösseren Tippzielen Vorrang vor einem zweiten Monat.

<!-- section: variants -->

## Varianten

Eine Pflichtauswahl behält einen gewählten Tag. Eine optionale Wahl darf wieder leer werden. Einzelne unabhängige Tage brauchen eine Mehrfachwahl. Für zusammenhängende Lieferungen wähle einen Bereich mit Anfang und Ende.

<!-- block: sample-calendar-variants -->

<!-- section: states -->

## Zustände und Interaktion

Kennzeichne heute, Fokus, Auswahl und gesperrte Tage getrennt. Die Zeitraumprobe lässt keine Spanne über den 2. Dezember zu. Ein Versuch über die Sperre hinweg beginnt eine neue Auswahl. Benenne die Sperre auch in Textform.

<!-- section: labels -->

## Beschriftung

Die Lieferstelle in Zürich bestimmt «heute» nach ihrer Ortszeit. Die Woche beginnt in dieser Schweizer Probe am Montag. Richte Wochenbeginn und Tagesnamen nach der vereinbarten Region aus. Bestätige Jahr und ausgeschriebenen Monat.

<!-- section: keyboard -->

## Tastatur und Fokus

Ein Tag liegt in der Tabfolge. Links und rechts bewegen den Fokus um einen Tag, hoch und runter um eine Woche. Die Pfeile überspringen Sperren. Bild auf und ab wechseln den Monat, mit Umschalt das Jahr. Pos1 und Ende erreichen die Wochengrenzen. Enter oder Leertaste bestätigen. Ein Tipp auf den sichtbaren 1. Dezember wählt ihn sofort, auch unter dem Novemberkopf.

<!-- section: semantics -->

## Semantik und Screenreader

Beim Monatswechsel bleibt der Fokus auf einem konkreten Tag. Die Monatsüberschrift meldet den Wechsel. Der Tagesname enthält Wochentag und Datum. Die aktuelle Auswahl bleibt auch ausserhalb des Rasters lesbar.

<!-- section: sources -->

## Quellen

Calendar von shadcn/ui mit React DayPicker. In dieser Exportfassung fehlt die Verbindung zum Fokuselement des Tages. Das Beispielpaket ergänzt sie beim Bauen. Prüfe die tatsächliche Fokusbewegung bei einer Übernahme erneut.
