---
id: shadcn-abstaende
title: Abstände und Grössen
type: foundation
role: page
parent: shadcn-grundlagen
order: 40
pathMode: ancestry
summary: Abstände nach der Beziehung der Inhalte festlegen. Vergleiche dasselbe Formular bei wenig und viel Platz.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/grundlagen/abstaende
---

<!-- section: purpose -->

## Zweck und Geltungsbereich

Beginne mit der engsten Beziehung. Im Beispiel verbinden 8 px eine Beschriftung mit ihrem Wert. 16 px trennen zwei Angaben, 32 px leiten das nächste Thema ein.

<!-- section: roles -->

## Rollen und Verwendung

Name und Referenz gehören zum selben Abschnitt. Die E-Mail-Adresse beginnt den nächsten. Blau markiert die drei Abstände im Formular.

<!-- block: space-grouping -->

<!-- block: form-width-comparison -->

<!-- text: space-density -->

## Wann ist kompakt sinnvoll?

Wenn du viele vertraute Angaben vergleichst, reduziere zuerst den Abstand zwischen den Angaben und den Themen. Die Hilfe bleibt nah am Wert. Bei längeren Erläuterungen oder einer ersten Eingabe gib den Gruppen mehr Raum. Richte die Texte an einer gemeinsamen linken Kante aus. So lassen sich die Werte auch ohne Trennlinien finden.

<!-- block: space-inset -->

<!-- text: space-grid -->

## Aussenrand und Raster

Beginne bei wenig Platz mit 16 px zum Seitenrand. Wird die Seite breiter, begrenze die Lesespalte und verteile zusätzlichen Raum aussen. Die 16 px sind ein Entwurfswert. Bei mehreren Spalten zeigt das [Kartenraster](../layout/page-layouts/card-grid.md), wann eine Spalte entfällt.

Für gleichrangige Spalten starte mit 16 px Zwischenraum. Prüfe, ob der Blick eine Zeile noch von links nach rechts verfolgen kann. Eng verbundene Werte können mit 8 px auskommen. Trägt jede Spalte eine eigene Aufgabe, gib ihr mehr Abstand oder [ordne die Bereiche untereinander an](../layout/page-layouts/sections.md).

Soll ein Menü Inhalt überdecken, plane die [Ebene und ihre Kontur](form-und-ebenen.md) ausdrücklich ein. Negative Abstände sind kein Ersatz für die Entscheidung, was verdeckt sein darf.

<!-- block: space-scale -->

<!-- section: source -->

## Quelle und technische Referenz

Die Beispiele verwenden die lokale Arve-Studie für shadcn vom 23. und 24. November 2026. Die Zuordnung der Stufen ist eine Gestaltungshilfe. Einzelne Komponenten haben eigene Masse. So beträgt der horizontale Innenabstand eines Eingabefelds im untersuchten Export 10 px (tokens.css, --ui-input-padding-inline).

<!-- text: space-links -->

## Weiterführende Quellen

[Form und Ebenen](form-und-ebenen.md), [Typografie](typografie.md), [Icons](icons.md), [Seitenanordnungen](../layout/page-layouts/index.md)

[Carbon: Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview), [Tailwind: Spacing](https://tailwindcss.com/docs/theme#default-theme-variable-reference), [WAI: Target Size Minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [WAI: Target Size Enhanced](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)

<!-- section: accessibility -->

## Barrierefreiheit und Prüfkriterien

Bei Vergrösserung wächst die Höhe mit dem Text. Die 20 px grossen Zeichen der Probe haben je 44 × 44 px Bedienfläche und 8 px Abstand. Prüfe an den Rändern, ob du das gewünschte Ziel mit dem Finger triffst. Ein Tipp dazwischen kann eine Aktion auslösen. Vergrössere den Abstand, wenn benachbarte Tasten leicht zu verwechseln sind. Mit Tab und Enter muss jede Taste einzeln erreichbar sein.

<!-- block: space-targets -->

<!-- block: study-spacing -->
