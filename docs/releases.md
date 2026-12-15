# Arve veröffentlichen

Das Produkt, das Storybook-Projekt und das [MCP-Paket](../packages/arve-mcp/README.md) verwenden eine gemeinsame Version. Die öffentliche Referenz kann unabhängig von einem Software-Release über [GitHub Pages](deployment/github-pages.md) aktualisiert werden.

## Version vorbereiten

1. Änderungen in [CHANGELOG.md](../CHANGELOG.md) unter `Unreleased` sammeln.
2. Im Projektstamm `npm ci`, `npm test` und `npm run check:archive` ausführen. Für die vollständige Website braucht der Checkout auch den [öffentlichen Archivcommit](deployment/github-pages.md#die-öffentliche-ausgabe-nachvollziehen).
3. Im Ordner `storybook/` die [Prüfungen für Dokumentation](../storybook/README.md#tests) und [Redaktion](../storybook/studio/README.md#den-piloten-prüfen) ausführen.
4. Nach Freigabe der Versionsnummer im Projektstamm `npm run release:prepare -- X.Y.Z` ausführen. Der Befehl verschiebt die Einträge, aktualisiert die Manifeste und beide Lockfiles. `node scripts/release.mjs check --version X.Y.Z` muss den vorbereiteten Stand bestätigen.
5. Änderungen einschliesslich Changelog und Lockfiles prüfen und nach Freigabe auf `main` übernehmen.

## Release erstellen

[Release Arve](../.github/workflows/release.yml) wird manuell für `main` mit der vorbereiteten Version gestartet. Der Workflow prüft den ausgewählten Commit, Studio, Storybook, die öffentliche Website und den installierten MCP-Client. Er verweigert eine abweichende Version, ausstehende Änderungen im Changelog und bereits belegte Tags oder Releases.

Der Tag lautet `arve-vX.Y.Z`. Neben dem Quellcode stehen die geprüfte öffentliche Website als `arve-pages.tar.gz`, das MCP-Paket als `.tgz`, der Commit und `SHA256SUMS` zur Verfügung. Zum Prüfen alle vier Dateien in dasselbe Verzeichnis laden und `sha256sum --check SHA256SUMS` ausführen. Die Website ist für den Projektpfad `/arve/` gebaut. Studio wird aus den Quellen [separat eingerichtet](../storybook/studio/README.md).

Die Veröffentlichung des npm-Pakets auf GitHub Packages ist optional und standardmässig aus. [Check Arve MCP package](../.github/workflows/mcp-package.yml) erzeugt unabhängig davon ein Prüfpaket ohne Veröffentlichung.

## Rückkehr zu einer früheren Version

Vor dem Wechsel Studio anhalten, [Sicherung und Prüfsumme](../storybook/studio/betrieb.md) getrennt aufbewahren und Git-Referenzen sichern. Den früheren Softwarestand zunächst mit einer passenden Sicherung isoliert erproben. Erst nach Prüfung die redaktionelle und öffentliche Ausgabe wechseln. Ältere Versionen mit Datenbank haben einen eigenen [Archivweg](payload-einstieg.md).
