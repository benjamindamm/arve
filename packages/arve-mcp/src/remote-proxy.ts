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
  type ServerCapabilities,
} from '@modelcontextprotocol/sdk/types.js'

/**
 * Live bridge: expose a remote Arve HTTP MCP endpoint as a local stdio MCP server.
 * Only capabilities advertised by the remote are exposed, so clients never see
 * methods that the Arve server does not implement.
 */
export async function startRemoteProxy(remoteUrl: string) {
  const url = new URL(remoteUrl)
  if (!['http:', 'https:'].includes(url.protocol)) throw Error('--remote-url must use http:// or https://.')

  const remote = new Client({name: 'arve-mcp-bridge', version: arveVersion}, {capabilities: {}})
  await remote.connect(new StreamableHTTPClientTransport(url))

  const remoteCapabilities = remote.getServerCapabilities()
  // Advertise the three stable MCP list surfaces. Arve always supports tools and
  // resources; prompts are currently not implemented, so they resolve to an empty
  // list. This also tolerates clients that probe prompts without checking
  // capabilities.
  const capabilities: ServerCapabilities = {tools: {}, resources: {}, prompts: {}}

  const server = new Server({name: 'arve', version: arveVersion}, {capabilities})
  server.setRequestHandler(ListToolsRequestSchema, request => remote.listTools(request.params))
  server.setRequestHandler(CallToolRequestSchema, request => remote.callTool(request.params))
  if (remoteCapabilities?.resources) {
    server.setRequestHandler(ListResourcesRequestSchema, request => remote.listResources(request.params))
    server.setRequestHandler(ReadResourceRequestSchema, request => remote.readResource(request.params))
  } else {
    server.setRequestHandler(ListResourcesRequestSchema, () => ({resources: []}))
  }
  if (remoteCapabilities?.prompts) {
    server.setRequestHandler(ListPromptsRequestSchema, request => remote.listPrompts(request.params))
    server.setRequestHandler(GetPromptRequestSchema, request => remote.getPrompt(request.params))
  } else {
    server.setRequestHandler(ListPromptsRequestSchema, () => ({prompts: []}))
  }

  await server.connect(new StdioServerTransport())
  console.error(`Arve MCP: live bridge ${url.href} (${Object.keys(capabilities).join(', ') || 'no capabilities'})`)
}
