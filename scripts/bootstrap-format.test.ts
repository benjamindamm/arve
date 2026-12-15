import {test} from 'node:test'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {readFile,mkdtemp,writeFile,truncate,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {validateBootstrap,readBootstrapFile} from './lib/bootstrap-format'
import {loadPackages,resolvePackageBinding} from '../src/modules/package-intake'
import {validateProps} from '../src/modules/packages'
const example=JSON.parse(await readFile('docs/deployment/examples/system-v1.json','utf8'))
const current=JSON.parse(await readFile('docs/deployment/examples/system.json','utf8'))
const changed=(mutate:(v:any)=>void)=>{const value=structuredClone(example);mutate(value);return value}

test('portable example validates without a database or contract dependency',()=>{
  assert.equal((validateBootstrap(example) as any).pages.length,2)
  const result=spawnSync(process.execPath,['--import','tsx','scripts/validate-bootstrap.ts','docs/deployment/examples/system.json'],{encoding:'utf8',env:{...process.env,DATABASE_URI:'postgresql://unreachable:unreachable@127.0.0.1:1/absent',PAYLOAD_SECRET:''}})
  assert.equal(result.status,0,result.stderr)
  assert.equal(JSON.parse(result.stdout).databaseAccess,false)
})
test('the current format 3 example and the full reference export validate',async()=>{
  const example3=validateBootstrap(current) as any
  assert.equal(example3.format,3)
  assert.equal(example3.systems[0].pages.length,current.systems[0].pages.length)

  const source=JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8'))
  const exported=validateBootstrap(source) as any
  assert.equal(exported.format,3)
  assert.equal(exported.systems.reduce((sum:number,seed:any)=>sum+seed.pages.length,0),source.systems.reduce((sum:number,seed:any)=>sum+seed.pages.length,0))
})
test('shadcn reference retains its published pages and resolvable example bindings', async () => {
  const snapshot = JSON.parse(await readFile('scripts/content/handbook-snapshot.json', 'utf8'))
  const {pages} = snapshot.systems.find((seed: any) => seed.system.slug === 'shadcn')
  const packages = await loadPackages('extension-packages')
  const compose = await readFile('compose.shadcn.yaml', 'utf8')
  assert.equal(pages.length, 119)
  let examples = 0
  let embeds = 0
  for (const page of pages) {
    assert.equal(page._status, 'published', page.slug)
    for (const block of page.content) {
      if (block.blockType === 'externalEmbed') {
        assert.equal(new URL(block.url).origin, 'http://127.0.0.1:3031', page.slug)
        embeds++
      }
      if (block.blockType !== 'extensionExample') continue
      const label = `${page.slug}: ${block.packageId}@${block.packageVersion}/${block.entryId}`
      assert.ok(compose.includes(`./extension-packages/${block.packageId}:/app/extension-packages/${block.packageId}:ro`), label)
      const {entry} = resolvePackageBinding(packages, block)
      assert.ok(entry, label)
      assert.equal(entry.propsSchemaVersion, block.propsSchemaVersion, label)
      assert.ok(['http://127.0.0.1:3022', 'http://127.0.0.1:3031'].includes(new URL(entry.renderUrl).origin), label)
      validateProps(entry.propsSchema, block.props ?? {})
      examples++
    }
  }
  assert.equal(examples, 208)
  assert.equal(embeds, 3)
})
test('file reader rejects broken JSON, directories and oversized files before reading content',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'arve-format-test-')),file=join(dir,'input.json')
  try{
    await writeFile(file,'{broken');await assert.rejects(readBootstrapFile(file),/JSON syntax/)
    await assert.rejects(readBootstrapFile(dir),/regular file/)
    await truncate(file,25*1024*1024+1);await assert.rejects(readBootstrapFile(file),/25 MiB/)
  }finally{await rm(dir,{recursive:true,force:true})}
})
test('reject versions, unknown fields, missing required data and unsupported content before import',()=>{
  for(const mutate of [
    (v:any)=>{v.databasePassword='do not accept credentials'},
    (v:any)=>{delete v.pages[0].title},(v:any)=>{v.pages[1].order='first'},
    (v:any)=>{v.pages[1].pageType='invented'},(v:any)=>{v.pages[1].content[0].kind='invented'},
    (v:any)=>{delete v.pages[1].content[0].explanation},(v:any)=>{v.pages[0].content=[{blockType:'unknown'}]},
    (v:any)=>{v.media=[{key:'secret.png'}]},(v:any)=>{v.pages[0].id=27},
    (v:any)=>{v.pages[0].homeTemplate.foundations.primary=123},
  ])assert.throws(()=>validateBootstrap(changed(mutate)))
})
test('format 2 carries a bounded module configuration; format 1 stays readable',()=>{
  const v2=changed(v=>{v.format=2;v.moduleConfiguration={published:false,revision:null,modules:[]}})
  assert.equal(validateBootstrap(v2).format,2)
  const published=changed(v=>{v.format=2;v.moduleConfiguration={published:true,revision:'a'.repeat(64),modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:true}]}})
  assert.equal((validateBootstrap(published) as any).moduleConfiguration.modules.length,1)
  for(const mutate of [
    (v:any)=>{v.format=2},
    (v:any)=>{v.format=2;v.moduleConfiguration={published:true,revision:null,modules:[]}},
    (v:any)=>{v.format=2;v.moduleConfiguration={published:false,revision:'a'.repeat(64),modules:[]}},
    (v:any)=>{v.format=2;v.moduleConfiguration={published:false,revision:null,modules:[{moduleId:'Bad ID',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:true}]}},
    (v:any)=>{v.format=2;v.moduleConfiguration={published:false,revision:null,modules:[{moduleId:'arve.a',moduleVersion:'latest',moduleApiVersion:1,enabled:true}]}},
    (v:any)=>{v.format=2;v.moduleConfiguration={published:false,revision:null,modules:[{moduleId:'arve.a',moduleVersion:'1.0.0',moduleApiVersion:1,enabled:true},{moduleId:'arve.a',moduleVersion:'1.0.0',moduleApiVersion:1,enabled:true}]}},
    (v:any)=>{v.format=2;v.moduleConfiguration={published:false,revision:null,modules:[],unexpected:true}},
  ])assert.throws(()=>validateBootstrap(changed(mutate)))
})
test('reject dangling or cyclic relations, duplicate identities and unsafe source URLs',()=>{
  for(const mutate of [
    (v:any)=>{v.system.home='missing'},(v:any)=>{v.pages[1].parent='missing'},
    (v:any)=>{v.pages[0].parent=v.pages[1].slug},(v:any)=>{v.pages.push(v.pages[0])},
    (v:any)=>{v.pages[1].externalLinks[0].url='javascript:alert(1)'},
    (v:any)=>{v.pages[1].externalLinks[0].url='https://user:secret@example.org/'},
    (v:any)=>{v.pages[0].contract={library:'not-installed',component:'button',revision:'0'.repeat(64)}},
    (v:any)=>{v.pages[1].system='another-system'},
    (v:any)=>{v.implementations=[{name:'Invalid',componentPage:v.pages[1].slug,platform:'web',releaseStatus:'draft'}]},
  ])assert.throws(()=>validateBootstrap(changed(mutate)))
})
test('reject malformed rich text and unmapped upload/document references',()=>{
  const body={root:{type:'root',version:1,children:[{type:'paragraph',version:1,children:[{type:'text',version:1,text:'Readable text'}]}]}}
  const valid=changed(v=>{v.pages[0].content=[{blockType:'text',body}]})
  assert.doesNotThrow(()=>validateBootstrap(valid))
  for(const mutate of [
    (v:any)=>{v.pages[0].content[0].body.root.children='wrong'},
    (v:any)=>{v.pages[0].content[0].body.root.children[0].children[0].text=4},
    (v:any)=>{v.pages[0].content[0].body.root.children[0]={type:'relationship',version:1,value:32}},
    (v:any)=>{v.pages[0].content[0].body.root.children[0]={type:'link',version:1,fields:{url:'javascript:alert(1)'},children:[]}},
  ]){const value=structuredClone(valid);mutate(value);assert.throws(()=>validateBootstrap(value))}
})
test('portable color blocks reject unsafe colors, missing rows and invalid targets',()=>{
  const blocks=[{blockType:'colorPalette',title:'Palette',colors:[{name:'Tinte',value:'#123456'}]},
    {blockType:'contrastComparison',title:'Textpaare',pairs:[{label:'Text',preview:'text',foregroundName:'Tinte',foreground:'#123456',backgroundName:'Papier',background:'#FFFFFF',target:4.5}]}]
  assert.doesNotThrow(()=>validateBootstrap(changed(v=>{v.pages[0].content=blocks})))
  for(const mutate of [
    (v:any)=>{v.pages[0].content[0].colors[0].value='red'},
    (v:any)=>{v.pages[0].content[0].colors[0].value='#00000080'},
    (v:any)=>{v.pages[0].content[0].colors=[]},
    (v:any)=>{v.pages[0].content[1].pairs[0].background='url(https://example.org)'},
    (v:any)=>{v.pages[0].content[1].pairs[0].target=22},
    (v:any)=>{v.pages[0].content[1].pairs[0].preview='invented'},
  ]){const value=changed(v=>{v.pages[0].content=structuredClone(blocks)});mutate(value);assert.throws(()=>validateBootstrap(value))}
})
test('portable typography and spacing retain units and reject invalid recipes',()=>{
  const blocks=[{blockType:'typographySpecimen',title:'Text',fontFamily:'system-ui, sans-serif',mode:'comparison',samples:[{role:'Lesetext',sample:'Eigene Worte',sizeRem:1,lineHeight:1.5,weight:400,letterSpacingEm:0}]},
    {blockType:'spacingScale',title:'Skala',steps:[{name:'Eng',valueRem:.25}]},
    {blockType:'spacingExample',title:'Gruppen',paddingRem:1,labelGapRem:.5,helpGapRem:.25,groupGapRem:1.5,outerGapRem:2,groups:[{label:'A',value:'B'},{label:'C',value:'D'}]}]
  assert.doesNotThrow(()=>validateBootstrap(changed(v=>{v.pages[0].content=blocks})))
  for(const mutate of [
    (v:any)=>{v.pages[0].content[0].fontFamily='url(https://example.org/font)'},
    (v:any)=>{v.pages[0].content[0].samples[0].sizeRem=-1},
    (v:any)=>{delete v.pages[0].content[0].samples[0].letterSpacingEm},
    (v:any)=>{v.pages[0].content[1].steps[0].valueRem=200},
    (v:any)=>{v.pages[0].content[2].groups.pop()},
    (v:any)=>{v.pages[0].content[2].groupGapRem=-1},
  ]){const value=changed(v=>{v.pages[0].content=structuredClone(blocks)});mutate(value);assert.throws(()=>validateBootstrap(value))}
})
test('portable layout validation checks relationships as well as individual fields',()=>{
  const block={blockType:'layoutSpecimen',title:'Regions',arrangement:'main-sidebar',containerMaxRem:75,gapRem:3,mainMinRem:35,sidebarRem:20,breakpointRem:58,narrowGapRem:2,regions:[{role:'main',label:'Task',content:'Own content'},{role:'aside',label:'Context',content:'Own context'}]}
  assert.doesNotThrow(()=>validateBootstrap(changed(v=>{v.pages[0].content=[block]})))
  for(const alter of [
    (b:any)=>{b.breakpointRem=57},(b:any)=>{b.regions.reverse()},(b:any)=>{delete b.sidebarRem},
    (b:any)=>{b.regions.push({role:'main',label:'Second',content:'Duplicate'})},(b:any)=>{b.gapRem=-1},
    (b:any)=>{b.arrangement='grid';b.columns=4.5},
  ]){const value=changed(v=>{v.pages[0].content=[structuredClone(block)]});alter(value.pages[0].content[0]);assert.throws(()=>validateBootstrap(value))}
})

test('portable component probes reject mixed axes, missing reasons and unsafe colors',()=>{
 const block={blockType:'componentSpecimen',title:'Field',kind:'input',axis:'states',recipe:{minHeightRem:2.75,paddingXRem:.75,paddingYRem:.5,radiusRem:.375,fontSizeRem:1,maxWidthRem:36,ringWidthPx:3,ringOffsetPx:2,background:'#FFFFFF',foreground:'#24342F',border:'#66786F',focus:'#6336B3',error:'#A82F32',hoverBorder:'#24342F'},samples:[{title:'Unavailable',variant:'Regular',state:'disabled',label:'Name',reason:'Select a type first.'}]}
 assert.doesNotThrow(()=>validateBootstrap(changed(v=>{v.pages[0].content=[block]})))
 for(const alter of [(b:any)=>{b.samples[0].reason=''},(b:any)=>{b.recipe.focus='url(https://example.org)'},(b:any)=>{b.samples.push({...b.samples[0],variant:'Other'})},(b:any)=>{b.samples[0].state='invalid';delete b.samples[0].error}]){
  const value=changed(v=>{v.pages[0].content=[structuredClone(block)]});alter(value.pages[0].content[0]);assert.throws(()=>validateBootstrap(value))
 }
})

test('format 3 accepts published database skills with revision and status', async () => {
  const source = JSON.parse(await readFile('scripts/content/handbook-snapshot.json', 'utf8'))
  const content = '# Skill\n'
  const sha = createHash('sha256').update(content).digest('hex')
  const value = {...structuredClone(source), authoringSkills: [{skillId: 'custom.check', title: 'Check', description: '', scope: 'global', status: 'published', baseSkillId: null, revision: 'a'.repeat(64), files: [{path: 'SKILL.md', content, sha256: sha}]}]}
  assert.doesNotThrow(() => validateBootstrap(value))
})
