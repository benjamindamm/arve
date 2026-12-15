---
id: shadcn-farben
title: Farbe
type: foundation
role: page
parent: shadcn-grundlagen
order: 10
pathMode: ancestry
summary: Ein Farbpaar nach seiner Aufgabe wählen, die schwächste Stelle prüfen und die passenden Stufen nachschlagen.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/grundlagen/farben
presentation:
  key: arve.color-page
  version: 1.0.0
---

<!-- text: col-intro -->

## Von der Aufgabe zum Farbwert

Die Farbskalen sind eine lokale Erweiterung für dieses Handbuch. Wähle zuerst die Rolle. Im hellen Theme erhält die wichtigste Aktion das Paar Weiss auf Blau 70. Im dunklen Theme bleibt die Rolle erhalten und das Paar wechselt. Vergleiche die [Themes und Zustände](themes-und-zustaende.md) vor der Übergabe.

<!-- block: contrast-gradient -->

<!-- text: col-feedback -->

## Handlung oder Rückmeldung?

«Entwurf löschen» kündigt einen Verlust an. «Adresse ungültig» beschreibt ein Problem. Rot allein unterscheidet beides nicht. Benenne die Folge auf der Aktion und die Korrektur am Feld.

Ersetze testweise alle Farbtöne durch Grau. Vergleiche danach mit einer Simulation für Rot-Grün- und Blau-Gelb-Sehschwächen. Bleiben Zeichen, Text und Ort eindeutig? Prüfe ausserdem die schwächste Stelle hinter dem Text.

<!-- block: status-pairs -->

<!-- block: contrast-pairs-check -->

<!-- text: col-scales -->

## Sechs Skalen mit je zehn Stufen

10 ist die hellste Stufe, 100 die dunkelste. Eine gleiche Stufendifferenz garantiert keinen gleichen Kontrast. Nur in den fünf farbigen Skalen ist 50 der Ausgangston. Hinzu kommen Weiss #FFFFFF und Schwarz #000000.

<!-- block: tone-scale-blue -->

<!-- block: tone-scale-purple -->

<!-- block: tone-scale-green -->

<!-- block: tone-scale-amber -->

<!-- block: tone-scale-red -->

<!-- block: tone-scale-neutral -->

<!-- text: col-charts -->

## Farben in Charts

Lege fest, ob der Ton eine Kategorie, eine Reihenfolge oder die Abweichung von einem Bezug bezeichnet. Prüfe die [Chart-Paletten](../datenvisualisierung/chart-paletten.md) mit und ohne Farbe.

<!-- text: col-evidence -->

## Herkunft der Skalen

Die fünf Ausgangstöne stammen aus [Flat UI Colors](https://flatuicolors.com/palette/defo). Die lokale Erweiterung mischt sie in sRGB für 10–40 mit 94, 83, 65 und 40 % Weiss, für 60–100 mit 18, 36, 54, 72 und 86 % Schwarz. Die neutrale Skala wurde separat festgelegt.

Das Rollenprinzip orientiert sich an [Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview). Die Farbwerte gelten für diese Handbuchstudie. Gleiche sie mit den tatsächlich eingebundenen Komponenten ab.

Prüfziele nach WCAG 2.2 AA gelten hier für [normalen Text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) und [notwendige grafische Unterscheidungen](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Die Beispiele prüfen nur die genannten Paare.
