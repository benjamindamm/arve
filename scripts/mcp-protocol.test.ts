import assert from 'node:assert/strict'
import test from 'node:test'
import {createServer} from 'node:http'
import {once} from 'node:events'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {McpServer, ResourceTemplate} from '@modelcontextprotocol/sdk/server/mcp.js'
import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js'
import {StreamableHTTPClientTransport} from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js'
import {ToolListChangedNotificationSchema} from '@modelcontextprotocol/sdk/types.js'
import {z} from 'zod'
import {createMcpHttpHandler} from '../src/mcp/http'
import {createHandbookServer, type HandbookProvider} from '../src/mcp/server'
import {createRemoteProxy} from '../packages/arve-mcp/src/remote-proxy'

const provider = {listSystems:async()=>[],colorReviewHtml:async()=>'<html></html>',authoringSkills:async()=>[]} as unknown as HandbookProvider
const makeServer = () => createHandbookServer(provider,'https://arve.example/mcp')
const handle = createMcpHttpHandler(makeServer)
const headers = {'content-type':'application/json',accept:'application/json, text/event-stream'}
async function connect(server: {connect: (transport:any)=>Promise<void>}) {
 const [a,b] = InMemoryTransport.createLinkedPair()
 const client = new Client({name:'protocol-test',version:'1'})
 await server.connect(a); await client.connect(b)
 return client
}

test('stateless HTTP SDK handshake, discovery and calls work on independent requests', async()=>{
 const transport = new StreamableHTTPClientTransport(new URL('https://arve.example/mcp'),{fetch:async (url,init)=>handle(new Request(url,init))})
 const client = new Client({name:'http-probe',version:'1'})
 try {
  await client.connect(transport)
  assert.equal(transport.sessionId,undefined)
  assert.match(client.getInstructions()!,/list_design_systems/)
  assert.deepEqual(client.getServerCapabilities(),{tools:{listChanged:false},resources:{listChanged:false,subscribe:false}})
  const {tools}=await client.listTools()
  assert.equal(tools.length,16)
  assert.equal(new Set(tools.map(t=>t.name)).size,tools.length)
  for(const tool of tools){assert.match(tool.name,/^[a-zA-Z0-9_.-]{1,128}$/);assert.equal(tool.inputSchema.type,'object');assert(tool.description);assert.equal(tool.annotations?.readOnlyHint,true)}
  const call=await client.callTool({name:'list_design_systems',arguments:{}})
  assert(!call.isError);assert.deepEqual((call.structuredContent as any).systems,[])
  const bad=await client.callTool({name:'get_component_page',arguments:{system:'../bad'}})
  assert.equal(bad.isError,true)
 }finally{await client.close()}
})

test('HTTP origin validation precedes all methods; absent or same Origin accepted',async()=>{
 for(const method of ['POST','GET','DELETE']) {
  const denied=await handle(new Request('https://arve.example/mcp',{method,headers:{origin:'https://evil.example'}}))
  assert.equal(denied.status,403)
 }
 for(const method of ['GET','DELETE']) {
  const r=await handle(new Request('https://arve.example/mcp',{method}))
  assert.equal(r.status,405);assert.equal(r.headers.get('allow'),'POST')
 }
 const init={jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'raw',version:'1'}}}
 const response=await handle(new Request('https://arve.example/mcp',{method:'POST',headers:{...headers,origin:'https://arve.example'},body:JSON.stringify(init)}))
 assert.equal(response.status,200);assert.equal(response.headers.get('mcp-session-id'),null)
 const notification=await handle(new Request('https://arve.example/mcp',{method:'POST',headers,body:JSON.stringify({jsonrpc:'2.0',method:'notifications/initialized'})}))
 assert.equal(notification.status,202);assert.equal(await notification.text(),'')
 const malformed=await handle(new Request('https://arve.example/mcp',{method:'POST',headers,body:'invalid'}))
 assert.equal(malformed.status,400)
})

for(const toolsOnly of [false,true]) test(`bridge mirrors inventory, instructions and text fallback (toolsOnly=${toolsOnly})`,async()=>{
 const source=makeServer(),remote=await connect(source)
 const proxy=createRemoteProxy(remote,{toolsOnly}),client=await connect(proxy)
 try {
  assert.equal(client.getInstructions(),remote.getInstructions())
  assert.deepEqual(await client.listTools(),await remote.listTools())
  assert.deepEqual(await client.callTool({name:'list_design_systems',arguments:{}}),await remote.callTool({name:'list_design_systems',arguments:{}}))
  const error=await client.callTool({name:'get_component_page',arguments:{}});assert.equal(error.isError,true)
  assert.equal(Boolean(client.getServerCapabilities()?.resources),!toolsOnly)
  assert.equal(client.getServerCapabilities()?.prompts,undefined)
  if(!toolsOnly)assert.deepEqual(await client.listResourceTemplates(),await remote.listResourceTemplates())
 }finally{await client.close();await proxy.close();await remote.close();await source.close()}
})

test('tools-only upstream does not invent resources/prompts; list changes are forwarded',async()=>{
 const source=new McpServer({name:'dynamic',version:'1'})
 source.registerTool('ping',{inputSchema:{}},async()=>({content:[{type:'text',text:'pong'}]}))
 const remote=await connect(source),proxy=createRemoteProxy(remote),client=await connect(proxy)
 try {
  assert.deepEqual(client.getServerCapabilities(),{tools:{listChanged:true}})
  const changed=new Promise<void>(resolve=>client.setNotificationHandler(ToolListChangedNotificationSchema,()=>resolve()))
  source.registerTool('second',{inputSchema:{}},async()=>({content:[]}))
  await changed
  assert.equal((await client.listTools()).tools.length,2)
 }finally{await client.close();await proxy.close();await remote.close();await source.close()}
})

test('bridge forwards advertised resource templates and prompts',async()=>{
 const source=new McpServer({name:'resources-and-prompts',version:'1'})
 source.registerResource('note',new ResourceTemplate('note://{id}',{list:undefined}),{},async uri=>({contents:[{uri:uri.href,text:'reference'}]}))
 source.registerPrompt('read',{argsSchema:{subject:z.string()}},async({subject})=>({messages:[{role:'user',content:{type:'text',text:subject}}]}))
 const remote=await connect(source),proxy=createRemoteProxy(remote),client=await connect(proxy)
 try {
  assert.deepEqual(await client.listResourceTemplates(),await remote.listResourceTemplates())
  assert.deepEqual(await client.readResource({uri:'note://one'}),await remote.readResource({uri:'note://one'}))
  assert.deepEqual(await client.listPrompts(),await remote.listPrompts())
  assert.deepEqual(await client.getPrompt({name:'read',arguments:{subject:'example'}}),await remote.getPrompt({name:'read',arguments:{subject:'example'}}))
  assert.equal(client.getServerCapabilities()?.tools,undefined)
 }finally{await client.close();await proxy.close();await remote.close();await source.close()}
})

test('client cancellation propagates through bridge to the upstream handler',async()=>{
 const source=new McpServer({name:'cancellable',version:'1'})
 let started!:()=>void, cancelled!:()=>void
 const ready=new Promise<void>(resolve=>started=resolve),aborted=new Promise<void>(resolve=>cancelled=resolve)
 source.registerTool('wait',{inputSchema:{value:z.string()}},async(_,extra)=>{
  started()
  await new Promise<void>(resolve=>extra.signal.addEventListener('abort',()=>{cancelled();resolve()},{once:true}))
  return {content:[]}
 })
 const remote=await connect(source),proxy=createRemoteProxy(remote),client=await connect(proxy)
 try {
  const controller=new AbortController()
  const pending=client.callTool({name:'wait',arguments:{value:'test'}},undefined,{signal:controller.signal})
  const rejected=assert.rejects(pending)
  await ready;controller.abort();await rejected;await aborted
 }finally{await client.close();await proxy.close();await remote.close();await source.close()}
})

for (const toolsOnly of [false,true]) test(`real stdio process discovers and calls HTTP tools (toolsOnly=${toolsOnly})`,async()=>{
 const http=createServer(async(req,res)=>{
  try {
   const chunks:Buffer[]=[]
   for await (const chunk of req) chunks.push(Buffer.from(chunk))
   const result=await handle(new Request(`http://127.0.0.1${req.url}`,{method:req.method,headers:req.headers as Record<string,string>,...(chunks.length?{body:Buffer.concat(chunks)}:{})}))
   res.writeHead(result.status,Object.fromEntries(result.headers));res.end(Buffer.from(await result.arrayBuffer()))
  }catch{res.writeHead(500);res.end()}
 })
 http.listen(0,'127.0.0.1');await once(http,'listening')
 const port=(http.address() as {port:number}).port
 const transport=new StdioClientTransport({command:process.execPath,args:['--import','tsx','packages/arve-mcp/src/cli.ts','--remote-url',`http://127.0.0.1:${port}/mcp`,...(toolsOnly?['--tools-only']:[])],stderr:'pipe'})
 let stderr='';transport.stderr?.on('data',chunk=>{stderr+=chunk.toString()})
 const client=new Client({name:'stdio-check',version:'1'})
 try {
  await client.connect(transport)
  assert.equal((await client.listTools()).tools.length,16)
  assert(!(await client.callTool({name:'list_design_systems',arguments:{}})).isError)
  assert.match(client.getInstructions()!,/Arve/)
  assert.match(stderr,/Arve MCP: bridge .*; remote /)
 }finally{
  await client.close()
  await new Promise<void>(resolve=>http.close(()=>resolve()))
 }
})
