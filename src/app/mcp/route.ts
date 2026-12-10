import {createHandbookServer} from '../../mcp/server'
import {liveProvider} from '../../mcp/live-provider'
import {createMcpHttpHandler} from '../../mcp/http'
export const runtime = 'nodejs'

const handle = createMcpHttpHandler(url => createHandbookServer(liveProvider,url))
export const POST = handle
export const GET = handle
export const DELETE = handle
