# Farbkapitel in Arve pflegen

Pflege die Seiten in Markdown und die benannten Beispiele in der gleichnamigen YAML-Datei. Verwende nur lokale Belege oder ausdrücklich gekennzeichnete Entwürfe. Die statischen MCP-Archivdaten sind kein Nachweis für den aktuellen Stand.

## Farbproben: `colorPalette`

Titel und optional eine kurze Einordnung; unter `colors` pro Probe:

- `name`: Farbname oder Rolle.
- `value`: tatsächlich gewählter opaker sRGB-Hexwert mit sechs Stellen.
- `token`: optional die vorhandene Tokenkennung oder Stufe.
- `usage`: optional eine knappe Verwendung.

`source` nennt bei Bedarf Herkunft und Stand. Für Farbfamilien können mehrere
Bausteine oder eindeutig beschriftete Stufen verwendet werden. Verfügbare Farben
und ihre semantische Zuordnung bleiben fachlich unterscheidbar. Eine Probe ist
kein Nachweis, dass dieselbe Farbe in einer Bibliothek implementiert ist.

## Interaktiver Textkontrast auf der Farbseite

Verwende die Darstellung `arve.color-page` in Version `1.0.0`. Füge in Markdown einen Textabschnitt mit dieser Markierung vor der gewünschten Startpalette ein.

```markdown
<!-- text: palette-contrast -->

## Welche Kombinationen lassen sich lesen?

Wähle eine Hintergrundfarbe und vergleiche die Textfarben.

<!-- block: meine-skala -->
```

- `meine-skala` steht für den Schlüssel eines befüllten `colorPalette`-Blocks in YAML. Gib jeder Palette einen eindeutigen Titel und jeder Stufe innerhalb der Palette einen eindeutigen Namen.
- Arve startet mit der nächsten befüllten Palette, am Ende wieder mit der ersten. Hintergrund, Stufe und Textpalette lassen sich unabhängig wählen. Ohne Palette erscheint kein Vergleich.
- Prüfe eine nahe und eine kontrastreiche Stufe sowie, falls vorhanden, eine zweite Farbfamilie. Für normalen Text entscheidet das ungerundete Verhältnis zum gewählten Hintergrund über das Erreichen von 4,5:1. Aus den Stufennummern folgt keine feste Grenze.
- Nutze die vorhandenen Paletten direkt. Keine zusätzlichen Paare für jede mögliche Kombination pflegen.

## Themes und visuelle Zustände

Binde in Markdown beispielsweise `<!-- block: theme-comparison -->` ein. Die kleinste zugehörige YAML-Probe sieht so aus. Die Farben dienen nur der Illustration.

```yaml
theme-comparison:
  type: themeComparison
  themes:
    - {name: Tag, surface: "#FFFFFF", text: "#222222"}
```

- Ergänze unter `themes` nur belegte oder als Entwurf ausgewiesene Modi mit eindeutigen Namen. Nutze pro Rolle deckende sechsstellige Hexwerte. Vergleiche denselben Inhalt in den verfügbaren Modi.
- `item` und `toggle` zeigen eine bedienbare Auswahl. Unterscheide `hover`, `pressed`, `selected` und `selectedHover`. Prüfe per Touch und Tastatur, dass die Auswahl nach Verlassen sichtbar bleibt und sich wieder aufheben lässt. Ein Hover darf keine Voraussetzung für Bedienung sein.
- Für Felder `field`, `value`, `invalid` und `hint` zusammen mit `border`, `focus` und `error` prüfen. Zeige den Fokus getrennt vom Fehler.
- `messages` enthält bei Bedarf Texte für `info`, `success`, `warning` und `error`. Gleiche die gleichnamigen Farben je Theme ab. Prüfe in Graustufen, ob Symbol und Wortlaut verständlich bleiben. Die destruktive Aktion `remove` mit `danger` und `onDanger` ist eine Handlung, keine Fehlermeldung.
- Prüfe die tatsächliche Nachbarfläche jedes wichtigen Merkmals. Der Palettenvergleich für Lesetext allein belegt weder Fokus noch Feldgrenzen. Prüfe schmale Ansichten und kennzeichne simulierte Touchprüfungen.

## Einzelne begründete Messpaare mit `contrastComparison`

Unter `pairs` die tatsächlich benötigten Anwendungen anlegen:

| Feld | Inhalt |
| --- | --- |
| `label` | Anwendung und Zustand, etwa Hauptaktion / Hover |
| `preview` | `text`, `action`, `boundary` oder `focus`: Was wird gegen die Fläche beurteilt? |
| `foregroundName`, `foreground` | Name/Rolle und Wert des Textes oder Strichs |
| `backgroundName`, `background` | Name/Rolle und Wert der direkt angrenzenden Fläche |
| `sample` | Optional ein kurzer Text. Bei `boundary` zeichnet `:info:` die Kontur eines Infosymbols. Ohne Marker erscheint die Feldkontur. |
| `target` | Tatsächlich gewähltes Ziel zwischen 1 und 21; ohne Entscheidung leer lassen |
| `context` | Nur die Einschränkung, die für dieses Paar relevant ist |

Titel, gemeinsame Bedingungen (`description`) und Herkunft (`source`) gelten für
den ganzen Vergleich. `initiallyVisible` bestimmt die Zahl direkt sichtbarer
Paare (Vorgabe 4). Weitere bleiben aufklappbar.
Zeige die für die Entscheidung wichtigsten Fälle zuerst. Ein Farbwert ist hier ausdrücklich ein aufgelöster Wert;
ein Text wie `var(--text)` wird nicht als gemessene Farbe akzeptiert. Ändert sich
eine zentrale Palette, müssen betroffene Paare bewusst aktualisiert werden.
Es besteht noch keine automatische Tokenverknüpfung zwischen den Bausteinen.

Prüfe bei einem eigenständig verständlichen Symbol den Strich gegen die
angrenzende Fläche. Gib dafür die Anwendung unter `label` an und erkläre in
`context`, ob das Zeichen die Information allein trägt. Entscheide das Ziel
für dieses Paar gesondert. Die Symbolprobe verwendet eine Vektorgrafik und
funktioniert ohne ein bestimmtes Sonderzeichen in der Schrift.

Arve berechnet den Kontrast aus den zwei Werten. Keine gespeicherten Zahlen oder
manuell gesetzten Prüfergebnisse ergänzen. Ohne Ziel bleibt die Bewertung offen.
Ein unterschrittenes Ziel bleibt sichtbar und verlangt eine Entscheidung; es
wird nicht durch einen günstigeren Wert ersetzt. Die visuelle Probe zeigt das
Paar, keine vollständige Feld-, Fokus- oder Button-Implementierung.

Transparenzen, Bilder und Verläufe sind damit nicht messbar. Erst eine belegte
wirksame opake Paarung verwenden oder den fehlenden Nachweis im Kapitel benennen.
Eine Beispielgrafik oder ein leerer Zielwert darf eine offene Prüfung nicht als
bestandene Konformitätsprüfung erscheinen lassen.

## Knapp zusammenstellen und gegenprüfen

Beginne mit der Verwendung und zeige die gewählten Farben beziehungsweise Paare
direkt dazu. Ein zentraler Herkunftshinweis ersetzt wiederholte Entwurfswarnungen.
Längere Herleitungen nur dort ergänzen, wo sie eine zusätzliche Entscheidung
erklären. Keine zweite Palette als Prosa oder separate Ergebnisliste erzeugen.

Beim Anwenden prüfen: Stimmen Werte, Rollen und Zustand überein? Ist die direkte
Nachbarfläche gewählt? Ist das Ziel begründet oder ausdrücklich offen? Bleiben
Probe, Beschriftung, Ergebnis und lokale Einschränkung auch mobil zusammen?
Ein erfolgreicher Datenimport beantwortet diese Darstellungsfragen noch nicht.
