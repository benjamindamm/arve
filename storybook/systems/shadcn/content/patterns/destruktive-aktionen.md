---
id: shadcn-destruktive-aktionen
title: Destruktive Aktionen bestätigen
type: pattern
role: page
parent: shadcn-patterns
order: 102
pathMode: ancestry
summary: Mach vor einer Bestätigung klar, was betroffen ist, was sich ändert und ob sich die Aktion rückgängig machen lässt.
authoringSkillMode: inherit
skill: arve-pattern-handbook
skillSource: chapter
path: /systems/shadcn/patterns/destruktive-aktionen
---

<!-- text: beispiel -->

## Beispiel

Brich das Entfernen zuerst ab. Bestätige beim zweiten Versuch und stelle die Vorlage anschliessend wieder her.

```arve-demo
removal
```

<!-- text: regeln -->

## Regeln

Benenne Gegenstand und Folge vor der Entscheidung. Beschrifte die letzte Aktion eindeutig. Starte den Fokus auf „Abbrechen“ und gib ihn beim Schliessen an den Auslöser zurück.

<!-- text: pattern-guidance -->

## Welcher Verlust droht?

Beim [Verwerfen ungespeicherter Änderungen](../layout/beispiele/projektpilot.md#exit-states) bleibt die gespeicherte Fassung erhalten. Wer ein [Projekt endgültig löscht](../komponenten/alert-dialog.md), verliert auch die gespeicherten Dateien. Benenne vor der Bestätigung, welche Daten verloren gehen.

<!-- text: zustaende-und-grenzen -->

## Zustände und Grenzen

Bei einer leicht umkehrbaren Änderung kann eine Rückgängig-Aktion genügen. Erkläre irreversible Folgen ausdrücklich. Bei unklarem Serverergebnis zuerst den Stand prüfen, bevor jemand die Aktion wiederholt.

- [Unklare Rückmeldung](systemzustaende.md)
