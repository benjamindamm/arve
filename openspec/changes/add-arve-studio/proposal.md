## Why

Arve hat bereits eine Redaktion mit Seitenbaum, Entwurfsvorschau, Vergleich, Rückfragen und Freigaben. Die Storybook-Handbücher liegen inzwischen als Dateien vor. Designerinnen sollen externe Beiträge im Browser visuell vergleichen, zusammenführen und freigeben können, während Entwicklung und Agenten dieselben Quellen mit ihren Werkzeugen weiterverwenden. Auch ein Team mit einem einfachen Projektordner soll anfangen können.

## What Changes

- Die bestehende Redaktion fachlich fortführen. Arve Studio funktioniert vollständig als Prüfansicht mit zwei austauschbaren Speicheradaptern. Ein optionaler Basiseditor ergänzt Textkorrekturen und Bildpflege. Der Dienst läuft beim Kunden ohne eigene Datenbank.
- Zuerst den Dateimodus vollständig erproben. Eine geschützte Arbeitskopie ermöglicht Zwischensicherung, Übergabe, Vorschau und Vergleich bis zur bewussten Übernahme. Das freigegebene Original bleibt während der Bearbeitung lesbar.
- Git optional ergänzen. Gemeinsame Entwürfe lassen sich über einen Branch abgleichen, externe Beiträge visuell zusammenführen und ältere Stände als neue Änderung wiederherstellen. Die Integration mit einem Git-Anbieter ist eine weitere, getrennte Entscheidung.
- Den bestehenden Arve-Rahmen und die native Storybook-Darstellung nutzen. Derselbe Inhalt bleibt in reinem Storybook lesbar und ohne Studio editierbar. Arves Produkthandbuch bleibt ausserhalb der Systembibliotheken.
- Seiten einzeln freigeben und im vorhandenen YAML-Kopf auf die geschützte Entscheidung verweisen. Den Status wie bisher mit Rahmen, Seitenlabel und Punkten in der Arve-Navigation zeigen.
- Rechte, Dateitreue, Schutz der Vorschau und die Trennung von Speichern, Freigeben, Übernehmen und Ausliefern gelten in beiden Betriebsarten.

## Capabilities

### New Capabilities

- `studio-intake` – externe Änderungen erkennen, zuordnen, prüfen und übergeben.
- `studio-editor` – optionaler Basiseditor für Text, Links und Bilder nach dem eigenständig abnehmbaren Prüfablauf.
- `studio-content` – gemeinsame Markdown- und YAML-Quellen, Systemstruktur, Skills und verlustfreie Änderungen.
- `studio-files` – eigenständig betreibbare Dateiredaktion mit privater Arbeitskopie und abgesicherter Übernahme.
- `studio-git` – optionale Git-Synchronisation, Versionsgeschichte und Anbindung eines Git-Anbieters.
- `studio-preview` – geschützte Entwurfsvorschau, Story-Auswahl, Composition und Suche.
- `studio-review` – visueller Abgleich, Gespräch, Prüfung, Freigabe und Auslieferung.
- `studio-operations` – Betrieb ohne Datenbank, Berechtigungen, Isolation, Ausfallsicherheit und Adapterwechsel.

### Modified Capabilities

Keine bestehende Baseline wird geändert. Der [Storybook-Pilot](../migrate-shadcn-to-storybook/proposal.md) bleibt unabhängig nutzbar.

## Impact

Die Umsetzung im [lokalen Pilot](../../../storybook/studio/README.md) betrifft Portal, Redaktion, Inhaltswerkzeuge, Vorschau und Betrieb. Der normale Storybook-Build erhält keine Abhängigkeit vom Redaktionsdienst. Der Pilot arbeitet mit isolierten Kopien der shadcn-Referenz und einem zweiten Testsystem. Es gibt keine Umschaltung laufender Kundeninstallationen, keine automatische Bestandsmigration und keine Änderung am Payload-Schema.

[Ausgangslage](analysis.md) · [Entscheidungen](design.md) · [Umsetzung](tasks.md) · [Abnahme und Konzeptabdeckung](acceptance.md) · [Prüfergebnisse und Grenzen](verification.md)
