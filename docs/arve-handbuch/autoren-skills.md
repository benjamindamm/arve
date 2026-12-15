---
title: Autoren-Skills auswählen
summary: Wähle die passende Anleitung für eine Aufgabe und gib dem Agenten die erforderlichen Quellen mit.
pageScope: global
pageType: guide
order: 31
keywords: Autoren-Skills Anleitungen Auftrag
---

## Welche Entscheidung steht an?

Im Repository enthält jeder Ordner unter `.agents/skills/` eine Anleitung in `SKILL.md`. Beginne mit der wichtigsten offenen Frage und ergänze weitere Themen nur bei Bedarf.

| Aufgabe | Skill |
| --- | --- |
| Farbrollen und Kontraste einordnen | `arve-color-handbook` |
| Typografie und Textstufen vergleichen | `arve-typography-handbook` |
| Abstände und Grössen prüfen | `arve-spacing-handbook` |
| Form und Ebenen erklären | `arve-shape-layers-handbook` |
| Icons auswählen | `arve-icons-handbook` |
| Bewegung und reduzierte Bewegung beschreiben | `arve-animation-handbook` |
| Fokus, Tastatur und Berührung prüfen | `arve-interaction-handbook` |
| Seitentyp nach der Aufgabe wählen | `arve-page-types-handbook` |
| Seitenrahmen und Bereiche anordnen | `arve-page-layouts-handbook` |
| Inhalte innerhalb eines Abschnitts anordnen | `arve-content-layouts-handbook` |
| Diagramme und Datenvergleiche planen | `arve-data-visualization-handbook` |
| Einen Ablauf über mehrere Schritte beschreiben | `arve-pattern-handbook` |
| Eine einzelne Komponente dokumentieren | `arve-component-handbook` |
| Erwartete und ungewisse Wartezeiten darstellen | `arve-loading-handbook` |

Für die Arbeit mit einem vorhandenen [UI Contract](ui-contracts.md) gibt es ergänzend den Skill `arve-ui-contracts`. Prüfe zuerst, welches Paket und welche Revision zur Seite gehören.

## Den Auftrag formulieren

> Lies für [System] den Skill [Name]. Vergleiche [Seite] mit [Quelle] und [Story]. Trenne bestehende Vorgaben von Vorschlägen. Frage nach, wenn zwei Quellen einander widersprechen. Zeige die geplante Änderung und nenne die Zustände, die du prüfen würdest.

## Vom Vorschlag zur Seite

Kläre offene Regeln mit der zuständigen Person. Halte die Entscheidung und ihre Quelle im Markdown fest. Zeige Unterschiede direkt im Beispiel und prüfe die geänderten Zustände. Wenn ein Skill für diese Seite nicht passt, halte die abweichende Wahl und den Grund fest.

[Mit Agenten arbeiten](agenten.md) · [Entwurf prüfen](aenderungen-pruefen.md)
