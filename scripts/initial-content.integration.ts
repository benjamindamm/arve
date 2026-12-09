/** Disposable databases only; exercises the same production startup as Docker. */
import assert from 'node:assert/strict'
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import pg from 'pg'

const uri=process.env.DATABASE_URI;assert(uri,'DATABASE_URI required for isolated integration test')
const admin=new pg.Client({connectionString:uri});await admin.connect()
const directory=await mkdtemp(join(tmpdir(),'arve-bootstrap-json-'))
const file=join(directory,'system.json')
const example=JSON.parse(await readFile('docs/deployment/examples/system.json','utf8'))
const {singleSystem}=await import('./lib/bootstrap-format')
const seed=singleSystem(example)
// Exercise portable nested color rows through real initial import and export.
const componentSample={blockType:'componentSpecimen',title:'Own field',kind:'input',axis:'states',recipe:{minHeightRem:2.75,paddingXRem:.75,paddingYRem:.5,radiusRem:.375,fontSizeRem:1,maxWidthRem:36,ringWidthPx:3,ringOffsetPx:2,background:'#FFFFFF',foreground:'#24342F',border:'#66786F',focus:'#6336B3',error:'#A82F32',hoverBorder:'#24342F'},samples:[{title:'Error',variant:'Regular',state:'invalid-focus',label:'Name',error:'Enter a name.'},{title:'Unavailable',variant:'Regular',state:'disabled',label:'Name',reason:'Select a type first.'}]}
seed.pages[1].content.push(
  componentSample,
  {blockType:'colorPalette',title:'Imported colors',colors:[{name:'Ink',value:'#123456',token:'text.strong'}]},
  {blockType:'contrastComparison',title:'Imported pairs',pairs:[{label:'Reading',preview:'text',foregroundName:'Ink',foreground:'#123456',backgroundName:'Paper',background:'#FFFFFF',target:4.5}]},
  {blockType:'typographySpecimen',title:'Imported text',fontFamily:'system-ui, sans-serif',mode:'comparison',samples:[{role:'Body',sample:'Own text',sizeRem:1,lineHeight:1.5,weight:400,letterSpacingEm:0}]},
  {blockType:'spacingScale',title:'Imported scale',steps:[{name:'Close',valueRem:.25}]},
  {blockType:'spacingExample',title:'Imported spacing',paddingRem:1,labelGapRem:.5,helpGapRem:.25,groupGapRem:1.5,outerGapRem:2,groups:[{label:'First',value:'One'},{label:'Second',value:'Two'}]},
  {blockType:'layoutSpecimen',title:'Imported layout',arrangement:'main-sidebar',containerMaxRem:75,gapRem:3,mainMinRem:35,sidebarRem:20,breakpointRem:58,narrowGapRem:2,regions:[{role:'main',label:'Task',content:'Own task'},{role:'aside',label:'Context',content:'Own context'}]},
)
// Imported source approval must never become a new system's approval.
seed.pages[0]._status='published';seed.pages[0].editorialStatus='checked'
const databases:string[]=[]
const write=(value:unknown)=>writeFile(file,JSON.stringify(value))
async function database(){
  const name='handbook_bootstrap_json_'+Date.now()+'_'+databases.length+'_'+process.pid
  await admin.query('CREATE DATABASE "'+name+'"');databases.push(name)
  const target=new URL(uri!);target.pathname='/'+name
  const db=new pg.Client({connectionString:target.toString()});await db.connect()
  return {uri:target.toString(),db}
}
function run(target:string,code?:string){
  return spawnSync(process.execPath,['--import','tsx',...(code?['--input-type=module','-e',code]:['scripts/setup-reference.ts'])],{encoding:'utf8',timeout:60000,env:{...process.env,NODE_ENV:'production',DATABASE_URI:target,ARVE_BOOTSTRAP_REFERENCE:'0',ARVE_BOOTSTRAP_FILE:file}})
}
const ok=(result:ReturnType<typeof run>)=>assert.equal(result.status,0,result.stdout+result.stderr)
const content=async(db:pg.Client)=>(await db.query('SELECT row_to_json(p) AS page FROM pages p ORDER BY id')).rows
try{
  const target=await database()
  try{
    await write({...example,format:2})
    const invalid=run(target.uri);assert.notEqual(invalid.status,0);assert.match(invalid.stderr,/Unsupported format|Invalid input/)
    assert.equal((await target.db.query("SELECT count(*) FROM pg_tables WHERE schemaname='public'")).rows[0].count,'0','Invalid format must not create any schema')
    const offline=run('postgresql://invalid:invalid@127.0.0.1:1/absent');assert.match(offline.stderr,/Unsupported format|Invalid input/,'Format must be checked before attempting to connect')
    await write(example)
    ok(run(target.uri))
    const inspect=run(target.uri,'import {connect} from "./scripts/bootstrap-handbook.ts"; const p=await connect(process.env.DATABASE_URI);try{const pages=(await p.find({collection:"pages",draft:true,depth:0,pagination:false})).docs; console.log(JSON.stringify({testPages:pages})); const child=pages.find(p=>p.slug==="mein-system-farben");await p.update({collection:"pages",id:child.id,draft:true,data:{summary:"Editorial change survives restart"}})}finally{await p.destroy()}process.exit(0)')
    ok(inspect)
    const pages=JSON.parse(inspect.stdout.split('\n').find(line=>line.startsWith('{"testPages":'))!).testPages
    assert.equal(pages.length,2);assert(pages.every((p:any)=>p._status==='draft'&&p.editorialStatus==='draft'))
    const home=pages.find((p:any)=>p.slug===seed.system.home),child=pages.find((p:any)=>p.slug==='mein-system-farben')
    assert.equal(child.parent,home.id)
    assert.equal(child.externalLinks[0].url,seed.pages[1].externalLinks[0].url)
    assert.equal((await target.db.query('SELECT home_id FROM design_systems WHERE slug=$1',[seed.system.slug])).rows[0].home_id,home.id)
    assert.equal((await target.db.query('SELECT count(*) FROM public.arve_bootstrap_imports')).rows[0].count,'1')
    const before=await content(target.db)
    const versions=(await target.db.query('SELECT * FROM _pages_v ORDER BY id')).rows
    const restart=run(target.uri);ok(restart);assert.match(restart.stdout,/preserved/)
    assert.deepEqual(await content(target.db),before)
    assert.deepEqual((await target.db.query('SELECT * FROM _pages_v ORDER BY id')).rows,versions)
    const changed=structuredClone(example);singleSystem(changed).system.name='Should not replace the name';singleSystem(changed).pages[1].title='Should not replace the title'
    await write(changed);const newer=run(target.uri);ok(newer);assert.match(newer.stdout,/"sourceChanged":true/)
    assert.deepEqual(await content(target.db),before)
    assert.deepEqual((await target.db.query('SELECT * FROM _pages_v ORDER BY id')).rows,versions)
    assert.equal((await target.db.query('SELECT name FROM design_systems WHERE slug=$1',[seed.system.slug])).rows[0].name,seed.system.name)

    // Export the actual edited system, then restore it into another empty database.
    const exported=join(directory,'exported.json'),exportAgain=join(directory,'restored.json')
    const exportFrom=(uri:string,out:string,state='latest')=>spawnSync(process.execPath,['--import','tsx','scripts/export-system.ts','--system',seed.system.slug,'--out',out,'--state',state],{encoding:'utf8',timeout:60000,env:{...process.env,NODE_ENV:'production',DATABASE_URI:uri}})
    ok(exportFrom(target.uri,exported))
    const sourceJSON=JSON.parse(await readFile(exported,'utf8'))
    assert.equal(singleSystem(sourceJSON).pages.find((p:any)=>p.slug==='mein-system-farben').summary,'Editorial change survives restart')
    assert.equal(singleSystem(sourceJSON).pages.find((p:any)=>p.slug==='mein-system-farben').parent,seed.system.home)
    const originalBytes=await readFile(exported)
    assert.notEqual(exportFrom(target.uri,exported).status,0,'Existing export files must not be overwritten')
    assert.deepEqual(await readFile(exported),originalBytes)
    assert.notEqual(exportFrom(target.uri,join(directory,'published.json'),'published').status,0,'A draft-only system has no published snapshot')
    assert.deepEqual(await content(target.db),before,'Export must not change source pages')
    assert.deepEqual((await target.db.query('SELECT * FROM _pages_v ORDER BY id')).rows,versions,'Export must not create or update versions')
    const restored=await database()
    try{
      await writeFile(file,originalBytes);ok(run(restored.uri))
      ok(exportFrom(restored.uri,exportAgain))
      const restoredJSON=JSON.parse(await readFile(exportAgain,'utf8'))
      delete sourceJSON.capturedAt;delete restoredJSON.capturedAt
      assert.deepEqual(restoredJSON,sourceJSON,'Round trip must retain content, templates, sources and slug relationships')
    }finally{await restored.db.end()}

    await target.db.query('DELETE FROM public.arve_bootstrap_imports')
    const collision=run(target.uri);assert.notEqual(collision.status,0);assert.match(collision.stderr,/already exists/)
    assert.deepEqual(await content(target.db),before)
  }finally{await target.db.end()}

  // Inject failure at receipt insertion, after the system and all pages were written.
  const rollback=await database()
  try{
    await write(example)
    ok(run(rollback.uri,'import {connect} from "./scripts/bootstrap-handbook.ts"; const p=await connect(process.env.DATABASE_URI,undefined,true);await p.destroy();process.exit(0)'))
    await rollback.db.query('CREATE TABLE public.arve_bootstrap_imports (system_slug text PRIMARY KEY, system_id integer NOT NULL, source_sha256 text NOT NULL, page_count integer CHECK(page_count < 0), imported_at timestamptz DEFAULT now())')
    assert.notEqual(run(rollback.uri).status,0)
    for(const table of ['pages','design_systems','arve_bootstrap_imports'])assert.equal((await rollback.db.query(`SELECT count(*) FROM public.${table}`)).rows[0].count,'0','Failure must roll back '+table)
    await rollback.db.query('DROP TABLE public.arve_bootstrap_imports')
    ok(run(rollback.uri))
    assert.equal((await rollback.db.query('SELECT count(*) FROM pages')).rows[0].count,'2')
  }finally{await rollback.db.end()}
  console.log('PASS: JSON prevalidation, empty production database, draft relationships, atomic receipt, restart preservation, read-only system export and full round trip, output overwrite protection, target collision rejection, rollback and retry.')
}finally{
  for(const name of databases)await admin.query('DROP DATABASE IF EXISTS "'+name+'" WITH (FORCE)')
  await admin.end();await rm(directory,{recursive:true,force:true})
}
