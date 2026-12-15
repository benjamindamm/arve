# Arve veröffentlichen

Seit 0.8.0 enthält das Repository zusätzlich den [Storybook- und Studio-Piloten](../storybook/README.md). Das private Paket unter `storybook/` hat ein separates Lockfile. Die bisherigen Container, die MCP-Veröffentlichung und die über GitHub Pages ausgelieferte Website bauen die bestehende Payload-Anwendung. Studio, private Arbeitskopien und Nachweise werden dort nicht veröffentlicht.

Die Arve-Version steht zentral in `package.json`. `package-lock.json`, Menü und statischer Export verwenden denselben Stand. Der Changelog beschreibt Änderungen für Anwender und Betreiber. Git-Tags und GitHub-Releases halten den zugehörigen Code fest.

GitHub Pages bleibt auf `main`: Es gibt genau eine aktive Website. Ein Release erstellt keine zweite Website und setzt die laufende Website nicht zurück.

## Was eine Version bezeichnet

| Stand | Zuständiger Ort |
| --- | --- |
| Arve-Software | `package.json`, `CHANGELOG.md`, Tags `arve-vX.Y.Z` |
| Container-Image | Versioniertes Multi-Arch-Image in Docker Hub und GHCR; Quellbuild bleibt möglich |
| MCP-Paket | Dieselbe Arve-Version; Paket unter `packages/arve-mcp`, im gemeinsamen GitHub-Release |
| Handbuch und dokumentierte Komponentenreleases | Payload: Design-Systeme → Dokumentierter Komponentenrelease; Zielstand des aktiven Handbuchs |
| Seitenhistorie und Freigaben | Payload-Datenbank |

Die erste gemeinsame Basis ist `0.2.0`. Das historische MCP-Release `mcp-v0.1.0` bleibt erhalten; neue Releases verwenden nur noch `arve-vX.Y.Z`. Ein GitHub-Release entsteht beim Ausführen des Release-Workflows. Veröffentlichte Stände stehen in der GitHub-Release-Liste. Das Versionsfeld allein bedeutet keine Veröffentlichung oder technische Freigabe.

## Änderungen sammeln

Bei Änderungen am Produkt einen kurzen Eintrag unter **Unreleased** in `CHANGELOG.md` ergänzen. Beschreiben, was sich für Anwender oder Betreiber ändert. Geeignete Zwischenüberschriften sind **Hinzugefügt**, **Verbessert**, **Behoben**, **Entfernt**, **Sicherheit** und **Hinweise zum Betrieb**. Leere Kategorien weglassen.

Datenbankänderungen mit dem erforderlichen Upgrade-Befehl beschreiben. Bestehende Release-Einträge nicht nachträglich für neue Änderungen verwenden. Rein interne Änderungen brauchen keinen Anwendertext.

## Nächste Version vorbereiten

```sh
npm run release:prepare -- 0.2.1
npm run check:release
```

Das Skript prüft zuerst alle Eingaben. Es verschiebt die Einträge aus **Unreleased** in einen datierten Release-Abschnitt und aktualisiert Arve, das MCP-Paket sowie das private Storybook-Paket mit beiden Lockfiles gemeinsam. Es erstellt keinen Commit oder Tag und veröffentlicht nichts. Danach die Änderungen prüfen, testen, committen und nach `main` pushen.

Wir beginnen mit stabilen Nummern im Format `X.Y.Z`:

- **Patch:** Korrekturen ohne beabsichtigte inkompatible Änderung.
- **Minor:** Neue Funktionen; vor `1.0.0` auch ausdrücklich dokumentierte inkompatible Änderungen.
- **Major:** Ab `1.0.0` für inkompatible Änderungen an unterstützten Schnittstellen oder Betriebsabläufen.

Eine höhere Nummer bestätigt keinen Prüfstand des Handbuchs oder einer Komponentenbibliothek.

## GitHub-Release erstellen

Unter **Actions → Release Arve → Run workflow** den Branch `main` wählen und die vorbereitete Version eingeben, zum Beispiel `0.2.0` für die erste Basis.

Der Workflow prüft Version, Lockfile und Changelog, führt die Datenbank- und Portalprüfungen aus und baut den statischen Export. Erst danach erstellt er den Tag `arve-vX.Y.Z` am exakt geprüften Commit und einen GitHub-Release mit dem passenden Changelog-Auszug, der geprüften Compose-Datei, dem Umgebungsbeispiel und dem geprüften MCP-Paket samt SHA256-Prüfsumme. Optional veröffentlicht derselbe Workflow das Paket auch in GitHub Packages. Vorhandene Tags und Releases werden nicht überschrieben. Der Release veröffentlicht Arve nicht auf npmjs.com.

Ein fehlgeschlagener Prüflauf erzeugt keinen Release. Fehlschläge im separaten Pages-Workflow bleiben dort sichtbar; dessen Veröffentlichung erfolgt weiterhin bei Push auf `main`, unabhängig vom Release-Workflow.

Für eine Wiederherstellung Code aus dem gewünschten Tag bereitstellen und erforderliche Datenbank-Backups verwenden. Ein Git-Tag enthält keine Datenbankinhalte, und ein älterer Code-Stand nimmt Schemaänderungen nicht automatisch zurück.

## Container

Der Quellen-Release und die Container-Images sind entkoppelt. Nach der Veröffentlichung eines GitHub-Releases startet der Workflow **Publish Arve container** automatisch für Tags `arve-v*`:

- baut AMD64 und ARM64 nativ aus dem Tag,
- prüft Erststart, JSON-Import, MCP und Neustart,
- veröffentlicht geprüfte Multi-Arch-Images unter `ghcr.io/benjamindamm/arve:X.Y.Z` und `docker.io/bndamm/arve:X.Y.Z`, zusätzlich `latest`.
- baut und veröffentlicht die Beispiel-Origins `arve-shadcn-examples` `arve-bootstrap-examples`, `arve-bootstrap-handbook-examples` und `arve-loading-examples` mit derselben Arve-Version.

GHCR nutzt das eingebaute `GITHUB_TOKEN`; Docker Hub benötigt das Repository-Secret `DOCKERHUB_TOKEN` (PAT für `bndamm` mit **Read & Write**). Fehlt das Secret, schlägt nur der Image-Lauf fehl, nicht der Quellen-Release.

Vorhandene Versions-Tags werden in beiden Registries nicht überschrieben. `latest` ist bewusst beweglich. Ein fehlgeschlagener Image-Lauf lässt sich über **Actions → Publish Arve container → Run workflow** mit der Version erneut starten. Bereits gepushte Architektur-Kandidaten tragen Commit, Laufnummer und Architektur und sind keine Versions-Tags.

Der Quellen-Release bleibt der verbindliche Stand; die Images sind eine zusätzliche Bezugsform. Betreiber können weiterhin aus dem Tag bauen:

```sh
git checkout arve-vX.Y.Z
docker compose --env-file .env.docker -f compose.production.yaml up -d --build --wait
```
