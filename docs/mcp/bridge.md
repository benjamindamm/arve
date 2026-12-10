# Die Arve-MCP-Bridge nutzen

Die Bridge ist ein lokaler **stdio-MCP-Server**, der einen laufenden Arve-HTTP-MCP-Endpunkt (`/mcp`) für Clients verfügbar macht, die nur stdio unterstützen. Sie ist Teil des Pakets `arve-mcp`.

## Wann braucht man sie?

| Situation | Weg |
| --- | --- |
| Client kann HTTP-MCP direkt | `http://127.0.0.1:3010/mcp` eintragen; keine Bridge |
| Client kann nur stdio | Bridge mit `--remote-url` |
| Nur statische Website, kein Server | `--base-url` (statischer Modus) |
| Beides in einem Paket | `--remote-url` oder `--base-url`, nie beides |

Die Bridge ist **kein** statischer Leser. Sie verbindet sich mit dem MCP-Server und leitet dessen unterstützte Tools, Resources und Prompts weiter. Nicht angebotene Funktionen werden nicht beworben.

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
Arve MCP: bridge 0.6.2; remote 0.6.2; http://localhost:3010/mcp; supported features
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

## IDE und Agent sind zwei Tool-Registries

VS Code kann einen MCP-Server erkennen, während der Chat-Agent eine eigene
Tool-Liste verwendet. Das kann „Server läuft, Tools fehlen im Chat“ erklären, ist ohne Client-Log aber keine gesicherte Diagnose.

Entscheidend ist die **App, in der der Agent läuft**, nicht das Fenster, in dem
eine `mcp.json` offen ist:

- **VS Code / GitHub Copilot Chat:** `mcp.json` mit `servers` (User oder
  Workspace).
- **Cursor:** `~/.cursor/mcp.json` oder `<workspace>/.cursor/mcp.json` mit
  `mcpServers`.
- **Claude Code:** eigene `.mcp.json` bzw. `claude mcp add`.
- **Cline, Continue, Roo:** jeweils eigene MCP-Einstellungen.

Eine VS-Code-`mcp.json` wird von Cursor nicht gelesen – und umgekehrt.

Prüfe in dieser Reihenfolge:

1. **Gleiches Fenster und gleicher Workspace?** Ein Workspace-`mcp.json` gilt
   nicht in einem anderen VS-Code-Fenster oder einem anderen Ordner.
2. **Welcher Agent?** GitHub Copilot Chat, Claude Code, Cline, Continue und
   andere Clients haben unterschiedliche MCP-Konfigurationen. Die VS-Code-
   MCP-Liste ist nicht automatisch die Tool-Liste jeder Chat-Erweiterung.
3. **Tool-Picker:** Im Chat über das Tools-Symbol prüfen, ob `arve` aktiviert
   ist. Fehlt der Eintrag dort, liest der Agent eine andere Registry.
4. **Session neu starten:** Nach Serverstart/-neustart eine neue Chat-Session
   öffnen; die Tool-Liste wird oft beim Sessionstart eingefroren.
5. **Direktverbindung testen:** Wenn die stdio-Bridge Probleme macht, den
   HTTP-Endpunkt direkt eintragen. Damit entfällt der lokale Prozess.

Beispiele für die verbreitetsten Schemas:

VS Code / GitHub Copilot Chat:

```json
{
  "servers": {
    "arve": { "type": "http", "url": "http://127.0.0.1:3010/mcp" }
  }
}
```

Claude Desktop, Cursor und generische `mcpServers`-Clients:

```json
{
  "mcpServers": {
    "arve": { "type": "http", "url": "http://127.0.0.1:3010/mcp" }
  }
}
```

Claude Code verwendet seine eigene Projekt-/Benutzerkonfiguration, z. B.:

```sh
claude mcp add --transport http arve http://127.0.0.1:3010/mcp
```

oder eine `.mcp.json` mit `mcpServers`. Nicht die VS-Code-`mcp.json` und die
Agent-Konfiguration vermischen.

## Minimaler Gegentest ohne Arve

Wenn unklar ist, ob der Client oder Arve das Problem ist, zuerst einen
abhängigkeitsfreien MCP-Server mit genau einem Tool testen:

```text
docs/mcp/minimal-mcp-server.mjs
```

Das Skript nutzt nur Node.js und bietet `ping` → `pong`.

VS Code:

```json
{
  "servers": {
    "minimal": {
      "type": "stdio",
      "command": "/absoluter/pfad/zu/node",
      "args": ["/absoluter/pfad/zu/minimal-mcp-server.mjs"]
    }
  }
}
```

Cursor und andere `mcpServers`-Clients:

```json
{
  "mcpServers": {
    "minimal": {
      "command": "/absoluter/pfad/zu/node",
      "args": ["/absoluter/pfad/zu/minimal-mcp-server.mjs"]
    }
  }
}
```

Ergebnis:

- **`ping` erscheint und funktioniert** → MCP im Client funktioniert. Das
  Problem liegt an den Arve-Tools, der Bridge oder deren Konfiguration.
- **`ping` erscheint auch nicht** → der Client übergibt generell keine
  MCP-Tools an das Modell. Ursache ist der Client, seine Version oder eine
  Firmen-/Copilot-Policy – nicht Arve.

## Tools-only für Copilot und ähnliche Clients

Der Arve-Server bietet auch `resources` an. `--tools-only` ist ein optionales
Kompatibilitätsprofil für Clients, die ausschliesslich Tools nutzen sollen.
Fehlende Resource-Unterstützung bedeutet nicht, dass ein Client deshalb die
Tools ablehnt. Der Modus ist keine nachgewiesene Lösung für Copilot-Probleme.

Die Bridge kann deshalb nur Tools anbieten:

```json
{
  "servers": {
    "arve": {
      "type": "stdio",
      "command": "/absoluter/pfad/zu/arve-mcp",
      "args": [
        "--remote-url",
        "http://127.0.0.1:3010/mcp",
        "--tools-only"
      ]
    }
  }
}
```

In diesem Modus:

- werden **nur `tools`** beworben,
- bleiben alle 16 Arve-Tools verfügbar,
- werden `resources` und `prompts` nicht weitergeleitet.

Bevorzugt den HTTP-Endpunkt direkt verwenden, wenn der Client ihn unterstützt.
Die Bridge ist für stdio-Clients gedacht. Der normale Modus erhält Resources
(z. B. die Farbvergleichs-App); Tools-only behält dieselben Tooldefinitionen und
Textantworten, bietet aber keine Resource-Aufrufe an.

## Was die Bridge weiterleitet

- `tools/list` und `tools/call`
- `resources/list`, `resources/templates/list` und `resources/read`, sofern angeboten
- `prompts/list` und `prompts/get`, sofern angeboten
- Listenänderungsbenachrichtigungen, wenn der Zielserver sie unterstützt
- Abbruchsignale laufender Anfragen sowie Initialisierungsanweisungen

Der Live-Server bietet derzeit 16 Tools. Die Bridge ist read-only; sie kann keine
CMS-Inhalte ändern oder veröffentlichen.

## Startreihenfolge und Sessions

1. Arve/Container starten und healthy warten.
2. Bridge bzw. MCP-Server im Client starten.
3. Danach eine neue Chat-/Agent-Session öffnen.

Die Übernahme und Aktualisierung der Tools hängt vom Client ab. Nach Änderungen
den MCP-Server und bei Bedarf die Chat-Sitzung neu starten. Im Tool-Picker prüfen,
ob Arves einzelne Tools für diese Sitzung aktiviert sind. Das Lesen einer
Konfigurationsdatei durch den Agenten beweist keine MCP-Verbindung.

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
| `Method not found` bei `prompts/list` | Keine Prompt-Capability angeboten oder veraltete Bridge | Initialisierung prüfen; nur beworbene Funktionen aufrufen |
| Server läuft, Tools fehlen in der Session | Möglicherweise veralteter Tool-Cache oder Sitzungsfilter | Neue Session; MCP-Server vorher starten |
| Log: `Stopped` nach dem Start | Bridge-Prozess wurde beendet | Container prüfen, MCP neu starten; direkte HTTP-Verbindung testen |
| Nur ein Teil der Tools sichtbar | Tool-Picker/Agent-Modus begrenzt | Alle Arve-Tools einzeln aktivieren |
| Server sichtbar und aktiviert, Agent findet trotzdem keine Tools | Nur der Server, nicht die einzelnen Tools aktiviert; oder andere MCP-Server verbrauchen das Tool-Budget | `arve` aufklappen und alle 16 Tools aktivieren; andere MCP-Server testweise deaktivieren; neue Session |
| Doppelte oder fehlende Einträge | Konkurrierende Client-Konfigurationen | User-/Workspace-Konfiguration bereinigen |

## Protokollnachweis

`npm run check:mcp:protocol` prüft mit dem SDK die HTTP-Initialisierung, Tool-Erkennung,
Aufrufe, Fehlerfälle und Origin-Prüfung sowie Bridge-Funktionen und Abbruchweitergabe.
Es prüft keine Copilot-Sitzung. Servererreichbarkeit, `tools/list` und die Übergabe
an das Chatmodell sind getrennte Nachweise. Unterschiedliche Remote- und
Bridge-Versionen stehen ausdrücklich im Startlog.

Die Implementierung nutzt den vorhandenen SDK-1.x-Vertrag (Streamable HTTP,
JSON-Antworten, zustandslos). GET und DELETE liefern 405; Browser-Origins werden
auf allen angebotenen Methoden geprüft. Der feste Toolkatalog bewirbt keine
Listenänderungen. Die Einführung eines neuen Protokoll-/SDK-Majors erfolgt separat.

Referenz: [MCP-Transport](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports)
und [Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools).

## Grenzen

- Live-Modus liest den aktuellen veröffentlichten Stand; keine Offline- oder
  Release-Pinning-Garantie wie im statischen Modus.
- Die Bridge gibt beim Start auf, wenn der Remote-Endpunkt nicht erreichbar ist.
  Zuerst Arve starten, dann die Bridge.
- Benutzerdefinierte Auth-Header werden in dieser Version nicht über die CLI
  gesetzt; der Endpunkt muss ohne zusätzliche Header erreichbar sein.
- Die Bridge ersetzt keinen CMS-Zugang und keine Schreibwerkzeuge.
