import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,writeFile,rm} from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import {execFileSync} from 'node:child_process'

test('portable exports retain their published selection in static page and MCP read models', async () => {
 const dir=await mkdtemp(path.join(os.tmpdir(),'arve-snapshot-module-'))
 try {
  const seed=(slug:string,enabled:boolean)=>({system:{slug,name:slug,home:slug+'-home'},pages:[{slug:slug+'-home',title:slug,pageType:'overview',_status:'published',content:[{blockType:'externalEmbed',url:'https://example.test/demo',title:'Demo',alternativeText:'Alternative',embedState:'enabled'}]}],implementations:[],moduleConfiguration:{published:true,revision:(enabled?'b':'a').repeat(64),modules:[{moduleId:'arve.external-examples',moduleVersion:'0.4.0',moduleApiVersion:1,enabled}]}})
  const file=path.join(dir,'snapshot.json')
  await writeFile(file,JSON.stringify({format:3,capturedAt:new Date().toISOString(),systems:[seed('one',false),seed('two',true)],catalogueCategories:[],authoringSkills:[],media:[]}))
  const code=`const {snapshotData}=await import('./src/docs/snapshot-data.ts'); const result=[]; for(const system of await snapshotData.systems()){result.push({slug:system.slug,state:await snapshotData.moduleState(system),pages:await snapshotData.pages(system)})} console.log(JSON.stringify(result))`
  const result=JSON.parse(execFileSync(process.execPath,['--import','tsx','--input-type=module','-e',code],{cwd:process.cwd(),encoding:'utf8',env:{...process.env,DATABASE_URI:'',ARVE_STATIC_EXPORT:'1',ARVE_STATIC_SNAPSHOT:file}}))
  assert.equal(result[0].state.configurationPublished,true)
  assert.equal(result[0].state.revision,'a'.repeat(64))
  assert.equal(result[0].state.modules.find((m:any)=>m.moduleId==='arve.external-examples').state,'disabled')
  assert.equal(result[0].pages[0].content[0].moduleState,'disabled')
  assert.equal(result[1].state.modules.find((m:any)=>m.moduleId==='arve.external-examples').state,'enabled')
 } finally { await rm(dir,{recursive:true,force:true}) }
})
