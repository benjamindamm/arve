---
title: Arve und Storybook betreiben
summary: Starte das Portal lokal oder nutze dieselben Systemseiten direkt in Storybook.
pageScope: global
pageType: guide
order: 50
keywords: Composition Git Monorepo Installation Build GitHub Pages statisch Leseansicht Firmenlogo Schriftzug White Label
---

## Auf GitHub Pages lesen

Im [öffentlichen Arve](https://benjamindamm.github.io/arve/) kannst du nach Regeln suchen, Beispiele bedienen und die aktuelle Seite in Storybook öffnen. Die shadcn-Beispiele bedienst du direkt in der Vorschau. Welche Eigenschaften du zusätzlich unter **Controls** ändern kannst, legt das Team pro Story fest. [So prüfst du ein Beispiel](beispiele.md).

Das Team pflegt die Systemseiten als Markdown und die Beispieleinstellungen als YAML. Für die Redaktion startet es [Arve Studio](studio.md) separat. Die öffentliche Website erhält den neuen Stand mit dem nächsten erfolgreichen Build und der anschliessenden Auslieferung. Private Entwürfe und Gespräche bleiben in Studio.

## Redaktion ausprobieren

Wechsle in den Ordner `storybook/` und installiere die Abhängigkeiten mit `npm ci`. Starte mit `npm run studio:core` die lokale Demo und öffne die im Terminal angezeigte Adresse. Die Demo öffnet eine eigene Kopie mit Beispieländerungen. Zum Ausprobieren des optionalen Editors installiere zusätzlich `npm ci --prefix studio/editor` und starte nach dem Beenden der ersten Variante `npm run studio`.

[Änderungen in Arve Studio prüfen](studio.md)

## Die passende Ansicht starten

Wechsle im Repository in den Ordner `storybook/`. Installiere die Abhängigkeiten mit `npm ci`.

- Für Arve starte `npm run dev:arve` und öffne `http://127.0.0.1:6006/arve/index.html`.
- Für Storybook allein starte `npm run dev` und öffne `http://127.0.0.1:6006/`.

Beende den laufenden Prozess, bevor du zwischen den beiden Startbefehlen wechselst. Beide nutzen dieselben Ports.

Für eigene Bibliotheken startet das Team seine Storybooks zuerst. Über `ARVE_REFERENCES_FILE` gibst du den absoluten Pfad zur Referenzliste an. Dann startet Arve nur den gemeinsamen Host. Die Bibliotheken laufen beim Beenden von Arve weiter.

## Eigenes Logo verwenden

Das Team kann beim Bauen von Portal und Studio über `ARVE_BRAND_FILE` dieselbe Datei mit dem Firmennamen und dem Logo angeben. Ein kurzer Schriftzug für kleine Bildschirme und ein eigenes Browser-Icon sind optional. Die [Anleitung mit Beispieldatei](https://github.com/benjamindamm/arve/blob/main/storybook/README.md#firmenlogo-und-schriftzug-ersetzen) erklärt die Einrichtung.

## Was bleibt beim Wechsel erhalten?

Die Systemseiten, Stories und ihre Kennungen bleiben im Repository. Storybook Composition verbindet die konfigurierten Bibliotheken. Jede Bibliothek liefert ihren eigenen Index.

Das Arve-Handbuch gehört zum Portal. Seine Markdown-Dateien bleiben im Repository, wenn du allein Storybook auslieferst. Für einen Link, der auch ohne den gemeinsamen Host funktioniert, wähle auf der Systemseite **⋯ → Original öffnen** und kopiere dort die Adresse.
