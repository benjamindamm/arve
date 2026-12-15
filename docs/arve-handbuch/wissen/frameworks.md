---
title: Frameworks und Plattformen
summary: Eine gemeinsame Designreferenz für React, Angular und native Plattformen. Bibliotheksreferenzen und konkrete Implementierungsnachweise bleiben unterscheidbar.
pageScope: global
pageType: guide
parent: operations.md
order: 305
authoringSkillMode: detached
---

## Aufgabe

Lege die gemeinsame Aufgabe fest und halte pro Plattform fest, was tatsächlich geprüft wurde. Das Beispiel zeigt eine fiktive Schaltfläche.

| Ebene | Erwartung | Prüfung |
| --- | --- | --- |
| Gemeinsam | Eine Aktivierung speichert einmal. | Ergebnis und Fehler benennen |
| React und Angular im Web | Über Tastatur erreichbar | Je Paket Fokus, Enter und Leertaste prüfen |
| Native Oberfläche | Über Berührung und Hilfsmittel bedienbar | Auf jedem Zielgerät prüfen |

## Regeln

Eine Bibliotheksreferenz beschreibt das erwartete Verhalten. Halte Paket, Version, Plattform und Testumfang für jede Umsetzung separat fest. Eine erfolgreiche Webprüfung belegt keine native Bedienung.

- [Stände vergleichen](release-stand.md)
- [Anbindung nachlesen](technische-anbindung.md)
