# Frühere Farbstudie der shadcn-Referenz

Die Studie bezog sich auf einen früheren lokalen Theme-Export. Die Werte sind als historische Messangaben erhalten und gelten nicht für die neue Arve-Palette.

```yaml
study-colors:
  type: study
  kind: colors
  title: Farbe
  explanation: Auf hellem Grund erreichen Lesetext, Aktion und Zusatzinfo 19,80 zu 1, 17,18 zu 1 und 4,74 zu 1.
    Auf dunklem Grund sind es 18,97 zu 1, 14,23 zu 1 und 7,85 zu 1. Die Zusatzinfo hat in beiden Ansichten die
    kleinste Reserve.
  source: Farbpaare aus dem lokalen Theme-Export für Hell und Dunkel.
```


## Hintergrund zur früheren Übungspalette

10 ist die hellste Stufe, 100 die dunkelste. Eine gleiche Stufendifferenz garantiert keinen gleichen Kontrast. Nur in den fünf farbigen Skalen ist 50 der Ausgangston. Hinzu kommen Weiss #FFFFFF und Schwarz #000000.

## Farben in Charts

Lege fest, ob der Ton eine Kategorie, eine Reihenfolge oder die Abweichung von einem Bezug bezeichnet. Prüfe die [Chart-Paletten](../../../storybook/systems/shadcn/content/datenvisualisierung/chart-paletten.md) mit und ohne Farbe.

<!-- text: col-evidence -->

## Herkunft der Farben

Die Arve-Rollen sind nach ihrem Einsatz benannt. Im Studio verwendet die Hauptaktion `--accent`, ausgewählte Werkzeuge erhalten `--tint`. Die Symbole der Portalnavigation haben einen eigenen Farbwert. Die Nummerierung der Arve-Skala dient der Orientierung im Handbuch.

Die fünf Ausgangstöne der Übungspalette stammen aus [Flat UI Colors](https://flatuicolors.com/palette/defo). Die lokale Erweiterung mischt sie in sRGB für 10–40 mit 94, 83, 65 und 40 % Weiss, für 60–100 mit 18, 36, 54, 72 und 86 % Schwarz. Die neutrale Skala wurde separat festgelegt.

Das Rollenprinzip orientiert sich an [Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview). Die Übungspalette ist unabhängig von den Arve-Farben und den kopierbaren Komponentenbeispielen.

Prüfziele nach WCAG 2.2 AA gelten hier für [normalen Text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) und [notwendige grafische Unterscheidungen](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Die Beispiele prüfen nur die genannten Paare.
