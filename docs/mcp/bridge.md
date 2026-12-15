# Die Arve-MCP-Bridge nutzen

Die [lokale Bridge](../../packages/arve-mcp/README.md) verbindet einen stdio-Client mit einem bereits vorhandenen HTTP-MCP-Endpunkt. Storybook und Studio stellen selbst keinen solchen Endpunkt bereit. Für die öffentliche Referenz wähle den [statischen Modus](static-export.md).

## Einen vorhandenen Dienst anbinden

Nach `npm ci` und `npm run build:mcp` im Projektstamm kann der Client das Programm direkt starten. Ersetze Pfad und Adresse durch die freigegebenen Werte.

```json
{
  "mcpServers": {
    "arve": {
      "command": "node",
      "args": ["/pfad/arve/packages/arve-mcp/dist/cli.js", "--remote-url", "https://docs.example.org/mcp"]
    }
  }
}
```

Für Clients mit eigener HTTP-MCP-Unterstützung lässt sich der vorhandene Dienst direkt angeben. Bei stdio zuerst den entfernten Dienst bereitstellen und danach die Client-Sitzung öffnen. `--tools-only` begrenzt die Bridge auf Werkzeuge. Verwende pro Prozess genau eine Quelle.

## Prüfen

Die vom Client angezeigte Werkzeugliste hängt von der gestarteten Sitzung ab. Bei Änderungen die Quelle und die aktive Konfiguration prüfen und die Sitzung neu aufbauen. `npm run check:mcp:protocol` prüft HTTP, stdio, den Remote-Proxy und die Trennung von Sitzungen in einer Testumgebung.

Die [frühere Betriebsanleitung](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/mcp/bridge.md) enthält Konfigurationen für Bestandsinstallationen.
