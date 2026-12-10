import assert from 'node:assert/strict'
import {parseArgs} from 'node:util'
import {mkdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
import {getPayload} from 'payload'
import config from '../src/payload.config'
import {exportSystem} from './lib/export-system'
import {projectModuleContent} from '../src/modules/content-state'
import {snapshotModuleState} from '../src/modules/publication-state'

const {values}=parseArgs({options:{
  slug:{type:'string'},
  out:{type:'string'},
  state:{type:'string'},
  help:{type:'boolean'},
}})
if(values.help||!values.slug){
  console.log('npm run static:capture -- --slug <system> [--out .runtime/<system>-snapshot.json] [--state published|latest]\nReads the explicit system export and writes a DB-free static snapshot. Existing pages and approvals are not changed.')
  process.exit(0)
}
assert(/^[a-z][a-z0-9-]{0,79}$/.test(values.slug),'Invalid system slug')
const state=values.state??'published'
assert(state==='published'||state==='latest','State must be published or latest')
const out=path.resolve(values.out??`.runtime/${values.slug}-snapshot.json`)
const payload=await getPayload({config})
try{
  const snapshot=await exportSystem(payload,values.slug,state)
  const seed=snapshot.systems[0]
  const {allowedEmbedOrigins, blockedEmbedOrigins}=await import('../src/modules/embed-validation')
  const {resolveExampleBlocks}=await import('../src/modules/example-resolution')
  const blocks=seed.pages.flatMap((page:any)=>page.content??[])
  const [allowed, blocked]=await Promise.all([allowedEmbedOrigins(payload), blockedEmbedOrigins(payload)])
  let packages:any[]=[]
  if(blocks.some((block:any)=>block.blockType==='extensionExample')){
    try{const {loadPackagesFromEnv}=await import('../src/modules/package-intake');packages=await loadPackagesFromEnv()}catch{packages=[]}
  }
  // Resolution is pinned at capture time: the static site reflects the export moment, not the live allowlist.
  seed.pages=resolveExampleBlocks(projectModuleContent(seed.pages,snapshotModuleState(seed)),{allowed,blocked,packages})
  await mkdir(path.dirname(out),{recursive:true})
  await writeFile(out,JSON.stringify(snapshot,null,2)+'\n')
  const exampleBlocks=blocks.filter((block:any)=>block.blockType==='extensionExample'||block.blockType==='externalEmbed').length
  console.log(JSON.stringify({out,state,pages:seed.pages.length,assetPages:seed.pages.filter((page:any)=>page.contractAssets).length,exampleBlocks,capturedAt:snapshot.capturedAt}))
}finally{
  await payload.destroy()
}
process.exit(0)
