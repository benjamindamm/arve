## Why

Teams mit einem bestehenden Storybook sollen Arve in ihrem eigenen Projekt installieren und wieder entfernen können. Bisher setzt der Einstieg eine Kopie des Arve-Repositorys und Kenntnisse interner Build-Skripte voraus.

## What Changes

**Ziel für 0.9.0, formuliert am 16. Dezember 2026.** Der Paketname `@arve/cli` wurde am 28. Dezember bestätigt. Die [Anleitung](../../../docs/cli.md) beschreibt die lokale Verwendung vor der Veröffentlichung. Der [Abnahmebericht](implementation.md) hält Umsetzung und Grenzen fest.

- Ein öffentlich installierbares npm-Paket liefert den Befehl `arve`, das Portal, die Werkzeuge für Handbücher und das optional startbare Studio. Ein Betrieb ohne Datenbank, Docker, Git und MCP bleibt möglich.
- `npx @arve/cli@latest init` führt durch die Ersteinrichtung. Das Team sieht vor jeder Änderung den Plan und kann abbrechen. Im Projekt wird die aufgelöste Version festgehalten.
- `arve.config.ts` verbindet ein oder mehrere Storybooks mit optionalen Markdown-Quellen, Marke und gewählter Redaktionsart. Die bestehende Komponentenbibliothek behält ihre Build-Werkzeuge und ihren eigenen Zugang.
- `arve dev` öffnet die lokale Vorschau, `arve studio` startet die private Redaktion und `arve build` erzeugt eine statische Leseansicht aus zugelassenen Ständen. Hilfe, Versionsausgabe und Fehler sind auch in der CI nutzbar.
- Die Abnahme installiert dasselbe Archiv in fremden Projektstrukturen. Sie umfasst Nx mit Angular und die [weiteren Storybook-Konstellationen](compatibility.md) mit eigenen Paketmanagern, unterschiedlichen Buildern und überlappenden Kennungen.

## Capabilities

### New Capabilities

- [`arve-distribution`](specs/arve-distribution/spec.md) – Paketinhalt, Abhängigkeiten, Versionierung und Auslieferung.
- [`arve-project`](specs/arve-project/spec.md) – Projektkonfiguration, Systemzuordnung, Inhalte und Composition.
- [`arve-initialization`](specs/arve-initialization/spec.md) – geführte und automatisierbare Einrichtung mit Änderungsvorschau und Bestandsschutz.
- [`arve-cli`](specs/arve-cli/spec.md) – Befehle, lokale Dienste, statischer Build und Rückmeldungen.

### Modified Capabilities

Keine. Es gibt noch keine Baseline unter `openspec/specs/`. Die Verträge für [Composition](../migrate-shadcn-to-storybook/specs/storybook-composition/spec.md) und [Studio](../add-arve-studio/proposal.md) bleiben massgeblich.

## Impact

Die spätere Umsetzung betrifft Paketbau, Pfadauflösung, Konfiguration, Start und Release-Prüfung. Ein bestehendes Projekt kann zunächst nur seine Bibliothek verbinden. Neue Handbuchseiten, Skills und Studio kommen nach eigener Wahl hinzu. Für Designerinnen und Designer bleibt der Browser der Einstieg.

Die automatische Erkennung des Nx-Projektgraphen, das Erzeugen von Nx-Targets und ein Update-Assistent bleiben für 0.10 vorgesehen. Auch eine neue Team-Anmeldung, ein neuer Editor, die Veröffentlichung von Kundendaten und ein Umbau des statischen MCP-Bestands sind ausserhalb dieses Vorhabens.

[Ausgangslage](analysis.md) · [Entscheidungen und Beispiele](design.md) · [Aufgaben](tasks.md) · [Abnahme](acceptance.md) · [Dokumentprüfung](verification.md)
