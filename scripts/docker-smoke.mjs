import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {randomBytes} from 'node:crypto'
import {mkdir,copyFile,rm} from 'node:fs/promises'
import path from 'node:path'
import {setTimeout as delay} from 'node:timers/promises'

const image=process.argv[2]
assert(image,'Usage: node scripts/docker-smoke.mjs IMAGE')
const id=`arve-smoke-${Date.now()}-${process.pid}`,db=id+'-db',app=id+'-app',media=id+'-media'
const directory=path.resolve('.runtime',id),password=randomBytes(24).toString('hex')
function docker(...args){return execFileSync('docker',args,{encoding:'utf8',maxBuffer:16*1024*1024,timeout:180_000}).trim()}
function sql(query){return docker('exec',db,'psql','-U','arve','-d','arve','-At','-c',query)}
async function until(check,label,timeout=600_000){
 const deadline=Date.now()+timeout;let last
 while(Date.now()<deadline){try{const value=await check();if(value)return value}catch(error){last=error}await delay(1000)}
 throw Error(`${label} timed out${last?': '+last.message:''}`)
}
try{
 await mkdir(directory,{recursive:true});await copyFile('docs/deployment/examples/system.json',path.join(directory,'system.json'))
 docker('network','create',id);docker('volume','create',media)
 docker('run','-d','--name',db,'--network',id,'-e','POSTGRES_USER=arve','-e','POSTGRES_DB=arve','-e',`POSTGRES_PASSWORD=${password}`,'postgres:16-alpine')
 await until(()=>{docker('exec',db,'pg_isready','-U','arve','-d','arve');return true},'PostgreSQL',60_000)
 docker('run','--rm','--entrypoint','node','--mount',`type=bind,src=${directory},dst=/bootstrap,readonly`,image,'--import','tsx','scripts/validate-bootstrap.ts','/bootstrap/system.json')
 docker('run','-d','--name',app,'--network',id,'-p','127.0.0.1::3010','-e',`PAYLOAD_SECRET=${randomBytes(32).toString('hex')}`,'-e',`DATABASE_URI=postgresql://arve:${password}@${db}:5432/arve`,'-e','ARVE_BOOTSTRAP_REFERENCE=1','-e','ARVE_BOOTSTRAP_FILE=/bootstrap/system.json','--mount',`type=bind,src=${directory},dst=/bootstrap,readonly`,'-v',`${media}:/app/media`,image)
 let address='http://'+docker('port',app,'3010/tcp').split('\n')[0]
 async function portal(){const r=await fetch(address,{signal:AbortSignal.timeout(10_000)});return r.ok&&(await r.text()).includes('Arve')}
 await until(portal,'Arve first start')
 assert.equal(docker('exec',app,'id','-u'),'1000','Image must run as node, not root')
 assert.equal(sql('SELECT count(*) FROM design_systems'),'2','Reference and JSON system must be imported')
 const pages=sql('SELECT count(*) FROM pages');assert(Number(pages)>=120,'Complete reference and JSON pages expected')
 for(const route of ['/admin','/systems/shadcn']){const response=await fetch(address+route);assert(response.ok,route+' must be available')}
 const mcp=`import assert from 'node:assert/strict';import{Client}from'@modelcontextprotocol/sdk/client/index.js';import{StreamableHTTPClientTransport}from'@modelcontextprotocol/sdk/client/streamableHttp.js';const client=new Client({name:'container-smoke',version:'1'});await client.connect(new StreamableHTTPClientTransport(new URL('http://127.0.0.1:3010/mcp')));try{const systems=await client.callTool({name:'list_design_systems',arguments:{}});assert(!systems.isError);assert(JSON.stringify(systems).includes('shadcn'));const tree=await client.callTool({name:'list_documentation_tree',arguments:{system:'shadcn'}});assert(!tree.isError);assert(JSON.stringify(tree).includes('Grundlagen'));console.log('MCP reads reference and hierarchy')}finally{await client.close()}`
 docker('exec',app,'node','--input-type=module','-e',mcp)
 // Deliberately change only this disposable installation before its second start.
 sql("UPDATE pages SET title='Restart sentinel' WHERE slug='mein-system-farben'")
 docker('exec',app,'node','-e',"require('fs').writeFileSync('/app/media/restart-sentinel.txt','retained')")
 docker('restart',app);address='http://'+docker('port',app,'3010/tcp').split('\n')[0];await until(portal,'Arve restart')
 assert.equal(sql('SELECT count(*) FROM pages'),pages,'Restart must not duplicate pages')
 assert.equal(sql("SELECT title FROM pages WHERE slug='mein-system-farben'"),'Restart sentinel','Restart must preserve existing content')
 assert.equal(docker('exec',app,'node','-e',"process.stdout.write(require('fs').readFileSync('/app/media/restart-sentinel.txt','utf8'))"),'retained')
 console.log(JSON.stringify({status:'PASS',image,reference:true,jsonImport:true,nonRoot:true,portal:true,admin:true,mcp:true,restartPreservesContent:true,mediaVolume:true,pages:Number(pages)}))
}catch(error){
 try{console.error(docker('logs','--tail','60',app).replaceAll(password,'[redacted]'))}catch{}
 throw error
}finally{
 for(const name of [app,db])try{docker('rm','-f',name)}catch{}
 try{docker('volume','rm',media)}catch{}
 try{docker('network','rm',id)}catch{}
 await rm(directory,{recursive:true,force:true})
}
