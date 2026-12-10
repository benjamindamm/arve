import {arveVersion} from '../../../src/version'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StreamableHTTPClientTransport} from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import {Server} from '@modelcontextprotocol/sdk/server/index.js'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {
  CallToolRequestSchema, GetPromptRequestSchema, ListPromptsRequestSchema,
  ListResourcesRequestSchema, ListResourceTemplatesRequestSchema, ListToolsRequestSchema,
  ReadResourceRequestSchema, ToolListChangedNotificationSchema,
  ResourceListChangedNotificationSchema, PromptListChangedNotificationSchema,
  type ServerCapabilities,
} from '@modelcontextprotocol/sdk/types.js'

/** Mirror supported features only. Tools-only is an opt-in compatibility profile,
 * not a claim that a particular client rejects resources. */
export function createRemoteProxy(remote: Client, options: {toolsOnly?: boolean} = {}) {
  const advertised = remote.getServerCapabilities()
  const capabilities: ServerCapabilities = {}
  if (advertised?.tools) capabilities.tools = {listChanged: advertised.tools.listChanged === true}
  if (!options.toolsOnly && advertised?.resources) capabilities.resources = {listChanged: advertised.resources.listChanged === true}
  if (!options.toolsOnly && advertised?.prompts) capabilities.prompts = {listChanged: advertised.prompts.listChanged === true}
  const server = new Server({name: 'arve', version: arveVersion}, {capabilities, instructions: remote.getInstructions()})
  if (capabilities.tools) {
    server.setRequestHandler(ListToolsRequestSchema, (request, extra) => remote.listTools(request.params, {signal:extra.signal}))
    server.setRequestHandler(CallToolRequestSchema, (request, extra) => remote.callTool(request.params, undefined, {signal:extra.signal}))
    if (capabilities.tools.listChanged) remote.setNotificationHandler(ToolListChangedNotificationSchema, () => server.sendToolListChanged())
  }
  if (capabilities.resources) {
    server.setRequestHandler(ListResourcesRequestSchema, (request, extra) => remote.listResources(request.params, {signal:extra.signal}))
    server.setRequestHandler(ListResourceTemplatesRequestSchema, (request, extra) => remote.listResourceTemplates(request.params, {signal:extra.signal}))
    server.setRequestHandler(ReadResourceRequestSchema, (request, extra) => remote.readResource(request.params, {signal:extra.signal}))
    if (capabilities.resources.listChanged) remote.setNotificationHandler(ResourceListChangedNotificationSchema, () => server.sendResourceListChanged())
  }
  if (capabilities.prompts) {
    server.setRequestHandler(ListPromptsRequestSchema, (request, extra) => remote.listPrompts(request.params, {signal:extra.signal}))
    server.setRequestHandler(GetPromptRequestSchema, (request, extra) => remote.getPrompt(request.params, {signal:extra.signal}))
    if (capabilities.prompts.listChanged) remote.setNotificationHandler(PromptListChangedNotificationSchema, () => server.sendPromptListChanged())
  }
  return server
}

/** Expose an HTTP MCP endpoint through local stdio. stdout is protocol-only. */
export async function startRemoteProxy(remoteUrl: string, options: {toolsOnly?: boolean} = {}) {
  const url = new URL(remoteUrl)
  if (!['http:', 'https:'].includes(url.protocol)) throw Error('--remote-url must use http:// or https://.')
  if (url.username || url.password) throw Error('--remote-url must not contain credentials.')
  const remote = new Client({name: 'arve-mcp-bridge', version: arveVersion}, {capabilities: {}})
  let server: Server | undefined
  let closing = false
  const close = async () => {
    if (closing) return
    closing = true
    process.off('SIGINT', stop); process.off('SIGTERM', stop)
    await Promise.allSettled([server?.close(), remote.close()])
  }
  const stop = () => { void close() }
  try {
    await remote.connect(new StreamableHTTPClientTransport(url))
    server = createRemoteProxy(remote, options)
    server.onclose = stop
    remote.onclose = stop
    process.once('SIGINT', stop); process.once('SIGTERM', stop)
    await server.connect(new StdioServerTransport())
    // No URL query values in logs; they may contain deployment-specific credentials.
    console.error(`Arve MCP: bridge ${arveVersion}; remote ${remote.getServerVersion()?.version ?? 'unknown'}; ${url.origin}${url.pathname}; ${options.toolsOnly ? 'tools-only' : 'supported features'}`)
  } catch (error) {
    await close()
    throw error
  }
}
