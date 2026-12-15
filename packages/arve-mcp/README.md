# Arve MCP

Read a published Arve handbook through a local stdio process. The [public reference](https://benjamindamm.github.io/arve/) provides the final archived v1 export. New Storybook builds and Studio edits do not generate fresh MCP data. Agents with repository access can read the current Markdown files directly.

## Build and connect

Run these commands from the repository root with Node 22.18 or newer.

```sh
npm ci
npm run build:mcp
node packages/arve-mcp/dist/cli.js --base-url https://benjamindamm.github.io/arve/
```

For a client that uses `mcpServers`, replace the absolute path in this example.

```json
{
  "mcpServers": {
    "arve": {
      "command": "node",
      "args": ["/path/to/arve/packages/arve-mcp/dist/cli.js", "--base-url", "https://benjamindamm.github.io/arve/"]
    }
  }
}
```

Alternatively install a checked npm tarball from an [Arve release](https://github.com/benjamindamm/arve/releases) and use the `arve-mcp` executable. Each process uses exactly one source.

## Static data

`--base-url` or `ARVE_BASE_URL` must point to the root containing `arve-data/current.json`, including the project prefix. One session pins one revision. Each resource is fetched over HTTP(S) on demand and verified against its manifest. Reconnect after a change of revision.

Start with `list_design_systems`, then `list_documentation_tree` or `search_documentation`. Follow the read arguments and continuation links returned by the server. Use `view: "full"` when the source structure is needed. See [progressive reading](../../docs/mcp/progressive-reading.md).

## Existing HTTP servers

`--remote-url` or `ARVE_MCP_URL` connects the [stdio bridge](../../docs/mcp/bridge.md) to a separately operated HTTP MCP endpoint. Studio and plain Storybook do not provide this endpoint. Use a trusted server. The proxy forwards its advertised capabilities. `--tools-only` omits resources and prompts.

## Check and package

```sh
npm test
npm run check:archive
npm run pack:mcp
```

The [archive check](../../docs/deployment/github-pages.md) requires the pinned Git object. It installs the actual tarball in a temporary directory, exercises the public data, verifies original response hashes and rejects missing or changed resources. Only the executable, package manifest and this document ship in the npm archive. The [release workflow](../../docs/releases.md) keeps the MCP package and Arve versions aligned.
