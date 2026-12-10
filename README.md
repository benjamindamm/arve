<p><img src="public/arve-mark.svg" alt="Arve-Logo" width="64" height="64"></p>

# Arve

**UX für Teams und Agenten.**

Arve ist ein gemeinsames UX-Handbuch für Design und Entwicklung. Teams dokumentieren Gestaltung und Bedienregeln im Browser. KI-Agenten finden dieselben veröffentlichten Vorgaben über MCP und können sie bei ihrer Arbeit verwenden.

Eine Instanz verwaltet mehrere Design-Systeme mit eigenen Seitenbäumen, Inhalten und Komponenten. Das vollständige **shadcn-Handbuch mit 69 Komponenten** ist als Referenz enthalten und lässt sich als Ausgangspunkt für ein eigenes System kopieren.

[Live-Referenz](https://benjamindamm.github.io/arve/) · [Arve-Handbuch](https://benjamindamm.github.io/arve/handbuch/) · [Changelog](CHANGELOG.md) · [Releases](https://github.com/benjamindamm/arve/releases)

## Was Arve bietet

- **Ein Handbuch für das Team:** Grundlagen, Layouts, UX-Patterns und Komponenten mit anschaulichen Beispielen.
- **Zuschaltbare Module pro Design-System:** Farb-, Typografie-, Abstands-, Layout- und Komponentenproben sowie optionale UI Contracts; freigegeben wird die Auswahl pro System.
- **Strukturprofile für neue Systeme:** versionierte Kapitel, Seitentypen und Autorenfragen; bestätigte Anwendung erzeugt nur fehlende Entwürfe, ohne Inhalte zu überschreiben.
- **Eine gemeinsame Quelle für Agenten:** Suche und gezielter Abruf veröffentlichter Regeln über MCP.
- **Redaktion mit Verantwortung:** Entwürfe, Seitenhistorie und Rechte pro Design-System; Autoren bearbeiten, Herausgeber veröffentlichen.

## Die Vision

> Arve bietet Designern, UXlern, Business Analysten die Möglichkeit mal in fremden Teichen zu fischen. Es geht nicht darum einen Fachbereich zu automatisieren, sondern viel mehr darum die Wissens- und Bediengrenzen von Werkzeugen zwischen Team-Mitgliedern abzubauen.
> - Ein Designer soll eine Implementierung selbst probieren können, ohne Code schreiben zu müssen.
> - Ein Entwickler soll viel Klicks ein gestalterisches Werkzeug bedienen können, um seine Vorschläge sichtbar zu machen.
> - Ein Business-Analyst testet vor Formulierung der finalen Anforderungen seinen gesamten Prozess in einem Prototyp.

Agentisches Arbeiten kann uns Zeit sparen, die wir nutzbringend für ***Kommunikation, Abstimmung und Brainstorming*** nutzen können.

## Der Aufbau

Die Inhalte selbst werden in einem CMS (Payload CMS) gepflegt. 
**[UI Contracts](https://github.com/benjamindamm/ui-contracts) sind eine optionale Erweiterung**, um präzise Komponentenbeschreibungen zu verknüpfen. 
Arve funktioniert auch ohne eigene Contracts.

## Mit Docker starten

Arve wird aus den Quellen gebaut. Voraussetzung sind Docker mit Compose und ein Checkout des Repositorys; Node.js auf dem Host ist nicht nötig. Der erste Build lädt die Abhängigkeiten und erstellt die produktive Anwendung. Nach jedem Release stehen zusätzlich geprüfte Images auf GHCR und Docker Hub bereit.

```sh
mkdir -p bootstrap
cp .env.docker.example .env.docker
printf '\nPAYLOAD_SECRET=%s\nPOSTGRES_PASSWORD=%s\n' "$(openssl rand -hex 32)" "$(openssl rand -hex 24)" >> .env.docker
docker compose --env-file .env.docker -f compose.production.yaml up -d --build --wait
```

Mit `ARVE_REFERENCE_SYSTEMS` lässt sich beim ersten Start wählen, ob keine, shadcn, Bootstrap oder beide Referenzsysteme angelegt werden. Datenbankname, Benutzer, Passwort, Host und Port lassen sich in `.env.docker` einstellen. Für eine bestehende Datenbank ist alternativ `DATABASE_URI` möglich. Beim ersten Start richtet Arve die gewählten Referenzsysteme in der neuen Datenbank ein. Ein bereits vorhandenes System wird erhalten. Datenbank und hochgeladene Dateien liegen in dauerhaften Volumes.

| Einstieg | Adresse |
| --- | --- |
| Portal | [localhost:3010](http://127.0.0.1:3010/) |
| shadcn-Referenz | [/systems/shadcn](http://127.0.0.1:3010/systems/shadcn) |
| Redaktion | [/admin](http://127.0.0.1:3010/admin) |
| MCP | `http://127.0.0.1:3010/mcp` |

Beim ersten Besuch unter `/admin` ein Konto anlegen. Dieses Konto wird Administrator. Veröffentlichte Inhalte sind öffentlich lesbar; mehrere Systeme bilden keine getrennten privaten Mandanten.

Die shadcn- und Bootstrap-Beispiele können ohne separate Beispiel-Container direkt vom Arve-Container ausgeliefert werden. Anleitung: [Statische Beispiel-Artefakte](docs/contracts/static-example-artifacts.md).

[Docker-Deployment, externe Datenbank und Updates](docs/deployment/docker.md)

[Eigene Seiten beim ersten Deployment aus JSON importieren](docs/deployment/initial-content-import.md)

## Mit einem Agenten ausprobieren

Ein MCP-fähiges Werkzeug über **Streamable HTTP** mit `http://127.0.0.1:3010/mcp` verbinden. Dann beispielsweise:

> Finde im shadcn-Handbuch passende Regeln für ein Formular mit einer Zusammenfassung. Unterscheide allgemeine Vorgaben von Beispielentscheidungen und nenne die Quellen.

Portal und MCP lesen denselben veröffentlichten Stand. Umfangreiche Inhalte werden in Abschnitten nachgeladen. Das separate [`arve-mcp`](packages/arve-mcp/README.md)-Paket kann diesen Endpunkt als stdio-Brücke nutzen oder eine statische Website lesen. [MCP einrichten und gezielt lesen](docs/mcp/progressive-reading.md) · [Die MCP-Bridge nutzen](docs/mcp/bridge.md)

## Ein eigenes Design-System aufbauen

Die shadcn-Referenz zeigt eine mögliche Ausarbeitung. Eine Kopie bekommt eigene Seiten und beginnt als Entwurf. Regeln und Beispiele können anschliessend für das Zielsystem angepasst werden.

- [Referenz kopieren oder als Paket weitergeben](docs/handbook/reference-template.md)
- [Eigenes System als JSON exportieren](docs/deployment/system-export.md)
- [Inhalte, Vorlagen, Rechte und Veröffentlichung](docs/operations.md)

### Autoren-Skills

Die [Autoren-Skills](.agents/skills/README.md) führen Agenten durch die inhaltliche Arbeit: vorhandene Quellen prüfen, fehlende Entscheidungen erfragen und verständliche Regeln mit Beispielen erarbeiten. Sie sind thematisch gegliedert, etwa nach Farbe, Typografie, Interaktion, Layouts und UX-Patterns.

**Für Agenten im Repository:** Vor Handbucharbeit den passenden [Autoren-Skill](.agents/skills/README.md) wählen und dessen `SKILL.md` lesen. Die shadcn-Texte sind eine Referenz, keine ungeprüft zu übernehmenden Firmenvorgaben.

## Weitere Betriebsformen und Erweiterungen

| Aufgabe | Anleitung |
| --- | --- |
| Handbuch ohne Anwendungsserver veröffentlichen, etwa auf GitHub Pages | [Statische Website](docs/deployment/github-pages.md) |
| shadcn-/Bootstrap-Beispiele ohne separate Container ausliefern | [Statische Beispiel-Artefakte](docs/contracts/static-example-artifacts.md) |
| Agenten mit der statischen Veröffentlichung verbinden | [Eigenständiges MCP-Paket](packages/arve-mcp/README.md) |
| Präzise Komponenten-Contracts, Assets und Bibliotheks-Skills ergänzen | [UI Contracts anbinden](docs/contracts/connector-usage.md) |
| Versionen pflegen und Releases erstellen | [Versionen und Releases](docs/releases.md) |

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

Wichtige Prüfungen:

```sh
npm run typecheck
npm run check:reference
npm run check:mcp:unit
```

[Entwicklung und Betrieb](docs/operations.md) · [Dokumentierte Agentenprobe](docs/handbook/independent-trial/README.md)

Planung für Mitwirkende: [Plugins, Inhaltsblöcke und Modulsystem (OpenSpec-Entwurf)](openspec/changes/add-design-system-modules/START-HERE.md). Agenten beginnen bei [AGENTS.md](AGENTS.md).
