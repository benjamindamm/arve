# Öffentliches Handbuch über MCP

Das [MCP-Paket](../../packages/arve-mcp/README.md) liest einen vorhandenen statischen Export. Die Referenz unter [GitHub Pages](https://benjamindamm.github.io/arve/) enthält die zuletzt veröffentlichten Daten der früheren Installation. Studio arbeitet direkt an Markdown und YAML. Das aktuelle Storybook allein erzeugt keinen MCP-Export.

## Aus dem Quellcode starten

```sh
npm ci
npm run build:mcp
node packages/arve-mcp/dist/cli.js --base-url https://benjamindamm.github.io/arve/
```

Der Prozess spricht MCP über die Standardein- und -ausgabe. Für einen Client den absoluten Pfad zur erzeugten Datei verwenden. `--base-url` erwartet die öffentliche Wurzel einschliesslich Projektpfad. Sie muss `arve-data/current.json` ausliefern.

## Stand und Prüfung

Beim Verbindungsaufbau bindet sich der Client an eine bestimmte Revision. Das Manifest nennt die zulässigen Ressourcen und Prüfsummen. Geänderte, fehlende oder nicht eingetragene Dateien brechen den betroffenen Abruf ab. Zum Aktualisieren der Sitzung neu verbinden.

- [Gezieltes Lesen](progressive-reading.md) beschreibt Einstieg, Suche und Abruf einzelner Abschnitte.
- [GitHub Pages](../deployment/github-pages.md) erklärt Archiv, Vergleich und Auslieferung.
- `npm run check:archive` validiert den Archivstand und das tatsächlich gepackte und installierte Programm.
