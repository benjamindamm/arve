---
id: shadcn-barrierefreiheit
title: Barrierefreiheit und inklusive Gestaltung
type: foundation
role: page
parent: shadcn-grundlagen
order: 101
pathMode: ancestry
summary: Prüfe ein Formular mit Tastatur, Screenreader und Vergrösserung. Vier Aufgaben zeigen, worauf es bei Labels, Fokus, Fehlern und Ergebnissen ankommt.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/grundlagen/barrierefreiheit
---

<!-- text: beispiel -->

## Ein Formular ohne Maus ausfüllen

Beginne mit dem Problem, das du beobachtet hast. Fehlt die Orientierung im Formular, ist die Meldung unklar oder scheitert die Bedienung?

Sende das leere Formular ab. Ergänze zuerst das Team, dann den Projektnamen. Wechsle die simulierte Antwort, um die Rückmeldungen zu vergleichen.

```arve-demo
form
```

<!-- text: regeln -->

## Vier Prüfungen am Formular

Prüfe den gesamten Weg von der ersten Eingabe bis zum Ergebnis.

1. Tastatur und Fokus. Gehe mit Tab und Umschalt+Tab durch das Formular. Bei zwei Fehlern führt die Übersicht zu den Feldern. Bei einem Fehler erhält das Feld den Fokus.
2. Labels und Fehler. Prüfe mit dem Screenreader Namen, Pflichtstatus, Hilfe und Korrektur. Gültige Angaben bleiben erhalten.
3. Ergebnis. Prüfe die Ansagen für laufende Übermittlung, Erfolg, Ablehnung und unklare Antwort. Kläre einen ungewissen Stand vor einem weiteren Versuch.
4. Vergrösserung und Kontrast. Prüfe bei 200 Prozent Textgrösse und separat bei 320 CSS-Pixeln Breite. Bleiben Fokus und Fehler gleichzeitig sichtbar?

<!-- text: fokus-im-theme -->

### Fokus bei einem Eingabefehler

Ersetze in einem Feld den ersten Punkt durch @. Die gestrichelte Fehlergrenze verschwindet. Der äussere Fokusrahmen bleibt.

<!-- block: sample-foundations-theme -->

<!-- text: zustaende-und-grenzen -->

## Was die Übung offenlässt

Die Übung arbeitet ohne Server. Prüfe Übermittlung, Schutz vor doppelter Anlage und tatsächliche Kontraste separat in der Zielanwendung. Halte Gerät, Browser, Hilfsmittel und Prüfumfang fest.

<!-- text: related -->

## Weiterführende Themen

- [Felder und Fehlermeldungen](../patterns/felder-und-fehlermeldungen.md) – Finde die passende Hilfe für Aufbau, Prüfung, Eingabefeld oder Meldung.

[Zur Kapitelübersicht](index.md)
