<p><img src="public/arve-mark.svg" alt="Arve-Logo" width="64" height="64"></p>

# Arve

**Das Design-System-Handbuch auf Basis von Storybook.**

Arve verbindet die Regeln eines Design-Systems mit den Komponenten, die dein Team tatsächlich verwendet. Du findest eine Gestaltungsfrage im Handbuch, probierst die passende Story aus und prüfst Änderungen in Arve Studio. Texte liegen als Markdown im Projekt. Das Team und seine KI-Agenten arbeiten an denselben Dateien.

[Live-Demo](https://benjamindamm.github.io/arve/) · [Arve-Handbuch](https://benjamindamm.github.io/arve/?path=/handbuch) · [Studio ausprobieren](https://benjamindamm.github.io/arve/studio-demo/) · [Im eigenen Projekt installieren](docs/cli.md) · [Changelog](CHANGELOG.md) · [Releases](https://github.com/benjamindamm/arve/releases)

[![Das shadcn-Handbuch mit drei Aufgaben, fünf Kapiteln und den Linkgruppen für Gestaltung und Zusammenarbeit.](docs/screenshots/arve-portal.png)](https://benjamindamm.github.io/arve/?path=/docs/shadcn_handbuch-start--handbuch)

## Was Arve zu Storybook beiträgt

[Storybook](storybook/README.md) liefert Docs, interaktive Stories und Werkzeuge wie Controls und Actions. Über **Composition** lassen sich mehrere eigenständige Storybooks in einem Portal dokumentieren. Öffne das Menü mit den drei Punkten und wähle **In Storybook öffnen**, um die aktuelle Seite mit der nativen Navigation zu sehen. Jedes System lässt sich auch ohne das Arve-Portal betreiben.

Das [Arve-Portal](docs/arve-storybook-portal.md) ordnet die Seiten nach Aufgaben und durchsucht auch einzelne Abschnitte. Öffne auf der [Startseite](https://benjamindamm.github.io/arve/) die Lupe und gib „Wie bestätige ich das Löschen?“ ein. Der erste Treffer führt direkt zum passenden Beispiel im Alert Dialog.

![Die Suche findet den Abschnitt „Ein ganzes Projekt löschen“ und zeigt weitere Treffer mit Textauszügen.](docs/screenshots/arve-suche.png)

Über **shadcn öffnen** kommst du zur [Referenz](https://benjamindamm.github.io/arve/?path=/docs/shadcn_handbuch-start--handbuch) mit fünf Kapiteln, 126 Dokumentationsseiten und 144 Stories. Wähle eine Seitenaufgabe, vergleiche Anordnungen oder suche im [Komponentenkatalog](https://benjamindamm.github.io/arve/?path=/docs/shadcn_komponenten-%C3%BCbersicht--handbuch) nach „Schaltfläche“. Bei mehreren Systemen führt die Startseite zum [Verzeichnis](https://benjamindamm.github.io/arve/#systeme).

Für ein [eigenes System](docs/arve-handbuch/einstieg.md) gibt es sechs feste [Übersichtsvorlagen](docs/contracts/overview-templates.md). In Studio kannst du mit leeren Kapiteln oder mit einem durchgehenden Beispiel beginnen. Aufgaben, Ziele und Kategorien liegen in Markdown und YAML.

Die fünf Kapitel im [Arve-Handbuch](docs/arve-handbuch/index.md) zeigen den Weg von der Bestandsaufnahme bis zur Freigabe. Mit dem [Discovery-Skill](.agents/skills/arve-design-system-discovery/SKILL.md) vergleichst du Entwürfe, Beschlüsse und Code. Der [Builder](.agents/skills/arve-design-system-builder/SKILL.md) erstellt daraus einen Seitenplan und wählt passende [Autoren-Skills](.agents/skills/README.md) für die Entwürfe.

## Was Arve Studio leistet

[Arve Studio](docs/arve-handbuch/freigabe.md) ist die Redaktion im Browser. Ein Entwurf kann aus einem externen Editor oder von einem Agenten kommen. Vergleiche ihn mit dem Original, übernimm einzelne Änderungen und prüfe das Ergebnis am Beispiel. Wenn zwei Personen dieselbe Stelle ändern, zeigt Studio den gemeinsamen Ausgangspunkt. Rückfragen, Status und Freigaben gehören zur jeweiligen Seite.

[![Arve Studio vergleicht die Button-Regel im Original und im Entwurf. Die Auswahl steht direkt über der jeweiligen Vorschau.](docs/screenshots/arve-studio.png)](https://benjamindamm.github.io/arve/studio-demo/)

Der optionale Editor ermöglicht Textkorrekturen und das Hinzufügen von Bildern. Studio arbeitet direkt mit Dateien oder über einen Git-Adapter. Die Redaktion kann im Browser entscheiden, welche Änderungen zusammengehören. Git-Befehle führt der Dienst im Hintergrund aus.

Die [öffentliche Website](https://benjamindamm.github.io/arve/) ist eine **Leseansicht** mit interaktiven Beispielen. Probiere in der [Button-Story](https://benjamindamm.github.io/arve/?path=/story/shadcn_komponenten-button--aufgabe) **PDF vorbereiten** aus. Die Vorschau zeigt dir, wie sich die Aktion während des Wartens verhält. Es wird keine Datei verschickt. Entwürfe bearbeitest du in einer eigenen Studio-Installation. [Statische Ausgabe bauen und prüfen](docs/deployment/github-pages.md)

## Studio ausprobieren

In der [Studio-Demo](https://benjamindamm.github.io/arve/studio-demo/) entscheidest du über zwei Änderungen an einem Löschdialog. Wähle die Fassung direkt über der Vorschau. Mit den Pfeilen unten wechselst du zwischen der Regel und dem Beispiel. Probiere den Button aus und gib das Ergebnis zur Probe frei. Der [statische Build](docs/deployment/github-pages.md) behält die Auswahl nur im geöffneten Tab.

Für die lokale Demo brauchst du Linux, Node.js ab 22.18 und npm. Alle folgenden Befehle laufen ab dem Projektstamm. Die Installation im Unterordner genügt. Der erste Start baut die Beispielbibliothek.

```sh
cd storybook
npm ci
npm ci --prefix studio/editor
npm run studio
```

Öffne [Arve Studio](http://127.0.0.1:6406/). Im Entwurf **Button und Touch-Bedienung** kannst du den Touch-Hinweis übernehmen, das ursprüngliche Bild behalten und beide betroffenen Seiten einzeln freigeben. [Schritt für Schritt zur ersten Prüfung](docs/arve-handbuch/freigabe.md)

Die Demo meldet ein lokales Testkonto an. Sie arbeitet in einer eigenen Kopie unter `~/.local/share/arve-studio/demo`. Verwende dafür nur Beispieldaten. Für den Vergleich ohne Editor genügen `npm ci` und `npm run studio:core` im Ordner `storybook/`. Beide Varianten verwenden dieselben Demo-Daten und Ports.

## Vom Handbuch in die Redaktion

Starte zusätzlich in einem zweiten Terminal das Portal mit der Adresse von Studio.

```sh
cd storybook
ARVE_STUDIO_ORIGIN=http://127.0.0.1:6406 npm run preview:arve
```

Öffne [Button im Portal](http://127.0.0.1:6206/handbuch/arve/?path=/docs/shadcn_komponenten-button--handbuch). Wähle oben rechts **⋯ → Änderungen prüfen** für die passende Seite in Studio. **Zum Handbuch** bringt dich zur Leseansicht zurück. [Das Produkthandbuch](http://127.0.0.1:6206/handbuch/arve/?path=/handbuch) erklärt die Bedienung.

Für das Portal allein genügt `npm run preview:arve` ohne Studio-Adresse. Für [Storybook ohne Arve-Oberfläche](http://127.0.0.1:6006/) starte `npm run dev` unter `storybook/`. Die [Übersicht der Betriebsarten](storybook/README.md) beschreibt Entwicklung, statische Builds und Composition.

Bei den shadcn-Komponenten zeigt **Code anzeigen** die React-Datei der jeweiligen Vorschau. Du kannst sie kopieren oder über **Projekt (ZIP)** mit den passenden Komponenten und Stilen herunterladen. [So verwendest du ein Beispiel im eigenen Projekt.](storybook/README.md#beispielcode-übernehmen)

## Im eigenen Projekt arbeiten

Du brauchst Node.js ab 22.18.0 und eine `package.json`. Starte im Projektordner den Assistenten aus [`arve-cli`](https://www.npmjs.com/package/arve-cli). Bestätige den Installationsplan und öffne anschliessend die Vorschau mit dem lokalen Befehl `arve`.

```sh
npx arve-cli init
npx arve dev
```

Wähle im Assistenten das Handbuch, ein laufendes oder gebautes Storybook oder beides. Bei Nx bleiben die vorhandenen Targets für App und Storybook zuständig. [Beispiele für Nx mit Angular, weitere Systeme und die Freigabe einer Website](docs/cli.md).

Für eine feste Startversion verwende `npx arve-cli@0.10.0 init`. Heisst das Projekt selbst `arve-cli`, verwende `npx arve-cli@latest init`. Die [Teaminstallation](docs/cli.md#paketarchiv) beschreibt auch den Weg über das Paketarchiv.

**Arve ist bereits eingerichtet?** [Aktualisiere die lokale CLI](docs/cli.md#version-wechseln-und-arve-entfernen) mit `npm install --save-dev --save-exact arve-cli@0.10.0`. Ein erneutes `init` entfällt.

Mit einer [gemeinsamen Konfigurationsdatei](storybook/README.md#firmenlogo-und-schriftzug-ersetzen) kannst du in Portal und Studio das Firmenlogo, den Schriftzug, die mobile Kurzform und das Browser-Icon ersetzen. Bei einer fertigen Wortbildmarke kannst du den zusätzlichen Text ausblenden.

- **Dateien** ermöglichen den Einstieg ohne Git, Datenbank oder MCP. Studio hält Ausgangsstand, externe Arbeitskopie und Prüfergebnis getrennt. Ein verwaltetes Ziel kann zusammengehörige Dateien gemeinsam übernehmen.
- **Git** ergänzt die gemeinsame Arbeit auf einem Branch, Verlauf und selektive Wiederherstellung. Studio bedient Git serverseitig. Bei konkurrierenden Änderungen entscheidet die Redaktion im Vergleich. Anbieterprüfung und Auslieferung sind getrennt konfigurierbar.
- **Freigaben** beziehen sich auf die konkrete Seite und ihre Darstellung. Der YAML-Kopf verweist auf einen geschützten Nachweis. **Nur freigeben** sichert die Entscheidung. **Übernehmen** überträgt das geprüfte Ergebnis oder reicht es zur Integration ein. **Veröffentlicht** setzt eine bestätigte Auslieferung voraus.
- **Agenten** lesen die [Formatregeln](storybook/studio/format.md), verwenden den passenden [Autoren-Skill](.agents/skills/README.md) und arbeiten in einer zugewiesenen Kopie oder einem Entwurfsbranch. Fachliche Freigaben liegen bei Menschen.

Für ein Team braucht Studio persönliche Konten, eine private Ablage, Sicherungen und einen eigenen Weg zur Veröffentlichung. Die [Einrichtung mit der CLI](docs/cli.md#studio-einrichten), die [Betriebsanleitung](storybook/studio/betrieb.md) und der [Prüfbericht](openspec/changes/add-arve-studio/verification.md) beschreiben die Voraussetzungen und offenen Praxistests.

## Installation und Betrieb

Für die Entwicklung der Arve-Referenz genügt die Installation unter `storybook/`. Du brauchst weder Docker noch eine Datenbank. Die zusätzlichen Werkzeuge im Projektstamm bauen das CLI-Paket und prüfen gemeinsame Komponenten, Contract-Importe, Versionen und die Kompatibilität der öffentlichen Website.

Die frühere Installation mit Payload, PostgreSQL und Docker liegt im [Git-Archiv](docs/payload-einstieg.md). Die [öffentliche Website](docs/deployment/github-pages.md) erhält die bisherigen Links und Downloads. Das [optionale MCP-Paket](packages/arve-mcp/README.md) liest den eingefrorenen öffentlichen Bestand. Neue Markdown-Änderungen sind im Repository und nach dem Build in Storybook verfügbar.

[Studio betreiben](docs/operations.md) · [Statische Website](docs/deployment/github-pages.md) · [Frühere Installation nachlesen](docs/payload-einstieg.md)

## Mitwirken

Eigener Code, Handbuch und Anleitungen stehen unter der [MIT-Lizenz](LICENSE). Für fremde Bibliotheken, Assets und Schriften gelten deren eigene Lizenztexte. Das CLI-Paket führt sie in `dist/THIRD_PARTY_NOTICES.txt` auf.

[AGENTS.md](AGENTS.md) gibt den Einstieg ins Repository. Für Änderungen an Storybook und Studio gelten die [Storybook-Tests](storybook/README.md#tests) und die [Studio-Prüfungen](storybook/studio/README.md#den-piloten-prüfen). Für Versionswechsel siehe [Releases](docs/releases.md). Architekturentscheidungen und offene Aufgaben stehen in [OpenSpec](openspec/README.md).
