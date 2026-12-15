# Freigaben bei unveränderter Seitenausgabe erhalten

## Why

Ein neuer Build verändert heute den Ausgabenachweis jeder Seite. Auch der allgemeine Änderungszeitpunkt eines Design-Systems kann eine erneute Prüfung auslösen. So füllt ein technisches Update die Redaktion mit Aufgaben, obwohl die Ausgabe gleich geblieben sein kann. Bei 163 bestehenden Seiten fehlt ausserdem ein vollständiger historischer Ausgabenachweis.

## What Changes

- **P0** Inhalt, Seitenausgabe, technische Herkunft und Berechtigung getrennt prüfen. Bei unverändertem Inhalt und nachgewiesen gleichwertiger Ausgabe die bestehende menschliche Freigabe erhalten.
- **P0** Die 163 Bestandsfälle einzeln rekonstruieren, vorab bilanzieren und nur belegte Freigaben übernehmen. Bestehende Veröffentlichungen bleiben erreichbar.
- **P1** Automatische Vorher-nachher-Vergleiche in die vorhandene Update-Prüfung integrieren. Der Redaktion die betroffene Stelle, den Grund und die Vergleichsansicht anbieten.
- **P2** Vergleichskosten begrenzen und die Treffsicherheit im Betrieb kontrollieren.

## Capabilities

### New Capabilities

- `editorial-output-continuity` regelt die Fortgeltung einer Freigabe bei Updates und die nachweisbare Übernahme früherer Entscheidungen.

### Modified Capabilities

Keine bereits archivierte Spezifikation wird geändert. Der Entwurf ergänzt [die bestehende Freigabeprüfung](../harden-editorial-upgrades/specs/editorial-approval-evidence/spec.md). Ein Inhalts-Hash allein genügt weiterhin nicht.

## Impact

Betroffen sind die Arve-Fachlogik, Payload-Adapter, Veröffentlichungsereignisse, Vergleichsansichten, Update-Prüfungen, Sicherung und Betriebsanleitung. Keine automatische Veröffentlichung, keine Änderung redaktioneller Inhalte oder nachträgliche Freigabe durch Agenten. Dieser Entwurf führt keine Migration aus.

[Entscheidungen](design.md) · [Prioritäten](tasks.md) · [Bestand und Abnahme](acceptance.md) · [Anforderungen](specs/editorial-output-continuity/spec.md)
