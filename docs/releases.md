# Arve veröffentlichen

Arve, das Storybook-Projekt, [`arve-cli`](../packages/arve-cli/README.md) und [`@benjamindamm/arve-mcp`](../packages/arve-mcp/README.md) verwenden dieselbe Version. Die öffentliche [Referenz auf GitHub Pages](deployment/github-pages.md) kann unabhängig davon aktualisiert werden. Die folgenden lokalen Prüfungen führen keinen Upload aus.

## Paket lokal prüfen

Verwende ein sauberes Arbeitsverzeichnis mit Node 24 und npm. Die Paketierung braucht auch die Abhängigkeiten des optionalen Editors. Für Teams, die das fertige Archiv installieren, genügt [die CLI](cli.md).

```sh
npm ci
npm ci --prefix storybook
npm ci --prefix storybook/studio/editor
npm test
npm run stage:cli
npm run test:cli:unit
(cd .runtime/cli-check && sha256sum -c package.sha256)
npm run pack:mcp
cp .runtime/cli-check/arve-cli-[0-9]*.tgz .runtime/
ARVE_TEST_PACKAGES=.runtime node --test scripts/release-artifacts.test.mjs
```

`stage:cli` benötigt einen neuen Ausgabeordner. Mit `npm run stage:cli -- /pfad/zum/prueflauf` kannst du einen weiteren Lauf getrennt ablegen. Eine einzelne Archivprobe mit `npm run pack:cli` legt nur das geprüfte CLI-Archiv unter `.runtime/` ab.

- `inventory.json` hält Basiscommit, Änderungen am Arbeitsstand, Node- und npm-Version, Paketnamen, Dateiliste, Darstellung und SHA-256 des Archivs fest. Ein lokaler Lauf mit `modified: true` dient der Entwicklung. Der CI-Lauf setzt einen unveränderten Checkout voraus.
- `package.sha256` bindet die Paketdatei, das Inventar und `checks.tar.gz`. Das Prüfarchiv enthält synthetische Workspaces und Tests. Es gehört weder ins CLI-Paket noch ins Release.
- Der [CLI-Workflow](../.github/workflows/cli.yml) erzeugt einmal das Paket. Die anschliessenden Jobs installieren genau diese Datei ohne Arve-Checkout. Sie prüfen den Assistenten und Studio unter Node 22.18.0 und 24. Native Builds, Browserwechsel und der öffentliche Export laufen unter Node 24. Die [Abnahmefälle](../openspec/changes/package-arve-cli/acceptance.md) erläutern die Kombinationen.
- Die lokale Versandprobe prüft beide Archive mit simulierten Registry-Antworten sowie einem Offline-Probelauf von npm. Vertauschte Namen, eine geänderte Prüfsumme oder eine fehlende Zustimmung brechen den jeweiligen Schritt ab.

## Version vorbereiten

1. Änderungen in [CHANGELOG.md](../CHANGELOG.md) unter `Unreleased` sammeln. Prüfe die [MIT-Lizenz](../LICENSE) für eigenen Code, Handbuch und Anleitungen sowie die Fremdhinweise der gebündelten Ressourcen. Prüfe geänderte Skills fachlich vor einer Aktualisierung ihrer [Prüfsummen](../packages/arve-cli/skills.json).
2. Nach Freigabe der Versionsnummer im Projektstamm `npm run release:prepare -- X.Y.Z` ausführen. Der Befehl aktualisiert Changelog, Manifeste, die beiden Versionsstände in den Lockfiles sowie die CLI-Installationsbeispiele. `node scripts/release.mjs check --version X.Y.Z` prüft sie gemeinsam.
3. Erneut das Paket prüfen. Zusätzlich `npm run check:archive` und im Ordner `storybook/` die [Dokumentationsprüfungen](../storybook/README.md#tests) und [Studiotests](../storybook/studio/README.md#den-piloten-prüfen) ausführen. Für die vollständige Website braucht der Checkout den [öffentlichen Archivcommit](deployment/github-pages.md#die-öffentliche-ausgabe-nachvollziehen).
4. Änderungen auf fremde Inhalte, private Dateien und Zugangsdaten prüfen. Nach entsprechender Freigabe auf `main` übernehmen.

Bei reinen Versionswechseln muss der Darstellungsstand in `dist/resources.json` des CLI-Pakets gleich bleiben. Der [Studio-Build](../storybook/studio/renderer-version.mjs) verwendet für die beiden eigenen Versionsfelder des Storybook-Lockfiles die Schreibweise des ersten öffentlichen Pakets. Abhängigkeiten, Integritätswerte und Vorschauquellen fliessen weiterhin in die Prüfung ein. Für den Export ist nach einem CLI-Update ein [neuer Nachweis](cli.md#version-wechseln-und-arve-entfernen) erforderlich.

## Ziele für den Versand

Der manuelle Workflow [Release Arve](../.github/workflows/release.yml) akzeptiert `main` und eine vorbereitete Version. Wähle die drei Schalter bewusst. Für einen reinen Prüflauf schalte alle drei aus.

| Schalter | Vorgabe | Wirkung |
| --- | --- | --- |
| `create_release` | an | Erstellt den Tag `arve-vX.Y.Z` und das GitHub-Release. |
| `publish_cli` | aus | Sendet ausschliesslich `arve-cli` an `https://registry.npmjs.org/` mit öffentlichem Lesezugriff. |
| `publish_package` | aus | Sendet ausschliesslich `@benjamindamm/arve-mcp` an `https://npm.pkg.github.com/`. |

### Öffentliche CLI

Das Paket [`arve-cli`](https://www.npmjs.com/package/arve-cli) stellt den lokalen Befehl `arve` bereit.

#### Nur die CLI über GitHub Actions veröffentlichen

Ein Push auf `main` startet normalerweise die [Website](../.github/workflows/pages.yml). Für einen reinen npm-Versionscommit ohne Website-Deployment kannst du den automatischen Push-Lauf mit [`[skip ci]`](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs) in der Commit-Nachricht auslassen. Das betrifft alle Workflows auf `push` und `pull_request`. Der manuelle Release-Lauf führt die vollständigen Prüfungen einschliesslich des Website-Builds aus.

1. Öffne [Release Arve](https://github.com/benjamindamm/arve/actions/workflows/release.yml) auf `main` und gib die vorbereitete Version ein. Aktiviere ausschliesslich `publish_cli`. Schalte dabei auch das vorausgewählte `create_release` aus.
2. Warte auf die erfolgreichen Prüfungen. Lade im selben Lauf das Artefakt `arve-release` herunter. Vergleiche `COMMIT` mit dem freigegebenen Commit und prüfe im entpackten Ordner `sha256sum --check SHA256SUMS`. Die CLI-Prüfsumme muss mit `package.sha256` aus `arve-cli-checked` übereinstimmen.
3. Wähle im Lauf **Review deployments**, die Umgebung **npm** und **Approve and deploy**. Der Job veröffentlicht das geprüfte Archiv über Trusted Publishing. GitHub-Release, Tag und MCP-Paket bleiben bei dieser Auswahl unverändert.

Alternativ kannst du Schritt 1 aus dem Arve-Checkout mit der GitHub CLI starten. Prüfe vorher die aus `package.json` gelesene Version und den Stand von `main`.

```sh
version=$(node -p "require('./package.json').version")
gh workflow run release.yml --repo benjamindamm/arve --ref main \
  -f version="$version" -f create_release=false -f publish_package=false -f publish_cli=true
```

Prüfe nach dem Versand die Version hinter `latest` und den Herkunftsnachweis auf der [npm-Paketseite](https://www.npmjs.com/package/arve-cli). Vergleiche das öffentliche Archiv in einem frischen Verzeichnis mit dem geprüften Archiv. Setze `version` auf die gerade veröffentlichte Nummer.

```sh
npm view arve-cli@latest version
npm view "arve-cli@$version" dist.attestations.url
npm pack "arve-cli@$version" --ignore-scripts
sha256sum "arve-cli-$version.tgz"
```

Teste anschliessend die [Ersteinrichtung und den Versionswechsel](cli.md) in getrennten Projekten.

#### Erste Veröffentlichung und Einrichtung

Für die erste Veröffentlichung brauchst du ein npm-Konto mit Zwei-Faktor-Authentifizierung und npm ab 11.15.0.

1. Starte [Release Arve](../.github/workflows/release.yml) auf `main`. **Deaktiviere alle drei Schalter**, auch `create_release`.
2. Lade nach erfolgreichem Lauf das Artefakt `arve-release` herunter. Vergleiche `COMMIT` mit dem freigegebenen Commit und prüfe `sha256sum --check SHA256SUMS` im entpackten Ordner.
3. Prüfe mit `npm whoami` das angemeldete Konto und prüfe den Paketnamen in der öffentlichen Registry. Prüfe bei einem Fehler auch `npm stage list arve-cli`. Eine leere Suche garantiert keine Freigabe des Namens. npm kann ihn wegen Ähnlichkeit zu bestehenden Paketen ablehnen.
4. Reiche nach Freigabe für den Upload das geprüfte CLI-Archiv mit `npm stage publish ./arve-cli-X.Y.Z.tgz --access public --ignore-scripts --registry=https://registry.npmjs.org/` ein. Ersetze `X.Y.Z` durch die geprüfte Version. [npm Staging](https://docs.npmjs.com/staged-publishing/) veröffentlicht bei einem neuen Namen sofort den Platzhalter `0.0.0-stage`.
5. Lade die eingereichte Datei mit `npm stage download <stage-id>` in einen separaten Ordner herunter und vergleiche ihre Prüfsumme mit dem Original. Gib die Version nach dem Vergleich bei npm mit dem zweiten Faktor frei.
6. Prüfe die veröffentlichte Datei mit `npm pack arve-cli@X.Y.Z --ignore-scripts` in einem neuen Ordner. Vergleiche die Prüfsumme mit dem Original und teste `npx arve-cli init` in einem frischen Projekt.

#### Trusted Publishing einmalig einrichten

Für `arve-cli` ist GitHub Actions bereits als [vertrauenswürdiger Herausgeber bei npm](https://docs.npmjs.com/trusted-publishers/) eingetragen. Nur bei einer Neueinrichtung benötigt die verantwortliche Person nach der ersten Veröffentlichung diesen [npm-Befehl](https://docs.npmjs.com/cli/v12/commands/npm-trust/).

```sh
npm trust github arve-cli --repo benjamindamm/arve --file release.yml --env npm --allow-publish
```

Bestätige die Einrichtung im Browser mit dem berechtigten npm-Konto. Falls eine eingebettete Ansicht den einmaligen Link vorzeitig öffnet, kopiere den nächsten Link direkt in den Browser, in dem du angemeldet bist.

**Innerhalb von zwei Tagen** muss die erste Veröffentlichung über diese Zuordnung gelingen. Wähle dafür eine neue Version. Ein reiner Prüflauf reicht nicht aus. npm bindet die Zuordnung damit an die unveränderliche Repository-ID. Eine [abgelaufene Zuordnung](https://docs.npmjs.com/trusted-publishers/#trusted-publisher-configuration-expiry) muss neu eingerichtet werden.

Schütze das GitHub-Environment `npm` mit den vorgesehenen Prüfpersonen und beschränke es auf `main`. Der Job nutzt einen von GitHub betriebenen Runner, Node 24, npm ab 11.5.1 und `id-token: write`. Er prüft die Zuordnung der Artefakte, verlangt OIDC, veröffentlicht mit Herkunftsnachweis und lehnt statische npm-Token ab. Das GitHub-Paket hat einen eigenen Job mit `packages: write` und eigenem Zugang. Eine lokale Probe kann die Kontoinhaberschaft oder die echte OIDC-Freigabe nicht bestätigen.

### Unveränderte Archive und Wiederanlauf

Der Workflow verknüpft das von der Matrix geprüfte CLI-Archiv, das MCP-Paket, die Website, den Commit und die Versionshinweise. Vor jedem Versand werden Zuordnung, Dateiliste und Prüfsummen erneut geprüft. Der jeweilige Job fragt die Zielregistry nach der Version. Eine vorhandene Version stoppt den Versand. Ein Fehler bei der Abfrage oder eine unerwartete Antwort stoppt ihn ebenfalls.

Bei einem Teilerfolg prüfe zuerst die bereits ausgelieferten Fassungen und deren Prüfsummen. Wiederhole möglichst den noch fehlenden Job desselben Laufs. Bei einem neuen Lauf deaktiviere die bereits erledigten Schritte und vergleiche die Archive. Bei abweichendem Inhalt ist eine neue Version erforderlich. Belegte Tags oder Releases werden nicht überschrieben.

Zum Prüfen des Downloads lege `arve-cli-X.Y.Z.tgz`, `benjamindamm-arve-mcp-X.Y.Z.tgz`, `arve-pages.tar.gz`, `arve-release-notes.md`, `COMMIT` und `SHA256SUMS` in ein Verzeichnis. Führe dort `sha256sum --check SHA256SUMS` aus und vergleiche `COMMIT` mit dem freigegebenen Commit. Die Website ist für `/arve/` gebaut. Die darin enthaltene Studio-Übung läuft ohne privaten Dienst.

## Rückkehr zu einer früheren Version

Vor dem Wechsel Studio anhalten, [Sicherung und Prüfsumme](../storybook/studio/betrieb.md) getrennt aufbewahren und Git-Referenzen sichern. Den früheren Softwarestand mit einer passenden Sicherung isoliert erproben. Die [Schritte für Kundenprojekte](cli.md#version-wechseln-und-arve-entfernen) erhalten eigene Inhalte. Ältere Versionen mit Datenbank haben einen eigenen [Archivweg](payload-einstieg.md).
