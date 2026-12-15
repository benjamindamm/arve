# Farbkapitel in Arve pflegen

Diese Bausteine gelten für alle Design-Systeme. Die Daten bleiben im CMS und
werden im Portal, im statischen Export und über MCP gelesen. Vorhandene
Referenzstudien sind keine automatisch auf das Zielsystem angepassten Beispiele.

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

## Kontrastvergleich: `contrastComparison`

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
Paare (Vorgabe 4); weitere bleiben aufklappbar und vollständig über MCP lesbar.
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
