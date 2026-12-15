# Migration des Arve-Handbuchs

15. Dezember 2026 · [Neues Handbuch](arve-handbuch/index.md) · [Portal und Betrieb](arve-storybook-portal.md)

## Umfang

Die [Bestandsliste](../openspec/changes/improve-arve-handbook/pages.md) enthält elf Produktseiten, fünf Übersichten und vierzehn Leitfäden. Ausgehend von den sechs bereits vorhandenen Seiten des neuen Portals sind 26 Markdown-Dateien hinzugekommen. Zwei alte Produktseiten gingen in vorhandenen Seiten auf, zwei wurden zusammengeführt und die Anleitung zum statischen MCP entfiel. Die später ergänzte [Studio-Anleitung](arve-handbuch/studio.md) bringt das neue Handbuch auf 33 Seiten. Die bisherige Anwendung behält ihre Quellen. Für das neue Portal werden ausschliesslich die Markdown-Dateien gepflegt.

## Entscheidungen zu den Produktseiten

| Bisheriger Pfad ab `/handbuch` | Ziel und Änderung |
| --- | --- |
| `/` | [Übersicht](arve-handbuch/index.md) um den FAQ-Durchlauf und die Wege ins Gestaltungswissen ergänzt |
| `arbeitsweise` | [Von der Quelle zur Regel](arve-handbuch/arbeitsweise.md) verbindet Entscheidungen, Markdown, Stories, Versionsgeschichte und Veröffentlichung |
| `rechte-und-freigabe` | [Prüfung und Freigabe](arve-handbuch/rechte-und-freigabe.md) beschreibt Aufgaben im Team und den geprüften Git-Stand |
| `redaktion` | Die offene Formularfrage und die Unterscheidung von Entwurf, Prüfung, Freigabe und Auslieferung stehen ebenfalls in [Prüfung und Freigabe](arve-handbuch/rechte-und-freigabe.md). Die alte Statusmaske entfällt. |
| `aenderungen-pruefen` | [Änderungen mit Agenten prüfen](arve-handbuch/aenderungen-pruefen.md) mit lokaler FAQ-Übung, Auftrag und Korrektur |
| `autoren-skills` | [Autoren-Skills auswählen](arve-handbuch/autoren-skills.md) ordnet Aufgaben den Anleitungen im Repository zu |
| `ui-contracts` | [UI Contracts verstehen](arve-handbuch/ui-contracts.md) erklärt die optionale Zuordnung über Markdown und den Implementierungsnachweis |
| `statischer-mcp` | Entfällt. Das Storybook-Portal liefert den früheren statischen MCP-Export nicht aus. Die Frage nach dem gelesenen Stand bleibt in der Agentenanleitung. |
| `agenten` | [Mit Agenten arbeiten](arve-handbuch/agenten.md) um Musterantwort und Quellenprüfung ergänzt |
| `interaktion-mit-agenten` | [Entscheidungen mit Agenten klären](arve-handbuch/interaktion-mit-agenten.md) mit Farbvergleich, eigener Antwort, offener Entscheidung und manueller Übergabe |
| `eigenes-system` | [Ein eigenes Design-System dokumentieren](arve-handbuch/eigenes-system.md) führt über eigene Quellen, Seitentypen und Composition zur ersten Seite |

## Gestaltungswissen

Die [Wissensübersicht](arve-handbuch/wissen/index.md) führt zu allen vier Kapiteln und 14 Beiträgen. Die Pfade im Portal verwenden weiterhin `/handbuch/wissen` im Parameter `path`. Das ist keine Weiterleitung von früheren Webadressen.

- [Methoden und Auswahl](arve-handbuch/wissen/method.md) umfasst Auswahl und Suche, destruktive Aktionen, Komponentenauswahl, Gestaltungsabläufe, Systemzustände und Tabellen.
- [Barrierefreiheit und Inhalte](arve-handbuch/wissen/accessibility.md) enthält die Formularübung, Textvergleiche und den Wegweiser für Felder und Fehlermeldungen.
- [Betrieb und Technik](arve-handbuch/wissen/operations.md) behält Plattformen, Releases und Referenzpflege. Die technische Anbindung erklärt jetzt Index, Composition und den Direktzugriff auf Quellen.
- [Mitwirken](arve-handbuch/wissen/contribute.md) führt zu „Einen Vorschlag übergeben“. Die unterschiedliche Benennung macht den Einstieg und den Beitrag unterscheidbar.

Die fachlichen Texte, Tabellen, Aufgaben und Links stehen in Markdown. Sieben Übungen verwenden geprüfte React-Komponenten, die das Portal bei Bedarf lädt. Die Übungen simulieren nur die dokumentierte Aufgabe und schreiben keine Daten ins Repository. Bei reiner Markdown-Lektüre bleiben Aufgaben und Regeln lesbar.

## Nachweis und Grenzen

Der Build prüft Seitenköpfe, eindeutige Pfade, Hierarchie, Übungskennungen und interne Markdown-Verweise. Der [Browsertest](../storybook/tests/manual-browser.mjs) öffnet jede Seite bei 320 Pixel Breite und prüft je eine Interaktion in den sieben Übungen sowie Kapitelwechsel und Abschnittslinks. Prüfungen auf echten Touch-Geräten und mit Screenreader stehen aus. Die [Veröffentlichung auf GitHub Pages](deployment/github-pages.md) hat eine eigene Prüfung.
