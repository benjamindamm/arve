#!/usr/bin/env node
import {arveVersion} from '../../../src/version'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {createHandbookServer} from '../../../src/mcp/server'
import {staticProvider} from './static-provider'
import {startRemoteProxy} from './remote-proxy'

const args=process.argv.slice(2)
if(args.length===1&&args[0]==='--version'){process.stdout.write(arveVersion+'\n');process.exit(0)}
if(args.includes('--help')){
 process.stdout.write(`Arve MCP ${arveVersion}
Usage:
  arve-mcp --base-url https://example.org/arve/
  arve-mcp --remote-url http://localhost:3010/mcp

Environment: ARVE_BASE_URL or ARVE_MCP_URL.
Static mode reads arve-data/current.json from a static site; it is offline and pinned to a release.
Live mode bridges stdio to a running Arve HTTP MCP endpoint; it reads the current published state.
Use exactly one mode. Read-only; no CMS editing.
`);process.exit(0)
}
try{
 if(args.length!==0&&args.length!==2)throw Error('Unknown arguments. Use --help.')
 let baseUrl=process.env.ARVE_BASE_URL
 let remoteUrl=process.env.ARVE_MCP_URL
 if(args.length===2){
  const [flag,value]=args
  if(!value||value.startsWith('--'))throw Error('A URL value is required after '+flag+'.')
  if(flag==='--base-url')baseUrl=value
  else if(flag==='--remote-url')remoteUrl=value
  else throw Error('Unknown option: '+flag+'. Use --help.')
 }
 if(baseUrl&&remoteUrl)throw Error('Use either --base-url or --remote-url, not both.')
 if(remoteUrl){
  await startRemoteProxy(remoteUrl)
 }else if(baseUrl){
  const {provider,baseUrl:resolvedBaseUrl,release}=await staticProvider(baseUrl)
  const server=createHandbookServer(provider,resolvedBaseUrl)
  console.error(`Arve MCP: pinned release ${release}`)
  await server.connect(new StdioServerTransport())
 }else{
  throw Error('Set --base-url/ARVE_BASE_URL for a static site or --remote-url/ARVE_MCP_URL for a live Arve server.')
 }
}catch(error){console.error('Arve MCP:',error instanceof Error?error.message:'Startup failed.');process.exitCode=1}
