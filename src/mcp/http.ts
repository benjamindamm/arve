import {WebStandardStreamableHTTPServerTransport} from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js'
import type {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'

function allowedOrigin(request: Request) {
  const origin = request.headers.get('origin')
  if (origin === null) return true // Native MCP clients do not send a browser Origin.
  const url = new URL(request.url)
  // Next.js can normalize the loopback hostname in Request.url.
  const host = request.headers.get('host')
  const ownOrigin = host ? url.protocol + '//' + host : url.origin
  const loopback = new Set(['http://localhost:3010', 'http://127.0.0.1:3010'])
  return origin === ownOrigin || loopback.has(origin) && loopback.has(ownOrigin)
}

/** One isolated SDK server per request; JSON responses, no session or SSE state. */
export function createMcpHttpHandler(factory: (url: string) => McpServer) {
  return async (request: Request) => {
    if (!allowedOrigin(request)) return new Response('Origin not allowed', {status:403})
    if (request.method !== 'POST') return new Response(null, {status:405, headers:{Allow:'POST'}})
    const server = factory(request.url)
    const transport = new WebStandardStreamableHTTPServerTransport({sessionIdGenerator:undefined, enableJsonResponse:true})
    try {
      await server.connect(transport)
      return await transport.handleRequest(request)
    } finally {
      await server.close()
    }
  }
}
