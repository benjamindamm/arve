---
id: shadcn-interaktion
title: Interaktion
type: foundation
role: page
parent: shadcn-grundlagen
order: 80
pathMode: ancestry
summary: Bedienbarkeit, Fokus und Auswahl unterscheiden. Verfolge den Weg vom ersten Tab bis zur gespeicherten
  Einstellung.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/grundlagen/interaktion
---

<!-- section: purpose -->

## Zweck und Geltungsbereich

Bedienbarkeit muss schon vor der ersten Berührung erkennbar sein. Im Lesetext kennzeichnet die Unterstreichung das Ziel. Die Kontur zeigt, wo du schreiben kannst. Das Verb auf der Taste nennt die Aktion.

<!-- block: interaction-example-recognition -->

<!-- section: roles -->

## Rollen und Verwendung

Entscheide zuerst, was beim Auslösen geschieht. Ein Link führt zu einem Ziel, eine Taste führt eine Handlung aus. Die visuelle Gewichtung kannst du unabhängig davon wählen.

<!-- text: interaction-states -->

## Was verändert sich beim Bedienen?

Vergleiche Button und Textlink in den vier Zuständen. Hover zeigt, worauf die Maus weist. Der Ring markiert das Tastaturziel. Beim Drücken reagieren beide Elemente sofort. Probiere es darunter aus. Mit der Leertaste löst du «Speichern» aus, mit Enter folgst du dem Link «Bericht».

<!-- block: interaction-example-states -->

<!-- text: interaction-ring -->

## Wo ist der Fokus, was bleibt ausgewählt?

Auf hellem Grund trennt ein Abstand den Ring von der Kontur. Auf dunklem Grund hebt sich der Ring durch eine zweite Farbe ab. Gehe mit Tab von «Fotos» zu «Briefe». Der Fokus wandert weiter, das Häkchen bleibt bei «Fotos». Mit der Leertaste markierst du einen weiteren Ordner.

<!-- block: interaction-example-focus -->

<!-- text: interaction-flying -->

## Wann hilft ein bewegter Rahmen?

Wechsle mit Tab und Umschalt + Tab zwischen den Ordnern. Der feste Ring zeigt das Ziel sofort. Der blaue Rahmen folgt der Bewegung. Erschwert er bei schnellen Wechseln die Orientierung, lass ihn weg. Bei reduzierter Bewegung im System springt der Rahmen direkt zum Ziel.

<!-- text: interaction-choice -->

## Soll sich ein Ziel öffnen oder ein Wert ändern?

Beide Links führen zur selben Übersicht. Die gefüllte Fläche gibt dem zweiten Link mehr Gewicht. Wähle mit den Pfeiltasten einen Zeitraum und gehe mit Tab weiter. Die Auswahl bleibt bestehen. Erst «Filter zurücksetzen» wechselt zurück zum Monat.

<!-- block: interaction-example-period -->

<!-- text: interaction-availability -->

## Warum ist die Aktion gesperrt?

Zeige den Grund dort, wo die Aktion erwartet wird. Auch wer mit Tab über die gesperrte Taste hinweggeht, muss erfahren, was fehlt. Vervollständige die Angaben und bestätige sie einmal.

Nach der Bestätigung bleibt der Fokus auf der Taste. Der Status nennt das Ergebnis. Ein weiterer Tastendruck oder Tipp löst die Aktion erst nach einer Änderung wieder aus.

<!-- block: interaction-example-availability -->

<!-- section: source -->

## Quelle und technische Referenz

Die Beispiele verwenden shadcn/ui. Sie verstärken die Kontur der leeren Felder und der Auswahlzeichen auf Weiss. Die gedrückte Taste, der zweifarbige Fokusring und der bewegte Rahmen zeigen lokale Gestaltungsmöglichkeiten.

<!-- text: interaction-sources -->

## Tastatur und sichtbare Signale

[Fokus](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [Farbe](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html), [Bewegung](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html), [Links](https://www.w3.org/WAI/ARIA/apg/patterns/link/), [Buttons](https://www.w3.org/WAI/ARIA/apg/patterns/button/), [Tastatur und Auswahl](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/), [Dialoge](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [Einfügemarke](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-color)

<!-- text: interaction-related -->

## Im Handbuch

[Button](../komponenten/button.md), [Input](../komponenten/input.md), [Visuelle Zustände](themes-und-zustaende.md), [Barrierefreiheit](barrierefreiheit.md)

<!-- section: accessibility -->

## Barrierefreiheit und Prüfkriterien

Durchlaufe denselben Weg vorwärts und rückwärts. Tab wechselt das Bedienelement, Pfeiltasten bewegen die Wahl in der Gruppe. Im Textfeld markiert die Einfügemarke die Schreibposition, der Fokusrahmen das Feld. Prüfe bei Touch die Aktion ohne vorheriges Zeigen.

<!-- text: interaction-skip -->

## Direkt zur Aufgabe springen

Der erste Tab im Beispiel zeigt «Zum Hauptinhalt». Enter führt zur Überschrift. Der nächste Tab erreicht die gewählte Option. Kürze auch den Weg zwischen wiederkehrenden Bereichen. Benenne jede Navigation nach ihrer Aufgabe, etwa «Einstellungen» und «Projekte». Der [Seitenrahmen](../layout/seitenrahmen.md) zeigt, wie sich die Navigation bei wenig Platz verhält.

In der Gruppe ändert eine Pfeiltaste die Wahl. Ein Tipp auf die beschriftete Zeile bewirkt dasselbe. Die Übersicht zeigt bis zur Übernahme den bisherigen Stand. Danach meldet eine Statuszeile das Ergebnis, während der Fokus auf «Übernehmen» bleibt.

Zeige ein Kürzel direkt beim Befehl. «Speichern» muss auch per Tipp und über Tab erreichbar bleiben. Prüfe im Textfeld, ob die Tastenkombination dort schon eine Funktion hat. Lass Befehle für Texteingabe, Browser und Vorlesesoftware frei.

<!-- block: sample-foundations-access -->

<!-- text: interaction-close -->

## Was passiert beim Schliessen?

Öffne den Dialog und ändere den Namen. Escape und «Abbrechen» verwerfen die Eingabe. «Übernehmen» speichert sie nur für dieses Beispiel. In beiden Fällen kehrt der Fokus zu «Name bearbeiten» zurück.

<!-- block: interaction-example-rename -->

<!-- text: overview-task -->

## Eine Aktion von Anfang bis Ende prüfen

Von der ersten Gestaltungsidee zur Prüfung eines vollständigen Zustandswechsels.

Nenne die Folge, etwa «Bericht speichern». Wähle dann in [Farbe](farben.md) das Paar für Aktion und Text. Gleiche es mit den [Theme-Variablen](themes-und-zustaende.md) ab.

Erreichst du die Aktion mit Tab und erkennst du ihren [Fokus](interaktion.md) in Hell und Dunkel? Tippe sie an. Die Bestätigung muss auch bei [reduzierter Bewegung](bewegung.md) lesbar bleiben. Die [Checkliste zur Barrierefreiheit](barrierefreiheit.md) hilft bei der Prüfung des ganzen Ablaufs.

<!-- block: overview-example -->

<!-- block: study-overview -->
