import assert from 'node:assert/strict'
import {mkdtemp,readFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {createServer} from 'node:http'
import pg from 'pg'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js'
import {connect} from './bootstrap-handbook'
import {upgradeComponentRelease} from './lib/component-release-migration'
import {componentReleaseOf} from '../src/docs/component-release'
import {prepareTemplate} from './lib/system-template'
import {getDocumentationPage} from '../src/docs/published-documentation'
import {createHandbookServer} from '../src/mcp/server'
import {liveProvider} from '../src/mcp/live-provider'
import {exportMcpData} from './export-mcp-data'
import {staticProvider} from '../packages/arve-mcp/src/static-provider'
const schema='handbook_bootstrap_release_'+Date.now()+'_'+process.pid,uri=process.env.DATABASE_URI!
assert(uri)
const c=new pg.Client({connectionString:uri});await c.connect()
const output=await mkdtemp(path.join(tmpdir(),'arve-component-release-'))
let p:any,http:ReturnType<typeof createServer>|undefined
const expected={version:'2.4.0',libraries:[{library:'Example React',platform:'React',version:'3.2.0'},{library:'Example Angular',platform:'Angular',version:'1.8.0'}]}
async function mcp(provider:typeof liveProvider){
 const server=createHandbookServer(provider,'https://example.org/'),client=new Client({name:'release-reader',version:'1'})
 const [a,b]=InMemoryTransport.createLinkedPair();await server.connect(a);await client.connect(b)
 return {client,close:async()=>{await client.close();await server.close()}}
}
try{
 p=await connect(uri,schema,true)
 const admin=await p.create({collection:'users',data:{email:'release-admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Release A',slug:'release-a'}})
 const b=await p.create({collection:'design-systems',data:{name:'Release B',slug:'release-b'}})
 const page=await p.create({collection:'pages',data:{designSystem:a.id,title:'Release guide',slug:'release-a-guide',pageType:'guide',_status:'published',editorialStatus:'checked',content:[{blockType:'text',blockName:'rule',body:{root:{type:'root',version:1,format:'',indent:0,direction:'ltr',children:[{type:'paragraph',version:1,format:'',indent:0,direction:'ltr',children:[{type:'text',version:1,text:'Published rule.',format:0,detail:0,mode:'normal',style:''}]}]}}}]}})
 const component=await p.create({collection:'pages',data:{designSystem:a.id,title:'Release component',slug:'release-a-control',pageType:'component',component:'control',_status:'published',editorialStatus:'checked'}})
 // Systems without a published start page are not listed publicly.
 await p.update({collection:'design-systems',id:a.id,data:{home:page.id}})
 const pagesBefore=(await c.query(`SELECT row_to_json(p) AS data FROM "${schema}".pages p ORDER BY id`)).rows
 const versionsBefore=(await c.query(`SELECT row_to_json(v) AS data FROM "${schema}"._pages_v v ORDER BY id`)).rows
 await c.query(`DROP TABLE "${schema}".design_systems_component_release_libraries`)
 await c.query(`ALTER TABLE "${schema}".design_systems DROP COLUMN component_release_version`)
 await upgradeComponentRelease(c,{schema})
 assert.equal((await c.query('SELECT 1 FROM information_schema.columns WHERE table_schema=$1 AND table_name=$2 AND column_name=$3',[schema,'design_systems','component_release_version'])).rowCount,0)
 await upgradeComponentRelease(c,{schema,apply:true});await upgradeComponentRelease(c,{schema,apply:true})
 assert.deepEqual((await c.query(`SELECT row_to_json(p) AS data FROM "${schema}".pages p ORDER BY id`)).rows,pagesBefore)
 assert.deepEqual((await c.query(`SELECT row_to_json(v) AS data FROM "${schema}"._pages_v v ORDER BY id`)).rows,versionsBefore)
 assert.equal(componentReleaseOf(await p.findByID({collection:'design-systems',id:a.id})),null)
 const author=await p.create({collection:'users',data:{email:'release-author@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'author'}]}})
 const publisher=await p.create({collection:'users',data:{accountKind:'human',email:'release-publisher@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'publisher'}]}})
 const call=(user:any)=>({user:{...user,collection:'users'},overrideAccess:false})
 await assert.rejects(p.update({collection:'design-systems',id:a.id,data:{componentRelease:expected},...call(author)}))
 await assert.rejects(p.update({collection:'design-systems',id:b.id,data:{componentRelease:expected},...call(publisher)}))
 const changed=await p.update({collection:'design-systems',id:a.id,data:{componentRelease:expected},...call(publisher)})
 assert.deepEqual(componentReleaseOf(changed),expected)
 await p.update({collection:'design-systems',id:b.id,data:{componentRelease:{version:'9.0.0'}},...call(admin)})
 assert.equal(componentReleaseOf(await p.findByID({collection:'design-systems',id:b.id}))?.version,'9.0.0')
 await assert.rejects(p.update({collection:'design-systems',id:a.id,data:{componentRelease:{libraries:[{library:' ',version:'1'}]}},...call(publisher)}))
 const copy=prepareTemplate({format:1,system:{slug:a.slug,home:page.slug,componentRelease:expected},pages:[page],implementations:[],media:[]},'release-copy','Copy')
 assert.equal(componentReleaseOf(copy.systems[0].system),null,'New systems must choose their own release')
 assert.deepEqual((await c.query(`SELECT row_to_json(p) AS data FROM "${schema}".pages p ORDER BY id`)).rows,pagesBefore,'Central metadata must not modify page approvals/content')
 const live=await mcp(liveProvider)
 try{
  const listing=await live.client.callTool({name:'list_design_systems',arguments:{}})
  assert.deepEqual((listing.structuredContent as any).systems.find((s:any)=>s.system===a.slug).componentRelease,expected)
  for(const view of ['compact','full'])for(const tool of ['get_documentation_page','get_component_page']){
   const result=await live.client.callTool({name:tool,arguments:{system:a.slug,view,...(tool==='get_component_page'?{component:'control'}:{section:'guide'})}})
   assert(!result.isError,JSON.stringify(result));assert.deepEqual((result.structuredContent as any).componentRelease,expected)
  }
  const old=(await live.client.callTool({name:'get_documentation_page',arguments:{system:a.slug,section:'guide'}})).structuredContent as any
  await p.update({collection:'design-systems',id:a.id,data:{componentRelease:{...expected,version:'2.5.0'}},...call(publisher)})
  const stale=await live.client.callTool({name:'get_documentation_section',arguments:{system:a.slug,section:'guide',snapshot:old.snapshot,sectionId:old.sections[0].id}})
  assert(stale.isError,'Changed targets must invalidate in-progress page reads')
  await p.update({collection:'design-systems',id:a.id,data:{componentRelease:expected},...call(publisher)})
 }finally{await live.close()}
 await exportMcpData(output)
 http=createServer(async(req,res)=>{
  try{const file=path.resolve(output,'.'+new URL(req.url!,'http://static.test').pathname);assert(file.startsWith(output+path.sep));res.end(await readFile(file))}catch{res.writeHead(404);res.end()}
 })
 await new Promise<void>(r=>http!.listen(0,'127.0.0.1',r));const port=(http.address() as any).port
 const pinned=await staticProvider(`http://127.0.0.1:${port}/`),reader=await mcp(pinned.provider)
 try{
  const list=await reader.client.callTool({name:'list_design_systems',arguments:{}})
  assert.deepEqual((list.structuredContent as any).systems.find((s:any)=>s.system===a.slug).componentRelease,expected)
  for(const view of ['compact','full'])for(const tool of ['get_documentation_page','get_component_page']){
   const result=await reader.client.callTool({name:tool,arguments:{system:a.slug,view,...(tool==='get_component_page'?{component:'control'}:{section:'guide'})}})
   assert(!result.isError,JSON.stringify(result));assert.deepEqual((result.structuredContent as any).componentRelease,expected)
  }
  await p.update({collection:'design-systems',id:a.id,data:{componentRelease:{version:'3.0.0'}},...call(publisher)})
  const frozen=await pinned.provider.getDocumentationPage(a.slug,'guide')
  assert.deepEqual(frozen?.componentRelease,expected,'Existing static exports retain their captured target')
  assert.equal((await getDocumentationPage(a.slug,'guide'))?.componentRelease?.version,'3.0.0')
 }finally{await reader.close()}
 assert.equal(componentReleaseOf(undefined),null)
 assert.equal(componentReleaseOf({componentRelease:{version:' ',libraries:[]}}),null)
 console.log('PASS: additive/idempotent migration, unchanged pages/history, publisher scope, separate systems, copy reset, compact/full live and static MCP, snapshot invalidation and frozen export metadata')
}finally{if(http)await new Promise<void>(r=>http!.close(()=>r()));if(p)await p.destroy();await c.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);await c.end();await rm(output,{recursive:true,force:true})}
process.exit(0)
