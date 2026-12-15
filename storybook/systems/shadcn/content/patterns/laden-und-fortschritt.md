---
id: shadcn-laden-und-fortschritt
title: Laden und Fortschritt
type: pattern
role: page
parent: shadcn-patterns
order: 3.5
pathMode: chapter
summary: Zeige, was gerade lädt und welche Arbeit daneben möglich bleibt.
authoringSkillMode: override
authoringSkill: arve-loading-handbook
searchMetadata:
  synonyms:
    - Loader
    - Loading
    - Ladezustand
    - Nachladen
    - Skeleton
    - Spinner
    - Backdrop
    - blockierendes Laden
    - Layoutverschiebung
skill: arve-loading-handbook
skillSource: override
path: /systems/shadcn/patterns/laden-und-fortschritt
sources:
  - label: shadcn · Skeleton
    url: https://ui.shadcn.com/docs/components/skeleton
    type: documentation
  - label: WAI · Statusmeldungen
    url: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    type: documentation
  - label: Layoutstabilität
    url: https://web.dev/articles/optimize-cls#images-without-dimensions
    type: documentation
---

<!-- text: loading-task -->

## Wann braucht es eine Rückmeldung?

Zeige sofort, dass der Vorgang begonnen hat. Liegt das Ergebnis schon vor, zeige es direkt. Ein kurz aufblitzender Spinner lenkt dann ab. Dauert der Vorgang an, benenne die laufende Arbeit am Auslöser oder im betroffenen Bereich. Biete bei langer Wartezeit einen sicheren Abbruch oder einen Rückweg an, wenn die Aufgabe das erlaubt.

<!-- text: loading-usage -->

## Platz freihalten oder laufende Arbeit zeigen?

Steht die Form schon fest, hält ein Skeleton den Platz frei. Reserviere bei Bildern und Grafiken das passende Seitenverhältnis. Bei einer laufenden Aktion mit unbekanntem Umfang genügen eine Statusmeldung und bei Bedarf ein Spinner.

<!-- block: sample-patterns-loading -->

<!-- text: loading-flow -->

## Ab wann ist der Fortschritt messbar?

Beginne ohne Prozentzahl. Sobald die Gesamtgrösse feststeht, zeige den übertragenen Anteil am selben Ort. Wechsle nach bestätigtem Abschluss zur Erfolgsmeldung. Beim Abbruch bleibt hier die gewählte Datei erhalten. Der nächste Versuch beginnt bei null.

<!-- block: sample-patterns-transfer -->

<!-- text: loading-states -->

## Was bleibt während des Ladens bedienbar?

Lass beim Aktualisieren den letzten bestätigten Stand sichtbar. Sperre Entscheidungen, die neue Daten brauchen. Hänge beim Nachladen neue Zeilen an, ohne die Leseposition zu verschieben. Sperre nur die betroffene Aktion. Eine unterbrochene Verbindung zum gesamten Arbeitsbereich kann eine umfassendere Sperre erfordern.

Eine eindeutige Ablehnung ersetzt den Spinner durch Grund und nächsten Schritt. Erhalte die Eingabe. Fehlt die Bestätigung, kläre vor einem neuen Versuch den Ausgang. Bei leerem Ergebnis nenne den passenden Ausweg.

<!-- block: sample-patterns-service -->

<!-- text: loading-accessibility -->

## Welche Zwischenstände werden angesagt?

Kündige den Start, den Übergang zum messbaren Umfang, eine sinnvolle Zwischenmarke und das Ergebnis an. Hier ist die Hälfte eine solche Marke. Den genauen Wert kann man jederzeit abfragen. Lies keine einzelnen Platzhalter oder jeden Prozentpunkt vor.

Halte Status und Abbruch auch ohne Animation, mit Tastatur und per Tipp erreichbar. Prüfe, ob eine Sperre alle Eingabewege erfasst und der Fokus nach dem Vorgang an einer sinnvollen Stelle bleibt.

<!-- text: scope -->

[Skeleton](../komponenten/skeleton.md) · [Spinner](../komponenten/spinner.md) · [Progress](../komponenten/progress.md) · [Ergebnisse und Auswege](laden-leer-fehler.md)

<!-- text: guide-evidence -->

## Geltung und Quellen

Alle Abläufe laufen lokal. Dauer, Dateigrösse und Zwischenmeldung dienen der Anschauung. Es gibt keine allgemeine Wartezeit für einen Spinner.

[Carbon · Laden](https://www.carbondesignsystem.com/building-blocks/core/patterns/loading) · [Carbon · Fortschritt](https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/guidelines) · [WAI · Rückmeldungen](https://www.w3.org/WAI/tutorials/forms/notifications/)
