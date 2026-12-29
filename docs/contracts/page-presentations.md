# Seitendarstellungen

Der [Seitentyp](canonical-page-structure.md) legt die fachliche Struktur fest. Ein System kann zum Beispiel eine Kapitelübersicht und darin mehrere Karten definieren. Inhalt, Beispielzuordnung und Herkunft bleiben in den [Handbuchdateien](../../storybook/studio/format.md).

## Übersichten im ganzen System

Für Systemstart, Kapitel und Layout-Unterkapitel gelten die [sechs festen Übersichtsvorlagen](overview-templates.md). Beide Startprofile in Studio setzen die Bindung beim Anlegen. In der Leseansicht, im Vergleich und in plain Storybook gilt dieselbe Zuordnung. Das folgende Raster ist der Spezialfall für Grundlagen.

## Grundlagenübersicht

Für `type: overview`, `role: chapter` und `chapterRole: foundation` legt `arve.foundations-overview@1.0.0` in Docs, Portal und Studio dieselbe Reihenfolge fest. Die [Kapitelseite](../../storybook/systems/shadcn/content/grundlagen/index.md) und die [Blockdaten](../../storybook/systems/shadcn/content/grundlagen/index.yaml) zeigen die vollständige Referenz.

| Position | Inhalt |
| --- | --- |
| Kopf | Rücklink, Titel und Kurzbeschreibung |
| Einstieg | Einleitung und `purpose` |
| Themen | Eigenständiges Raster mit acht festen und zwei optionalen Vorschauen |
| Geltungsbereich | `scope` |
| Anwendung | `overview-task` und `overview-example`, danach weitere Inhalte |
| Vertiefung | Aufklappbare Studien |
| Weitere Ziele | „In diesem Kapitel“ mit den übrigen Unterseiten |
| Abschluss | „Quelle und Stand“ |

Fehlende Texte lassen ihren Platz frei. Das Raster bleibt auch ohne Einstieg sichtbar. Es folgt dieser festen Zuordnung.

| Platz | Thema | `preview` |
| ---: | --- | --- |
| 1 | Farbe | `palette` |
| 2 | Typografie | `typography` |
| 3 | Abstände und Grössen | `spacing` |
| 4 | Form und Ebenen | `shape` |
| 5 | Icons | `icons` |
| 6 | Animation | `motion` |
| 7 | Themes und visuelle Zustände | `themes` |
| 8 | Interaktion | `interaction` |
| 9 | Barrierefreiheit und inklusive Gestaltung | `accessibility` |

Die Vorlage liefert neutrale Kurztexte. Die Redaktion kann [einzelne Themen belegen](../../storybook/studio/format.md#grundlagenübersicht). Die letzte Vorschau ist optional. Der Vorschautyp bestimmt den Standardplatz. Mit `presentation.order: navigation` gilt die Reihenfolge der Zielseiten. Die Referenz zeigt nur den Einstieg und das Raster mit den neun Themen der Navigation. Studien und Übungen stehen bei den Fachthemen. Weder Titel noch Navigationsreihenfolge bestimmen das Ziel. So führt die Bewegungsvorschau zu [Animation](../../storybook/systems/shadcn/content/grundlagen/bewegung.md). „Icons, Bewegung und Ebenen“ ist auf der Icons-Seite verlinkt. Ohne Ziel hat die Karte weder Pfeil noch Link, Tastaturfokus oder Hover-Effekt. Die dekorative Vorschau enthält keine Bedienelemente.

## Bestehende Systeme prüfen

Beide Startprofile binden die Vorlage. Prüfe bei älteren Quellen die Bindung und die acht Zuordnungen pro System mit der [Quellprüfung](../../storybook/studio/format.md#grundlagenübersicht). Ohne Bindung zeigt die Leseansicht die Standardvorlage mit einer Meldung beim Build. Die Prüfung bleibt offen. Eine unbekannte Version, eine unpassende Bindung und ein ausdrücklich eingetragenes unbekanntes Ziel sind Fehler. Vor der Übernahme die eigene Quelle in einem privaten Entwurf korrigieren und das Ergebnis mit dem Original vergleichen. Die Prüfung ändert keine Quellen.

Prüfe die Reihenfolge, die Zielseiten und die schmale Ansicht im [Portal und in plain Storybook](../../storybook/README.md#tests). Das Raster bricht je nach Platz von drei auf zwei und eine Spalte um. Vergleiche alle acht Vorschauen, die Namen, Fokus und Rückweg per Tastatur sowie Antippen und Scrollen per Touch. Bei Änderungen am gemeinsamen Renderer mindestens zwei unabhängige Systeme verwenden. Eine Änderung der geprüften Darstellung kann eine neue Freigabe in Studio erfordern.

Die [frühere Datenbankmigration](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/contracts/page-presentations.md) gehört zum Archiv.

## Farbseite

Binde für eine Themenseite unter Grundlagen im Markdown-Kopf die Darstellung `presentation: { key: arve.color-page, version: 1.0.0 }` ein. Verweise im Text auf `<!-- block: color-roles -->` und für jede Skala auf einen eigenen Block wie `<!-- block: tone-scale-sea -->`. In der gleichnamigen YAML-Datei stehen die Werte des jeweiligen Systems. Beispiel mit fiktiven Farben:

```yaml
color-roles:
  type: colorPalette
  title: Farbrollen
  colors:
    - { name: Primär, value: "#193952", usage: Hauptaktion }
tone-scale-sea:
  type: colorPalette
  title: Meer
  colors:
    - { name: "10", value: "#E8F4FF" }
    - { name: "90", value: "#193952" }
```

Die Rollen stehen zuerst. Die kompakten Farbkarten zeigen die Stufen in der Reihenfolge der Daten. Namen, Anzahl und Nummerierung bestimmt das System. Hexwerte im Fliesstext und in Kontrastpaaren erhalten eine Farbprobe. Codeblöcke bleiben unverändert.

Füge für den interaktiven Textvergleich einen Markdown-Abschnitt mit `<!-- text: palette-contrast -->` und einer eigenen Überschrift vor der gewünschten Startpalette ein. Der Vergleich verwendet die erste Farbe dieser Palette als Hintergrund. Alle Farbpaletten derselben Seite stehen zur Auswahl. Verwende je Palette eindeutige Stufennamen und deckende sechsstellige Hexwerte. Die Prüfung für normalen Text vergleicht das ungerundete Kontrastverhältnis mit 4,5:1. Nur die Anzeige ist gerundet. Die Auswahl bleibt lokal im Browser.
