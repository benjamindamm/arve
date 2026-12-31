---
id: shadcn-form-und-ebenen
title: Form und Ebenen
type: foundation
role: page
parent: shadcn-grundlagen
order: 50
pathMode: ancestry
summary: Aktionen formen, Inhalte abgrenzen und bei mehreren Ebenen den Rückweg festlegen.
authoringSkillMode: override
authoringSkill: arve-shape-layers-handbook
skill: arve-shape-layers-handbook
skillSource: override
path: /systems/shadcn/grundlagen/form-und-ebenen
sources:
  - label: "shadcn/ui: Card"
    url: https://ui.shadcn.com/docs/components/base/card
    type: documentation
  - label: "Base UI: Dialog und Fokus"
    url: https://base-ui.com/react/components/dialog
    type: documentation
  - label: "Base UI: Popover"
    url: https://base-ui.com/react/components/popover
    type: documentation
  - label: "Base UI: Select"
    url: https://base-ui.com/react/components/select
    type: documentation
---

<!-- section: purpose -->

## Zweck und Geltungsbereich

Prüfe, welche Kontur eine Aktion braucht und welche Inhalte beim Öffnen einer neuen Ebene sichtbar bleiben.

<!-- section: roles -->

## Rollen und Verwendung

Wähle die Form nach der Komponente. Beginne bei der Flächenwahl mit Überschrift und Abstand. Überlagere Inhalt erst, wenn die Aufgabe eine eigene Ebene braucht.

<!-- text: aktionen-und-ecken -->

### Aktionen und Ecken

Verwende für einzelne Aktionen die Form der gewählten Button-Grösse. Der lokale Export belegt 6 px für den kleinen Button und 10 px für die Standardform. In der Probe bleibt die Höhe gleich, damit die Rundung direkt vergleichbar ist.

Für zwei zusammengehörige Ansichten wie «Liste» und «Raster» kann eine verbundene Gruppe den Zusammenhang zeigen. Richte die äusseren Kanten nach der Gruppe aus und zeige die Auswahl über Füllung und Zustand. Getrennte Aktionen behalten eigene Grenzen.

<!-- block: formen -->

<!-- text: rings -->

## Wie folgt der Fokus der Form?

Die vier Konturen sind zum Vergleich gleichzeitig sichtbar. Beim Tabben füllt sich die fokussierte Taste. Die Aussenkontur hat in dieser Probe 2 px Abstand und ist selbst 2 px breit. Der äussere Radius wächst also von 6 auf 10 px und von 10 auf 14 px. Pille und Kreis bleiben rund. Dieser Vergleich isoliert die Form bei gleicher Höhe.

Reserviere an der Kante 4 px, damit der Ring weder abgeschnitten noch vom Nachbarn verdeckt wird. An der Gruppe für Kopien siehst du beim Tabben die gerade Innenkante. Der Ring folgt nur der aktiven Taste.

<!-- block: sample-foundations-rings -->

<!-- text: inhalte-abgrenzen -->

### Inhalte mit Abstand oder einer Card gruppieren

Beginne mit Überschrift und Abstand, wenn Kontaktangaben bereits in einen Abschnitt eingebettet sind. Eine Card eignet sich für eine eigenständige Gruppe neben anderen Bereichen. Behalte in der Card die 10-px-Form des Inputs bei. Der Innenabstand schafft Platz zwischen Feldkante und 14-px-Card.

<!-- block: flaechen -->

<!-- text: kontur-und-schatten -->

### Kontur und Schatten bewusst einsetzen

Die Kontur trennt «Details» vom Untergrund. Der weiche Schatten fällt 3 px nach unten, als käme das Licht von oben. Die Fläche wirkt angehoben. Bleibe im selben Bild bei einer Lichtrichtung. Ein enger Schatten wirkt bodennah, ein weiter, weicher Schatten lässt mehr Abstand vermuten.

Im dunklen Theme verliert der Schatten an Wirkung. Nutze dort auch eine Kontur oder eine hellere Fläche, wenn die Grenze wichtig ist.

<!-- block: grenzen -->

<!-- block: sample-foundations-layers -->

<!-- text: ueberlagerungen-waehlen -->

### Die passende Überlagerung wählen

Halte notwendige Informationen sichtbar auf der Seite, wenn die Aufgabe sie dort braucht. Verwende Popover für kurze Zusatzinformationen oder Bedienelemente am Auslöser, Dropdown-Menü für Aktionen und Select für einen Feldwert. Eine längere Nebenaufgabe wie Projektfilter passt in ein Sheet, eine anstehende Entscheidung wie «Projekt archivieren?» in einen Dialog.

Wähle bei Sheet und Dialog bewusst, ob der Hintergrund während der Aufgabe bedienbar bleiben soll. Die Probe zeigt beide als modale Flächen. Im Produkt übernimmt bei einer modalen Überlagerung nur die aktive Ebene Eingaben.

<!-- block: layer-comparison -->

<!-- text: ueberlagerungen-verlassen -->

### Überlagerungen in umgekehrter Reihenfolge verlassen

Im Exportbeispiel ersetzt der Dialog das Menü. Lege den Startfokus auf die Formatauswahl. Ist deren Liste offen, schliesst Escape zuerst die Liste und der Fokus kehrt zur Formatauswahl zurück. Ein weiteres Escape schliesst den Dialog und fokussiert «Aktionen».

Wenn der Auslöser nach der Aufgabe wegfällt, führe den Fokus zum nächsten Eintrag in der Projektliste. Ist die Liste leer, verwende ihre Überschrift als Rückkehrpunkt. Prüfe diese Schliessfolge in der Anwendung.

Probiere denselben Weg ohne Tastatur. Tippe auf «Aktionen», wähle den Export, dann CSV. «Abbrechen» verwirft die Auswahl. Die Probe lädt keine Datei herunter.

<!-- block: layer-sequence -->

<!-- block: sample-foundations-export -->

<!-- section: source -->

## Quelle und technische Referenz

Die Radien für Button, Input, Card, Dialog und Sheet stammen aus package/library/tokens.css der lokalen shadcn-Referenz, Revision 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90. Geometrie und Verhalten beziehen sich auf die dort dokumentierten Komponenten. Flächenvergleiche und der Exportablauf sind Handbuchbeispiele. Konturen, Füllungen und Schatten der Vergleichsprobe sind illustrative Werte. Die Ringmasse sind eine lokale Empfehlung. Die Fokus- und Exportproben verwenden die gebundenen shadcn-Komponenten.

<!-- section: accessibility -->

## Barrierefreiheit und Prüfkriterien

Prüfe mit Tab und Umschalt + Tab, ob der Fokus im offenen Dialog bleibt. Durchlaufe die Reihenfolge mit einer langen Beschriftung und in einem schmalen Fenster. Die Flächenstudien zeigen den räumlichen Bezug. Den Rückweg kannst du im Exportdialog selbst prüfen.

<!-- block: study-shape -->
