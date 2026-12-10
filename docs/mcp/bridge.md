# Die Arve-MCP-Bridge nutzen

Die Bridge ist ein lokaler **stdio-MCP-Server**, der einen laufenden Arve-HTTP-MCP-Endpunkt (`/mcp`) für Clients verfügbar macht, die nur stdio unterstützen. Sie ist Teil des Pakets `arve-mcp`.

## Wann braucht man sie?

| Situation | Weg |
| --- | --- |
| Client kann HTTP-MCP direkt | `http://127.0.0.1:3010/mcp` eintragen; keine Bridge |
| Client kann nur stdio | Bridge mit `--remote-url` |
| Nur statische Website, kein Server | `--base-url` (statischer Modus) |
| Beides in einem Paket | `--remote-url` oder `--base-url`, nie beides |

Die Bridge ist **kein** statischer Leser. Sie verbindet sich mit dem echten MCP-Server und leitet Tools, Resources und Prompts weiter.

## Installieren

Das Release-Asset verwenden (0.6.1 oder neuer):

```sh
npm install -g ./benjamindamm-arve-mcp-0.6.1.tgz
arve-mcp --version
```

Aus den Quellen:

```sh
npm run build:mcp
node packages/arve-mcp/dist/cli.js --remote-url http://localhost:3010/mcp
```

## Starten

```sh
arve-mcp --remote-url http://localhost:3010/mcp
```

oder:

```sh
ARVE_MCP_URL=http://localhost:3010/mcp arve-mcp
```

Die Bridge läuft, bis der Client den stdio-Prozess beendet. Sie schreibt eine
Statuszeile nach stderr:

```text
Arve MCP: live bridge http://localhost:3010/mcp (tools, resources, prompts)
```

## Client-Konfiguration

Die meisten Clients verwenden `mcpServers`:

```json
{
  "mcpServers": {
    "arve": {
      "command": "arve-mcp",
      "args": ["--remote-url", "http://localhost:3010/mcp"]
    }
  }
}
```

Einige Clients verwenden ein anderes Schema. VS Code verwendet beispielsweise
`servers` mit `type`:

```json
{
  "servers": {
    "arve": {
      "type": "stdio",
      "command": "arve-mcp",
      "args": ["--remote-url", "http://localhost:3010/mcp"]
    }
  }
}
```

Wichtig:

- Das Schema des jeweiligen Clients verwenden; `mcpServers` und `servers` sind
  nicht austauschbar.
- Bei abweichendem `PATH` den **absoluten Pfad** zur `arve-mcp`-Binary eintragen.
- Keine doppelten `arve`-Einträge in User- und Workspace-Konfiguration.
- Nach Änderungen den MCP-Server neu starten.

## Was die Bridge weiterleitet

- `tools/list` und `tools/call`
- `resources/list` und `resources/read`, sofern der Server Resources anbietet
- `prompts/list`, sofern der Server Prompts anbietet; sonst eine leere Liste

Der Live-Server bietet derzeit 16 Tools. Die Bridge ist read-only; sie kann keine
CMS-Inhalte ändern oder veröffentlichen.

## Startreihenfolge und Sessions

1. Arve/Container starten und healthy warten.
2. Bridge bzw. MCP-Server im Client starten.
3. Danach eine neue Chat-/Agent-Session öffnen.

Viele Clients legen die Tool-Liste beim Start einer Session fest. Wird die Bridge
erst danach gestartet oder der Container neu erstellt, sieht die laufende Session
die Tools nicht mehr. Dann den MCP-Server neu starten und eine neue Session
öffnen. Zusätzlich im Tool-Picker des Clients prüfen, ob `arve` aktiviert ist.

## Prüfen

```sh
arve-mcp --version
# 0.6.1 oder neuer

curl -s -o /dev/null -w '%{http_code}\n' \
  -X POST http://127.0.0.1:3010/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"probe","version":"1"}}}'
# 200
```

## Fehlersuche

| Symptom | Ursache | Lösung |
| --- | --- | --- |
| `Connection refused` / `fetch failed` | Container nicht erreichbar | Container/Port prüfen; `initialize` mit `curl` testen |
| `Unknown option: --remote-url` | Alte Paketversion | 0.6.1+ installieren |
| `Method not found` bei `prompts/list` | Alte Bridge-Version | 0.6.1+ installieren |
| Server läuft, Tools fehlen in der Session | Tool-Liste wurde beim Sessionstart eingefroren | Neue Session; MCP-Server vorher starten |
| Nur ein Teil der Tools sichtbar | Tool-Picker/Agent-Modus begrenzt | Alle Arve-Tools aktivieren |
| Doppelte oder fehlende Einträge | Konkurrierende Client-Konfigurationen | User-/Workspace-Konfiguration bereinigen |

## Grenzen

- Live-Modus liest den aktuellen veröffentlichten Stand; keine Offline- oder
  Release-Pinning-Garantie wie im statischen Modus.
- Die Bridge gibt beim Start auf, wenn der Remote-Endpunkt nicht erreichbar ist.
  Zuerst Arve starten, dann die Bridge.
- Benutzerdefinierte Auth-Header werden in dieser Version nicht über die CLI
  gesetzt; der Endpunkt muss ohne zusätzliche Header erreichbar sein.
- Die Bridge ersetzt keinen CMS-Zugang und keine Schreibwerkzeuge.
