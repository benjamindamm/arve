import assert from 'node:assert/strict'
import { readFile, realpath } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createHash } from 'node:crypto'
import handbookSnapshotData from './content/handbook-snapshot.json'
import {shadcnSeed} from './lib/snapshot-seeds'
import {pageStructures} from '../src/docs/page-structure'
const snapshot: any = handbookSnapshotData
const shadcnPages=shadcnSeed(snapshot).pages

// Intentionally checks only explicitly documented reference pages, not all 69
// source-reference stubs. Add an alignment document to review another component.
const filename = process.argv.find(arg=>arg.endsWith('contract-alignment.json')) ?? 'docs/handbook/component-template/contract-alignment.json'
const alignment = JSON.parse(await readFile(filename,'utf8'))
const root=process.cwd()
assert(/^[a-z][a-z0-9-]*$/.test(alignment.library))
assert(/^[a-z][a-z0-9-]*$/.test(alignment.component))
assert(/^[a-f0-9]{64}$/.test(alignment.revision))
const page=shadcnPages.find((page: any)=>page.component===alignment.component)
assert(page?.contract && page.contract.library===alignment.library && page.contract.revision===alignment.revision,'Published snapshot is bound to a different contract')
const structure=pageStructures.find(candidate=>candidate.key==='component')!
const values=(page.template?.component??{}) as Record<string,unknown>
for(const section of structure.sections)assert(typeof values[section.key]==='string'&&String(values[section.key]).trim().length>0,section.key+': canonical text required')
const sectionKeys=new Set(structure.sections.map(section=>section.key))
const sources=new Map<string,Buffer>()
const applicationSources=new Set([
  'src/docs/component-comparison-data.ts',
  'src/docs/component-comparisons.tsx',
  'src/docs/component-comparisons-contract.css',
  `src/demos/${alignment.library}/${alignment.component}.tsx`,
].map(file=>path.resolve(root,file)))
for(const source of alignment.sources) {
  assert(typeof source.path==='string'&&!source.path.includes('\\')&&!source.path.split('/').some((part:string)=>part==='..'),'Unsafe evidence path')
  const target=await realpath(path.resolve(root,source.path))
  const packagePrefix=path.resolve(root,'src/contracts/libraries',alignment.library,alignment.revision,'package')+path.sep
  assert(target.startsWith(packagePrefix)||applicationSources.has(target),'Evidence outside selected export or documented application files')
  const bytes=await readFile(target)
  assert.equal(createHash('sha256').update(bytes).digest('hex'),source.sha256,source.path)
  assert(!sources.has(source.path),'Duplicate source')
  sources.set(source.path,bytes)
}
const ids=new Set<string>()
for(const claim of alignment.claims) {
  assert(claim.id&&!ids.has(claim.id),'Unique claim ID required');ids.add(claim.id)
  assert(sectionKeys.has(claim.blockName),'Unknown content section: '+claim.blockName)
  assert(['contract','editorial','demo'].includes(claim.kind),'Unknown claim kind')
  assert(claim.statement?.trim(),'Claim statement required')
  if(claim.kind!=='editorial')assert(claim.evidence?.length,'Source evidence required: '+claim.id)
  for(const reference of claim.evidence??[]) {
    const bytes=sources.get(reference.path);assert(bytes,'Undeclared source: '+reference.path)
    if(reference.pointer!==undefined) {
      assert(reference.pointer===''||reference.pointer.startsWith('/'),'Expected RFC6901 pointer')
      let value=JSON.parse(bytes.toString('utf8'))
      for(const key of reference.pointer===''?[]:reference.pointer.slice(1).split('/').map((key:string)=>key.replaceAll('~1','/').replaceAll('~0','~'))) {
        assert(value!=null&&Object.hasOwn(value,key),'Missing pointer '+reference.pointer);value=value[key]
      }
      if('expected' in reference)assert.deepEqual(value,reference.expected,claim.id)
    }
    if(reference.snippet!==undefined)assert(bytes.toString('utf8').includes(reference.snippet),'Missing source snippet: '+claim.id)
    assert(reference.pointer!==undefined||reference.snippet!==undefined,'Evidence needs a precise pointer or snippet')
  }
}
assert(alignment.claims.length>0)
for(const key of sectionKeys)assert(alignment.claims.some((claim:{blockName:string})=>claim.blockName===key),'No documented claim review: '+key)
if(alignment.requiredBlocks)assert.deepEqual(alignment.requiredBlocks,structure.sections.map(section=>section.key),'Template definitions disagree')
console.log(JSON.stringify({status:'PASS',scope:'editorial structure and source references',component:alignment.component,revision:alignment.revision,sections:sectionKeys.size,sources:sources.size,claims:ids.size,snapshotChecked:!process.argv.includes('--source-only')}))
