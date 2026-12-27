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
| Themen | Eigenständiges Raster mit acht schematischen Vorschauen |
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
| 3 | Abstände | `spacing` |
| 4 | Form und Ebenen | `shape` |
| 5 | Icons | `icons` |
| 6 | Bewegung | `motion` |
| 7 | Themes und Zustände | `themes` |
| 8 | Interaktion | `interaction` |

Die Vorlage liefert neutrale Kurztexte. Die Redaktion kann [einzelne Themen belegen](../../storybook/studio/format.md#grundlagenübersicht). Der Vorschautyp bestimmt den Platz. Weder Titel noch Navigationsreihenfolge bestimmen das Ziel. So führt „Bewegung“ zu [Animation](../../storybook/systems/shadcn/content/grundlagen/bewegung.md). „Icons, Bewegung und Ebenen“ bleibt ein eigener Textlink. Ohne Ziel hat die Karte weder Pfeil noch Link, Tastaturfokus oder Hover-Effekt. Die dekorative Vorschau enthält keine Bedienelemente.

## Bestehende Systeme prüfen

Beide Startprofile binden die Vorlage. Prüfe bei älteren Quellen die Bindung und die acht Zuordnungen pro System mit der [Quellprüfung](../../storybook/studio/format.md#grundlagenübersicht). Ohne Bindung zeigt die Leseansicht die Standardvorlage mit einer Meldung beim Build. Die Prüfung bleibt offen. Eine unbekannte Version, eine unpassende Bindung und ein ausdrücklich eingetragenes unbekanntes Ziel sind Fehler. Vor der Übernahme die eigene Quelle in einem privaten Entwurf korrigieren und das Ergebnis mit dem Original vergleichen. Die Prüfung ändert keine Quellen.

Prüfe die Reihenfolge, die Zielseiten und die schmale Ansicht im [Portal und in plain Storybook](../../storybook/README.md#tests). Das Raster bricht je nach Platz von drei auf zwei und eine Spalte um. Vergleiche alle acht Vorschauen, die Namen, Fokus und Rückweg per Tastatur sowie Antippen und Scrollen per Touch. Bei Änderungen am gemeinsamen Renderer mindestens zwei unabhängige Systeme verwenden. Eine Änderung der geprüften Darstellung kann eine neue Freigabe in Studio erfordern.

Die [frühere Datenbankmigration](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/contracts/page-presentations.md) gehört zum Archiv.
