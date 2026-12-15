---
id: shadcn-beispiele-detail
title: Hauptinhalt mit Zusatzinfos
type: layout
role: page
parent: shadcn-beispiele
order: 10
pathMode: ancestry
summary: Behalte den Projektstatus im Blick, solange die ganze Ergänzung neben die Projektübersicht passt.
authoringSkillMode: inherit
skill: arve-page-layouts-handbook
skillSource: chapter
path: /systems/shadcn/layout/beispiele/detail
---

<!-- block: sample-layouts-status -->

<!-- text: guide-rules -->

## Wo endet die feste Position?

Scrolle bis zum Ende der Projektansicht. Von den 16 rem Höhe im Beispiel bleiben oben und unten zusammen 2 rem frei. Ist der Status höher als die übrigen 14 rem, scrollt er mit. Auf breiter Fläche erhält der Text zwei Teile der Breite und der Status einen Teil. Der Status bleibt nur innerhalb der markierten Fläche stehen. Ihre untere Kante beendet die Bindung.

<!-- text: guide-adapt -->

## Was passiert bei wenig Höhe?

Passt die Ergänzung nicht vollständig in die verfügbare Höhe, scrollt sie mit dem Text. Schmal folgt sie direkt nach den nächsten Schritten. Es bleibt ein gemeinsamer Scrollweg. «Projektstatus und Verantwortung» benennt den Bereich auch in der [Bereichsnavigation](../seitenrahmen.md). Beim Umbruch bleibt der Fokus am bisherigen Inhalt.

<!-- text: guide-related -->

## Weiter im Entwurf

[Hauptinhalt mit Zusatzbereich](../page-layouts/main-sidebar.md) · [Detailansicht](../page-types/detail.md)

<!-- text: guide-evidence -->

## Geltung und Quellen

Höhe und Reserve simulieren den sichtbaren Bereich dieser Projektansicht. Ermittle den Platz für die tatsächlichen Inhalte neu.

[Cloudscape · Zusatzbereiche](https://cloudscape.design/patterns/general/secondary-panels/) · [WAI · Seitenbereiche](https://www.w3.org/WAI/tutorials/page-structure/regions/)
