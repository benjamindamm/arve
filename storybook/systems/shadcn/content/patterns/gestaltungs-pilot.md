---
id: shadcn-gestaltungs-pilot
title: Mit dem Handbuch gestalten
type: pattern
role: page
parent: shadcn-patterns
order: 104
pathMode: ancestry
summary: Erprobe mit einer editierbaren Projektvorlage, wie Suche, Detailansicht und Bearbeitung zusammenhängen.
authoringSkillMode: inherit
skill: arve-pattern-handbook
skillSource: chapter
path: /systems/shadcn/patterns/gestaltungs-pilot
---

<!-- text: aufgabe -->

## Aufgabe

Entwirf zuerst den Weg durch die Aufgabe. Welche Angaben müssen nach der Rückkehr noch da sein? Wie findet jemand einen umbenannten Eintrag wieder?

<!-- text: beispiel -->

## Beispiel

Öffne Alpen, bearbeite den Namen und brich ab. Speichere danach den Namen „Gipfel“. Kehre zur Übersicht zurück und prüfe, warum die bisherige Suche keinen Treffer mehr zeigt.

```arve-demo
pilot
```

<!-- text: regeln -->

## Regeln

Behalte Suche und Filter beim Zurückgehen bei. Öffne nach dem Speichern das geänderte Projekt mit derselben ID. Wenn der neue Name aus der Trefferliste fällt, biete das Zurücksetzen der Filter an.

<!-- text: zustaende-und-grenzen -->

## Zustände und Grenzen

Bei einem Fehler bleibt die Eingabe erhalten. Vor dem Verlassen mit ungespeicherten Änderungen muss klar sein, welche Angaben verloren gehen. Die lokale Übung simuliert nur die Bearbeitung.

- [Felder und Fehler planen](felder-und-fehlermeldungen.md)
- [Ergebnis prüfen](systemzustaende.md)
