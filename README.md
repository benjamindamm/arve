<p><img src="public/arve-mark.svg" alt="Arve-Logo" width="64" height="64"></p>

# Arve

**Das Design-System-Handbuch für Design, Entwicklung und KI-Agenten.**

Arve verbindet Gestaltungsregeln, echte Komponentenbeispiele und die redaktionelle Freigabe. Fachtexte liegen als Markdown im Projekt. Designerinnen und Designer können Änderungen im Browser vergleichen, kombinieren und freigeben. Entwickler und Agenten bearbeiten dieselben Quellen mit ihren eigenen Werkzeugen.

[Handbuch](docs/arve-handbuch/index.md) · [Studio ausprobieren](#studio-ausprobieren) · [Betrieb](storybook/studio/README.md) · [Changelog](CHANGELOG.md) · [Releases](https://github.com/benjamindamm/arve/releases)

## Was zusammengehört

| Aufgabe | Einstieg |
| --- | --- |
| Regeln finden und Beispiele ausprobieren | Das [Arve-Portal](docs/arve-storybook-portal.md) bietet Navigation, Abschnittssuche und den direkten Wechsel zu Storybook. |
| Komponenten und Eigenschaften untersuchen | [Storybook](storybook/README.md) stellt Docs, Stories und die nativen Werkzeuge bereit. Composition verbindet mehrere eigenständige Bibliotheken. |
| Einen Vorschlag prüfen | [Arve Studio](docs/arve-handbuch/studio.md) zeigt Original, Entwurf und Ergebnis. Text, Bilder und Beispiele lassen sich getrennt beurteilen. |
| Dokumentation erstellen | [Seitentypen und Autoren-Skills](.agents/skills/README.md) geben Struktur und fachliche Fragen vor. [Markdown und YAML](storybook/studio/format.md) bleiben direkt lesbar. |

Das mitgelieferte [shadcn-Handbuch](storybook/systems/shadcn/content/index.md) umfasst fünf Kapitel, 116 Dokumentationsseiten und 144 Stories. Es dient als Referenz. Andere Systeme können eigene Inhalte und Beispiele bereitstellen. Das Arve-Produkthandbuch liegt separat unter [docs/arve-handbuch](docs/arve-handbuch/).

## Studio ausprobieren

Für die lokale Demo brauchst du Linux, Node.js ab 22.18 und npm. Alle folgenden Befehle laufen ab dem Projektstamm. Die Installation im Unterordner genügt. Der erste Start baut die Beispielbibliothek.

```sh
cd storybook
npm ci
npm ci --prefix studio/editor
npm run studio
```

Öffne [Arve Studio](http://127.0.0.1:6406/). Im Entwurf **Button und Touch-Bedienung** kannst du den Touch-Hinweis übernehmen, das ursprüngliche Bild behalten und beide betroffenen Seiten einzeln freigeben. [Schritt für Schritt zur ersten Prüfung](docs/arve-handbuch/studio.md)

Die Demo meldet ein lokales Testkonto an. Sie arbeitet in einer eigenen Kopie unter `~/.local/share/arve-studio/demo`. Verwende dafür nur Beispieldaten. Für den Vergleich ohne Editor genügen `npm ci` und `npm run studio:core` im Ordner `storybook/`. Beide Varianten verwenden dieselben Demo-Daten und Ports.

## Vom Handbuch in die Redaktion

Starte zusätzlich in einem zweiten Terminal das Portal mit der Adresse von Studio.

```sh
cd storybook
ARVE_STUDIO_ORIGIN=http://127.0.0.1:6406 npm run preview:arve
```

Öffne [Button im Portal](http://127.0.0.1:6206/handbuch/arve/?path=/docs/shadcn_komponenten-button--handbuch). **Änderungen prüfen** führt zur passenden Seite in Studio. **Zum Handbuch** bringt dich zur Leseansicht zurück. [Das Produkthandbuch](http://127.0.0.1:6206/handbuch/arve/?path=/handbuch) erklärt die Bedienung.

Für das Portal allein genügt `npm run preview:arve` ohne Studio-Adresse. Für [Storybook ohne Arve-Oberfläche](http://127.0.0.1:6006/) starte `npm run dev` unter `storybook/`. Die [Übersicht der Betriebsarten](storybook/README.md) beschreibt Entwicklung, statische Builds und Composition.

## Im eigenen Projekt arbeiten

- **Dateien** ermöglichen den Einstieg ohne Git, Datenbank oder MCP. Studio hält Ausgangsstand, externe Arbeitskopie und Prüfergebnis getrennt. Ein verwaltetes Ziel kann zusammengehörige Dateien gemeinsam übernehmen.
- **Git** ergänzt die gemeinsame Arbeit auf einem Branch, Verlauf und selektive Wiederherstellung. Studio bedient Git serverseitig. Bei konkurrierenden Änderungen entscheidet die Redaktion im Vergleich. Anbieterprüfung und Auslieferung sind getrennt konfigurierbar.
- **Freigaben** beziehen sich auf die konkrete Seite und ihre Darstellung. Der YAML-Kopf verweist auf einen geschützten Nachweis. **Nur freigeben** sichert die Entscheidung. **Übernehmen** überträgt das geprüfte Ergebnis oder reicht es zur Integration ein. **Veröffentlicht** setzt eine bestätigte Auslieferung voraus.
- **Agenten** lesen die [Formatregeln](storybook/studio/format.md), verwenden den passenden [Autoren-Skill](.agents/skills/README.md) und arbeiten in einer zugewiesenen Kopie oder einem Entwurfsbranch. Fachliche Freigaben liegen bei Menschen.

Arve Studio ist in 0.8.0 ein technischer Pilot. Vor dem Kundeneinsatz sind Identitäten, Zugriffe, Sicherung und Auslieferung festzulegen. Die [Einrichtung](storybook/studio/README.md), die [Betriebsanleitung](storybook/studio/betrieb.md) und der [Prüfbericht](openspec/changes/add-arve-studio/verification.md) beschreiben die Voraussetzungen und offenen Praxistests.

## Bestehende Installationen mit Payload

Die bisherige Anwendung mit Payload CMS, PostgreSQL, Docker und MCP bleibt verfügbar. Bestehende Datenbanken und Freigaben werden durch die Studio-Demo nicht verändert. Die [öffentliche Referenz](https://benjamindamm.github.io/arve/) und der bisherige GitHub-Pages-Workflow verwenden weiterhin den statischen Export dieser Anwendung.

[Payload lokal starten](docs/payload-einstieg.md) · [Docker und Updates](docs/deployment/docker.md) · [Redaktion und Rechte](docs/operations.md) · [MCP-Bridge](packages/arve-mcp/README.md) · [Statische Website](docs/deployment/github-pages.md)

## Mitwirken

[AGENTS.md](AGENTS.md) gibt den Einstieg ins Repository. Für Änderungen an Storybook und Studio gelten die [Storybook-Tests](storybook/README.md#tests) und die [Studio-Prüfungen](storybook/studio/README.md#den-piloten-prüfen). Für Versionswechsel siehe [Releases](docs/releases.md). Architekturentscheidungen und offene Aufgaben stehen in [OpenSpec](openspec/README.md).
