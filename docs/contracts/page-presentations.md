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

## Themes und visuelle Zustände

Binde den Block mit `<!-- block: theme-comparison -->` in eine Grundlagen-Seite ein. Die gleichnamige YAML-Datei liefert die Themes und Beispieltexte. Für ein einzelnes Theme genügt dieser Eintrag mit fiktiven Farben.

```yaml
theme-comparison:
  type: themeComparison
  title: Farbrollen
  themes:
    - name: Tag
      surface: "#FFFFFF"
      text: "#172B34"
```

Die [vollständige Referenz](../../storybook/systems/shadcn/content/grundlagen/themes-und-zustaende.yaml) zeigt alle optionalen Felder. Sie ist ein Gestaltungsentwurf. Die dunklen Farben sind Vorschläge für die Dokumentation. Sie belegen kein ausgeliefertes dunkles Theme von Portal oder Studio.

- Pro Theme eindeutiger Name und deckende sechsstellige Hexwerte. Die Darstellung vergleicht jeweils zwei Themes in der angegebenen Reihenfolge.
- `item` und `toggle` ergeben eine bedienbare Auswahl. `selectedHover` zeigt die Kombination aus Auswahl und Hover. Die übrigen Zeilen sind statische Anschauungsbeispiele.
- `action` und `remove` zeigen Hauptaktion und destruktive Aktion. Das Beispiel löscht keine Daten.
- `field`, `value`, `invalid` und `hint` zeigen Feldgrenze, Fokus und Fehler separat. `messages` ordnet Rückmeldungen Text und Symbol zu.
- Der Vergleich berechnet die Kontraste aus den jeweiligen Farbwerten. Die Messung gilt für die gezeigten Paare. Hinweise zu Teamvorgaben und Belegen stehen in den Systemquellen.

## Typografie als Schriftprobe

Die [Referenz für Typografie](../../storybook/systems/shadcn/content/grundlagen/typografie.yaml) ersetzt sechs getrennte Beispiele und die Studie durch einen Block. Ein anderes System kann mit einer einzigen Schrift beginnen.

```yaml
schrift:
  type: typeSpecimen
  title: Hausschrift
  families:
    - name: serif
      usage: Lesetext
      sample: Ein Morgen am See
      faces:
        - {weight: 400, label: Regular}
```

- In Markdown mit `<!-- block: schrift -->` einbinden. Ohne Schriftdateien gilt die lokal verfügbare Familie. Für eingebundene Schriften unter `fontRoot` einen bereits ausgelieferten relativen Asset-Ordner und bei jedem Schnitt dessen `file` angeben. Der Block selbst kopiert keine Dateien.
- `faces` nennt Gewichte und optional `style: italic`. Nur vorhandene Schnitte verwenden. Mit `contrast` kann eine alternative Titelschrift als lokaler Vergleich gekennzeichnet werden.
- `scale` führt pro Textrolle Beispiel, Gewicht, Grösse und Zeilenhöhe bei 16 px Grundschrift. Die Ausgabe skaliert in rem. Mit `scaleNote` eigene Empfehlungen von beobachteten Werten trennen.
- `reading` zeigt die Wirkung individueller Textabstände. `numbers` vergleicht identische Werte. Nur bei Unterstützung beider Ziffernvarianten durch die Schrift einsetzen. Ohne `family` gilt jeweils die erste Familie.
- Referenz und unabhängige Schriftprobe in `tests/foundations.test.mjs` prüfen. Im Browser geladene Dateien, unterschiedliche Ziffernbreiten, Umbruch und die Regler mit Tastatur und Touch kontrollieren.
