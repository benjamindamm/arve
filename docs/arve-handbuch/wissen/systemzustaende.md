---
title: Systemzustände gestalten
summary: Unterscheide laufende Anfragen, leere Ergebnisse, Fehler und eine noch unbestätigte Speicherung.
pageScope: global
pageType: guide
parent: method.md
order: 310
authoringSkillMode: detached
---

## Aufgabe

Prüfe zuerst, ob eine Antwort vorliegt und welche Daten davon betroffen sind. Zeige den nächsten sicheren Schritt.

| Situation | Meldung | Nächster Schritt |
| --- | --- | --- |
| Laden | Projekte werden geladen. | Antwort abwarten |
| Leer | Noch keine Projekte. | Projekt anlegen |
| Keine Treffer | Keine Projekte für „Alpen“. | Filter leeren |
| Fehler | Projekte konnten nicht geladen werden. | Erneut laden |
| Nicht verfügbar | Projekte sind während der Wartung gesperrt. | Später öffnen |
| Unbestätigt | Speicherung nicht bestätigt. | Status prüfen, bevor du erneut sendest |

## Regeln

Behalte bei einer Aktualisierung nutzbare Daten sichtbar und gib ihren Stand an. Meldungen zu einer einzelnen Zeile gehören an diese Zeile.

- [Antwort simulieren](barrierefreiheit.md#beispiel)
- [Zeilen vergleichen](tabellen-und-listen.md)
