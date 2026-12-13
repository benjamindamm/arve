# Darstellungen im Handbuch wiederherstellen und bei Migrationen erhalten

## Why

Wer auf «Suchen und Filtern» eine Projektliste ausprobieren will, findet die Aufforderung und die Beispieldaten, aber kein Suchfeld. Daneben zeigen Komponenten Ersatztexte, weil ihre Beispielpakete fehlen. Eine Neufassung des Textes löst keines dieser Probleme.

Die Umstellung auf systemunabhängige Seiten hat wichtige Regeln vereinfacht. Ein Teil des früheren Nutzens steckte jedoch in Code, den der Seed nie enthalten hat. Der Erfolg einer Migration muss auch daran gemessen werden, ob eine Person nachher noch dieselbe Aufgabe lösen kann.

## What Changes

- **Erhalten vor Neuschreiben.** Den früheren Ablauf, die Daten und die aktuelle Darstellung je Seite vergleichen. Eine redaktionelle Neufassung braucht eine eigene fachliche Begründung.
- **Betrieb zuerst prüfen.** Fehlende Manifeste, Herkunft der Beispiele, Auslieferung und Freigaben getrennt diagnostizieren. Vorhandene Beispiele wiederverwenden.
- **Funktionen übertragen.** Eine vorhandene Darstellung binden, eine kleine Probe in den passenden Abschnitt einfügen oder ein isoliertes Beispielpaket einsetzen. Neue gemeinsame Renderer nur für nachgewiesene Lücken vorsehen.
- **Qualität sichern.** Sichtbare und bedienbare Ergebnisse vor dem Abschalten eines bisherigen Wegs prüfen. Fehlende Nachweise bleiben offen, auch bei erfolgreichen Strukturprüfungen.

## Capabilities

### New Capabilities

- `handbook-presentation-recovery` erhält Leseraufgaben, Daten und Systemgrenzen bei der Übertragung.
- `handbook-example-readiness` beschreibt, wie die Redaktion eine funktionierende Einbettung und eine sinnvolle Alternative erkennt.
- `handbook-presentation-acceptance` legt Vergleich, Freigabe, Wiederholbarkeit und Rückkehr zum vorigen Stand fest.

### Modified Capabilities

Keine Änderung an einer veröffentlichten OpenSpec-Baseline. Dieser Entwurf konkretisiert die [Seitendarstellungen](../decouple-page-presentations/proposal.md), den [kanonischen Aufbau](../canonical-page-structure/proposal.md) und die [Modulverträge](../add-design-system-modules/START-HERE.md). Die bestehenden Verträge für Struktur, Berechtigungen und Veröffentlichung bleiben führend.

## Impact

Betroffen sind später die Redaktionsvorschau, Portal, Paketauslieferung, Referenzdaten, Export und Import, statische Ausgabe, Suche und MCP. Der Pilot vergleicht shadcn mit einem zweiten unabhängigen System. Eine dritte Installation muss dieselben Fähigkeiten ohne Änderungen am Arve-Code verwenden können.

**Nur Entwurf.** Kein Zurücksetzen des Produkts, keine pauschale Aktivierung alter Sonderfälle, keine CMS- oder Seed-Änderung, keine Veröffentlichung. Die Seitenanalyse entscheidet über den Bedarf, nicht über eine Freigabe.

## Lesereihenfolge

1. [Ursachen und Belege](analysis.md)
2. [Alle aktuellen Systemseiten](pages.md), [fachlicher Abgleich der 69 Beispiele](examples.md) und [historische Zuordnung](inventory.md)
3. [Zielarchitektur und Entscheidungen](design.md)
4. [Übertragung](specs/handbook-presentation-recovery/spec.md), [Beispielbetrieb](specs/handbook-example-readiness/spec.md) und [Abnahme](specs/handbook-presentation-acceptance/spec.md)
5. [Abnahmeplan](acceptance.md) und [Arbeitspakete](tasks.md)
6. [Prüfbericht zum Entwurf](verification.md)
