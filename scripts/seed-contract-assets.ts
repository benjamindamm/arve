import assert from 'node:assert/strict'
import {parseArgs} from 'node:util'
import {lstat,readdir,readFile} from 'node:fs/promises'
import path from 'node:path'
import {getPayload} from 'payload'
import config from '../src/payload.config'
import {buildAssetSet,type AssetFileInput} from '../src/contracts/page-assets'

const {values}=parseArgs({options:{
  page:{type:'string'},
  library:{type:'string'},
  revision:{type:'string'},
  component:{type:'string'},
  link:{type:'boolean'},
  note:{type:'string'},
  help:{type:'boolean'},
}})
if(values.help||!values.page){
  console.log('ARVE_SEED_CONTRACT_ASSETS=1 npm run contracts:seed-reference-assets -- --page <id> --library shadcn --revision <64-hex> --component <slug> [--link] [--note "..."]\nReads only the installed library component. Without --link the page stays unchanged; with --link the draft page is updated. Never modifies reference pages or the contract registry.')
  process.exit(0)
}
assert(process.env.ARVE_SEED_CONTRACT_ASSETS==='1','Set ARVE_SEED_CONTRACT_ASSETS=1 for an explicit demo/test seed')
assert(/^\d+$/.test(values.page),'Explicit numeric page id required')
const library=values.library??'shadcn',revision=values.revision,component=values.component
assert(/^[a-z][a-z0-9-]*$/.test(library),'Invalid library slug')
assert(revision&&/^[a-f0-9]{64}$/.test(revision),'Exact 64-hex library revision required')
assert(component&&/^[a-z][a-z0-9-]*$/.test(component),'Invalid component slug')
const root=path.resolve('src/contracts/libraries',library,revision,'package/library/components',component)

async function collect(directory:string,relative=''):Promise<AssetFileInput[]>{
  const files:AssetFileInput[]=[]
  for(const entry of await readdir(path.join(directory,relative),{withFileTypes:true})){
    const name=path.posix.join(relative,entry.name)
    if(entry.isSymbolicLink())throw new Error('Symlinks are not allowed: '+name)
    if(entry.isDirectory())files.push(...await collect(directory,name))
    else if(entry.isFile())files.push({path:name,bytes:await readFile(path.join(directory,name))})
    else throw new Error('Unsupported file entry: '+name)
  }
  return files
}

const payload=await getPayload({config})
try{
  const page=await payload.findByID({collection:'pages',id:Number(values.page),depth:0,draft:true,overrideAccess:true,disableErrors:true})
  assert(page,'Page not found')
  assert(page.pageType==='component'&&page.component,'The named page must be a component page')
  const info=await lstat(root).catch(()=>undefined)
  assert(info?.isDirectory(),'Installed component directory not found: '+root)
  const inputs=await collect(root)
  const draft=buildAssetSet(inputs)
  const existing=(await payload.find({collection:'contract-asset-sets',where:{and:[{page:{equals:page.id}},{revision:{equals:draft.revision}}]},limit:1,depth:0,overrideAccess:true})).docs[0]
  const set=existing??await payload.create({collection:'contract-asset-sets',data:{
    page:page.id,component:page.component,label:library+' '+component,revision:draft.revision,
    files:draft.files,sources:draft.sources,status:draft.status,fileCount:draft.fileCount,totalBytes:draft.totalBytes,
    note:values.note?.trim()?.slice(0,2000)||undefined,
  },depth:0,overrideAccess:true})
  if(values.link)await payload.update({collection:'pages',id:page.id,data:{contractAssets:set.id},draft:true,overrideAccess:true})
  console.log(JSON.stringify({mode:existing?'reused':'created',set:set.id,revision:set.revision,files:set.fileCount,bytes:set.totalBytes,linked:Boolean(values.link),page:page.id,warnings:draft.warnings},null,2))
}finally{
  await payload.destroy()
}
process.exit(0)
