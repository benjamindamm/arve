---
id: shadcn-main-sidebar
title: Hauptinhalt mit Zusatzbereich
type: layout
role: page
parent: shadcn-page-layouts
order: 20
pathMode: ancestry
summary: Wer die Lage für jeden Vorschlag prüfen muss, braucht den Plan im Blick. Für einzelne Rückfragen
  genügt ein Aufruf.
authoringSkillMode: inherit
searchMetadata:
  guidance:
    - why: Kosten und Folgen einer Entscheidung müssen auch ohne die Seitenleiste bei der Aufgabe sichtbar bleiben.
      scope: rule
      section: ms-rules
      synonyms:
        - Kosten
        - Gesamtbetrag
        - Zusammenfassung
        - Folgen
        - Konsequenzen
skill: arve-page-layouts-handbook
skillSource: chapter
path: /systems/shadcn/layout/page-layouts/main-sidebar
---

<!-- block: ms-reference -->

<!-- block: ms-on-demand -->

<!-- block: sample-layouts-garden -->

<!-- text: ms-rules -->

## Was gehört in den Hauptinhalt?

Ist das Nordtor gesperrt, muss die Sperrung schon beim Vorschlag stehen. Das gilt auch für Kosten oder Folgen der Entscheidung. Kann der Plan nicht geladen werden, benenne das Problem am Plan. Die Vorschläge bleiben lesbar. Entfällt der Plan ganz, genügt eine Spalte.

<!-- text: ms-states -->

## Wo lese ich nach dem Umbruch weiter?

«Lageplan» ist die Überschrift und der Name des ergänzenden Bereichs. Bei Tastaturbedienung führt der Aufruf zum Titel. Der sichtbare Schliessknopf oder Escape führt zurück zu «Lageplan öffnen». Beim Umbruch bleibt der Fokus am selben Element. Erhalte die Leseposition, wenn der Plan nach unten rückt.

Bei wenig Höhe und bei langen Hinweisen scrollen beide Teile gemeinsam. Nur kurze, vollständig sichtbare Ergänzungen dürfen am oberen Rand bleiben. [Das am Projektstatus prüfen](../beispiele/detail.md).

<!-- text: ms-recipe -->

## Wie ergeben sich die 42 rem?

Die erste Skizze zeigt den Übergang. Vorschläge, Plan und Lücke brauchen beim Wechsel 27 + 13,5 + 1,5 rem. Nach Abzug der Navigation müssen noch 42 rem frei sein. Darüber teilen sich die Spalten den Platz im Verhältnis 2 zu 1. Bei 16 px Grundschrift beträgt die Lücke 24 px und nach dem Stapeln 16 px.

Die kurze Bedienprobe zeigt das Öffnen und Schliessen. Im vollständigen Gartenentwurf bleibt der Plan erst ab 50 rem Höhe beim Scrollen stehen. Er muss mit 5 rem Platz oben und 1 rem unten vollständig hineinpassen. Die Bindung endet mit dem Hauptinhalt. Längerer Text ist dort auf 60 ch begrenzt.

<!-- text: guide-evidence -->

## Geltung und Quellen

Die Masse gelten für den Gartenentwurf. Der aufrufbare Plan zeigt nur die Abfolge der Orte und öffnet sich innerhalb der Probe. Prüfe den Wechsel mit langen Ortsnamen, grosser Schrift und geringer Höhe.

[Cloudscape · Zusatzbereiche](https://cloudscape.design/patterns/general/secondary-panels/) · [WAI · Seitenbereiche](https://www.w3.org/WAI/tutorials/page-structure/regions/)
