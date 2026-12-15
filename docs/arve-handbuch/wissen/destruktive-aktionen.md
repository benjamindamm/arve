---
title: Destruktive Aktionen bestätigen
summary: Mach vor einer Bestätigung klar, was betroffen ist, was sich ändert und ob sich die Aktion rückgängig machen lässt.
pageScope: global
pageType: guide
parent: method.md
order: 303
authoringSkillMode: detached
---

## Beispiel

Brich das Entfernen zuerst ab. Bestätige beim zweiten Versuch und stelle die Vorlage anschliessend wieder her.

```arve-demo
removal
```

## Regeln

Benenne Gegenstand und Folge vor der Entscheidung. Beschrifte die letzte Aktion eindeutig. Starte den Fokus auf „Abbrechen“ und gib ihn beim Schliessen an den Auslöser zurück.

## Zustände und Grenzen

Bei einer leicht umkehrbaren Änderung kann eine Rückgängig-Aktion genügen. Erkläre irreversible Folgen ausdrücklich. Bei unklarem Serverergebnis zuerst den Stand prüfen, bevor jemand die Aktion wiederholt.

- [Handlungen formulieren](content-design.md)
- [Unklare Rückmeldung](systemzustaende.md)
