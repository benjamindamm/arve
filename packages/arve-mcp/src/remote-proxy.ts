import {arveVersion} from '../../../src/version'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StreamableHTTPClientTransport} from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import {Server} from '@modelcontextprotocol/sdk/server/index.js'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {
  CallToolRequestSchema,
  GetPromptRequestSchema,
  ListPromptsRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js'

/**
 * Live bridge: expose a remote Arve HTTP MCP endpoint as a local stdio MCP server.
 * The static provider remains the offline, release-pinned mode.
 */
export async function startRemoteProxy(remoteUrl: string) {
  const url = new URL(remoteUrl)
  if (!['http:', 'https:'].includes(url.protocol)) throw Error('--remote-url must use http:// or https://.')

  const remote = new Client({name: 'arve-mcp-bridge', version: arveVersion}, {capabilities: {}})
  await remote.connect(new StreamableHTTPClientTransport(url))

  const server = new Server(
    {name: 'arve', version: arveVersion},
    {capabilities: {tools: {}, resources: {}, prompts: {}}},
  )
  server.setRequestHandler(ListToolsRequestSchema, request => remote.listTools(request.params))
  server.setRequestHandler(CallToolRequestSchema, request => remote.callTool(request.params))
  server.setRequestHandler(ListResourcesRequestSchema, request => remote.listResources(request.params))
  server.setRequestHandler(ReadResourceRequestSchema, request => remote.readResource(request.params))
  server.setRequestHandler(ListPromptsRequestSchema, request => remote.listPrompts(request.params))
  server.setRequestHandler(GetPromptRequestSchema, request => remote.getPrompt(request.params))

  await server.connect(new StdioServerTransport())
  console.error(`Arve MCP: live bridge ${url.href}`)
}
