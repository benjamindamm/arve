import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile,mkdtemp,writeFile,truncate,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {validateBootstrap,readBootstrapFile} from './lib/bootstrap-format'
const example=JSON.parse(await readFile('docs/deployment/examples/system.json','utf8'))
const changed=(mutate:(v:any)=>void)=>{const value=structuredClone(example);mutate(value);return value}

test('portable example validates without a database or contract dependency',()=>{
  assert.equal(validateBootstrap(example).pages.length,2)
  const result=spawnSync(process.execPath,['--import','tsx','scripts/validate-bootstrap.ts','docs/deployment/examples/system.json'],{encoding:'utf8',env:{...process.env,DATABASE_URI:'postgresql://unreachable:unreachable@127.0.0.1:1/absent',PAYLOAD_SECRET:''}})
  assert.equal(result.status,0,result.stderr)
  assert.equal(JSON.parse(result.stdout).databaseAccess,false)
})
test('the existing full reference export is accepted by the same format validator',async()=>{
  const source=JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8'))
  assert.equal(validateBootstrap(source).pages.length,source.pages.length)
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
    (v:any)=>{v.format=2},(v:any)=>{v.databasePassword='do not accept credentials'},
    (v:any)=>{delete v.pages[0].title},(v:any)=>{v.pages[1].order='first'},
    (v:any)=>{v.pages[1].pageType='invented'},(v:any)=>{v.pages[1].content[0].kind='invented'},
    (v:any)=>{delete v.pages[1].content[0].explanation},(v:any)=>{v.pages[0].content=[{blockType:'unknown'}]},
    (v:any)=>{v.media=[{key:'secret.png'}]},(v:any)=>{v.pages[0].id=27},
    (v:any)=>{v.pages[0].homeTemplate.foundations.primary=123},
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
