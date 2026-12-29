---
id: shadcn-themes-und-zustaende
title: Themes und visuelle Zustände
type: foundation
role: page
parent: shadcn-grundlagen
order: 20
pathMode: ancestry
summary: Dieselbe Aktion und denselben Fehler in Hell und Dunkel vergleichen. Prüfe, welche Signale auch ohne
  eigene Farben bleiben.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/grundlagen/themes-und-zustaende
---

<!-- text: col-intro -->

## Was beim Wechsel gleich bleibt

Die wichtigste Handlung bleibt in beiden Themes dieselbe. In shadcn/ui bezeichnen [Theme-Variablen](https://ui.shadcn.com/docs/theming) wie --primary und --primary-foreground die Fläche und den Text. Ihr könnt diese Rollen unterschiedlich belegen. Die folgenden Werte sind die lokale Palette des Handbuchs.

Vergleiche den Text, die Feldgrenze und den Fokus vor und nach dem Wechsel. Bei einem Bild oder einem Verlauf prüfst du in jedem Theme die schwächste Stelle hinter dem Text.

<!-- text: col-states -->

## Fehler, Auswahl und Fokus gleichzeitig

Gehe in beiden Fassungen mit Tab zur Adresse. Ersetze im hellen Feld den ersten Punkt durch @. Die Fehlermeldung verschwindet dort, der Fokus bleibt sichtbar. Die Auswahl behält ihr Häkchen. Prüfe mit erzwungenen Systemfarben auch die gestrichelte Fehlergrenze und die durchgezogene Aussenkontur.

<!-- block: sample-foundations-theme -->

<!-- block: contrast-pairs-fields -->

<!-- text: col-layers -->

## Wenn eine Fläche über einer anderen liegt

Das Menü hebt sich durch seine Kontur vom Inhalt ab. Ein Schatten kann diese Grenze unterstützen. Prüfe den Text im Menü gegen dessen eigene Fläche. Prüfe den Rand auch dort, wo er die benachbarte Karte kreuzt.

<!-- block: sample-foundations-layers -->

<!-- text: col-highlights -->

## Was die Aktion gerade tut

Beim Drücken muss die Aktion sofort reagieren. Bei «Sekundär: Dunkel» teilen sich Hover und Druck denselben Farbwert. Verstärke deshalb beim Drücken zusätzlich die Innenkontur. Auf Touch entfällt der Hover. Gib das Ergebnis nach dem Loslassen an. Erkläre Sperren neben der Aktion.

Links bleiben unterstrichen. Hilft eine Besuchsfarbe beim Wiederfinden, prüfe ihren Kontrast in beiden Themes. Ist der Unterschied für die Aufgabe wichtig, kennzeichne besuchte Ziele zusätzlich mit «Bereits geöffnet». «Gelesen» setzt eine eigene Bestätigung voraus.

<!-- block: contrast-pairs-press -->

<!-- block: contrast-pairs-all -->

<!-- block: contrast-gradient -->

<!-- text: col-feedback -->

## Handlung oder Rückmeldung?

«Entwurf löschen» kündigt einen Verlust an. «Adresse ungültig» beschreibt ein Problem. Rot allein unterscheidet beides nicht. Benenne die Folge auf der Aktion und die Korrektur am Feld.

Ersetze testweise alle Farbtöne durch Grau. Vergleiche danach mit einer Simulation für Rot-Grün- und Blau-Gelb-Sehschwächen. Bleiben Zeichen, Text und Ort eindeutig? Prüfe ausserdem die schwächste Stelle hinter dem Text.

<!-- block: status-pairs -->

<!-- block: contrast-pairs-check -->

<!-- text: col-evidence -->

## Welche Werte gelten?

Die [Farbskalen](farben.md#col-scales) und die Zuordnung der Rollen sind lokale Gestaltungsentscheidungen. Einmalige Flächen, etwa eine Medienvorschau, brauchen eine eigene Messung. Prüfe auch die tatsächlichen Ringstärken, Mischfarben und Zustände in der verwendeten Version.

<!-- block: study-themes -->
