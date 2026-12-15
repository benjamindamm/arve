---
title: Barrierefreiheit und inklusive Gestaltung
summary: Prüfe ein Formular mit Tastatur, Screenreader und Vergrösserung. Vier Aufgaben zeigen, worauf es bei Labels, Fokus, Fehlern und Ergebnissen ankommt.
pageScope: global
pageType: guide
parent: accessibility.md
order: 301
authoringSkillMode: detached
---

## Beispiel

Sende das leere Formular ab. Ergänze zuerst das Team, dann den Projektnamen. Wechsle die simulierte Antwort, um die Rückmeldungen zu vergleichen.

```arve-demo
form
```

## Regeln

Prüfe den gesamten Weg von der ersten Eingabe bis zum Ergebnis.

1. Tastatur und Fokus. Gehe mit Tab und Umschalt+Tab durch das Formular. Bei zwei Fehlern führt die Übersicht zu den Feldern. Bei einem Fehler erhält das Feld den Fokus.
2. Labels und Fehler. Prüfe mit dem Screenreader Namen, Pflichtstatus, Hilfe und Korrektur. Gültige Angaben bleiben erhalten.
3. Ergebnis. Prüfe die Ansagen für laufende Übermittlung, Erfolg, Ablehnung und unklare Antwort. Kläre einen ungewissen Stand vor einem weiteren Versuch.
4. Vergrösserung und Kontrast. Prüfe bei 200 Prozent Textgrösse und separat bei 320 CSS-Pixeln Breite. Bleiben Fokus und Fehler gleichzeitig sichtbar?

## Zustände und Grenzen

Die Übung arbeitet ohne Server. Prüfe Übermittlung, Schutz vor doppelter Anlage und tatsächliche Kontraste separat in der Zielanwendung. Halte Gerät, Browser, Hilfsmittel und Prüfumfang fest.
