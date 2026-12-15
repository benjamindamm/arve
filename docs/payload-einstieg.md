# Arve mit Payload CMS

Diese Anleitung beschreibt die bestehende Anwendung mit PostgreSQL, Docker und MCP. Für das dateibasierte Handbuch mit Storybook und Studio folge dem [aktuellen Einstieg](../README.md).

## Mit Docker starten

Arve wird aus den Quellen gebaut. Voraussetzung sind Docker mit Compose und ein Checkout des Repositorys; Node.js auf dem Host ist nicht nötig. Der erste Build lädt die Abhängigkeiten und erstellt die produktive Anwendung. Nach jedem Release stehen zusätzlich geprüfte Images auf GHCR und Docker Hub bereit.

```sh
mkdir -p bootstrap
cp .env.docker.example .env.docker
printf '\nPAYLOAD_SECRET=%s\nPOSTGRES_PASSWORD=%s\n' "$(openssl rand -hex 32)" "$(openssl rand -hex 24)" >> .env.docker
docker compose --env-file .env.docker -f compose.production.yaml up -d --build --wait
```

Mit `ARVE_REFERENCE_SYSTEMS` lässt sich beim ersten Start wählen, ob Arve die shadcn-Referenz einrichtet. Wähle dazu `shadcn` oder für eine leere Installation `none`. Datenbankname, Benutzer, Passwort, Host und Port lassen sich in `.env.docker` einstellen. Für eine bestehende Datenbank ist alternativ `DATABASE_URI` möglich. Beim ersten Start richtet Arve die gewählten Referenzsysteme in der neuen Datenbank ein. Ein bereits vorhandenes System wird erhalten. Datenbank und hochgeladene Dateien liegen in dauerhaften Volumes.

| Einstieg | Adresse |
| --- | --- |
| Portal | [localhost:3010](http://127.0.0.1:3010/) |
| shadcn-Referenz | [/systems/shadcn](http://127.0.0.1:3010/systems/shadcn) |
| Redaktion | [/admin](http://127.0.0.1:3010/admin) |
| MCP | `http://127.0.0.1:3010/mcp` |

Beim ersten Besuch unter `/admin` ein Konto anlegen. Dieses Konto wird Administrator. Veröffentlichte Inhalte sind öffentlich lesbar; mehrere Systeme bilden keine getrennten privaten Mandanten.

Die shadcn-Beispiele können ohne separate Beispiel-Container direkt vom Arve-Container ausgeliefert werden. Anleitung: [Statische Beispiel-Artefakte](contracts/static-example-artifacts.md).

[Docker-Deployment, externe Datenbank und Updates](deployment/docker.md)

[Eigene Seiten beim ersten Deployment aus JSON importieren](deployment/initial-content-import.md)

## Mit einem Agenten ausprobieren

Ein MCP-fähiges Werkzeug über **Streamable HTTP** mit `http://127.0.0.1:3010/mcp` verbinden. Diese Aufgabe eignet sich als erster Test.

> Finde im shadcn-Handbuch passende Regeln für ein Formular mit einer Zusammenfassung. Unterscheide allgemeine Vorgaben von Beispielentscheidungen und nenne die Quellen.

Portal und MCP lesen denselben veröffentlichten Stand. Umfangreiche Inhalte werden in Abschnitten nachgeladen. Das separate [`arve-mcp`](../packages/arve-mcp/README.md)-Paket kann diesen Endpunkt als stdio-Brücke nutzen oder eine statische Website lesen. [MCP einrichten und gezielt lesen](mcp/progressive-reading.md) · [Die MCP-Bridge nutzen](mcp/bridge.md)

## Ein eigenes Design-System aufbauen

Die shadcn-Referenz zeigt eine mögliche Ausarbeitung. Eine Kopie bekommt eigene Seiten und beginnt als Entwurf. Regeln und Beispiele können anschliessend für das Zielsystem angepasst werden.

- [Referenz kopieren oder als Paket weitergeben](handbook/reference-template.md)
- [Eigenes System als JSON exportieren](deployment/system-export.md)
- [Inhalte, Vorlagen, Rechte und Veröffentlichung](operations.md)

### Autoren-Skills

Die [Autoren-Skills](../.agents/skills/README.md) führen Agenten durch die inhaltliche Arbeit: vorhandene Quellen prüfen, fehlende Entscheidungen erfragen und verständliche Regeln mit Beispielen erarbeiten. Sie sind thematisch gegliedert, etwa nach Farbe, Typografie, Interaktion, Layouts und UX-Patterns.

**Für Agenten im Repository:** Vor Handbucharbeit den passenden [Autoren-Skill](../.agents/skills/README.md) wählen und dessen `SKILL.md` lesen. Die shadcn-Texte sind eine Referenz, keine ungeprüft zu übernehmenden Firmenvorgaben.

## Weitere Betriebsformen und Erweiterungen

| Aufgabe | Anleitung |
| --- | --- |
| Handbuch ohne Anwendungsserver veröffentlichen, etwa auf GitHub Pages | [Statische Website](deployment/github-pages.md) |
| shadcn-Beispiele ohne separate Container ausliefern | [Statische Beispiel-Artefakte](contracts/static-example-artifacts.md) |
| Agenten mit der statischen Veröffentlichung verbinden | [Eigenständiges MCP-Paket](../packages/arve-mcp/README.md) |
| Präzise Komponenten-Contracts, Assets und Bibliotheks-Skills ergänzen | [UI Contracts anbinden](contracts/connector-usage.md) |
| Versionen pflegen und Releases erstellen | [Versionen und Releases](releases.md) |

Eine statische Veröffentlichung benötigt zum Lesen weder Node.js noch eine Datenbank. Für die Redaktion bleibt die CMS-Anwendung zuständig; das separate MCP-Paket läuft beim Agenten.

## Lokal entwickeln

Arve verwendet **Next.js und React**, **Payload CMS** und **PostgreSQL**. Für die Entwicklung braucht ihr Node.js 22 ab 22.23.4 oder ab 24.22.1 und Docker.

```sh
cp .env.example .env
printf '\nPAYLOAD_SECRET=%s\n' "$(openssl rand -hex 32)" >> .env
npm ci
docker compose up -d --wait
npm run dev
```

Prüfe anschliessend die Installation.

```sh
npm run typecheck
npm run check:reference
npm run check:mcp:unit
```

[Entwicklung und Betrieb](operations.md) · [Dokumentierte Agentenprobe](handbook/independent-trial/README.md)

Die Planung für Mitwirkende steht unter [Plugins, Inhaltsblöcke und Modulsystem (OpenSpec-Entwurf)](../openspec/changes/add-design-system-modules/START-HERE.md). Agenten beginnen bei [AGENTS.md](../AGENTS.md).
