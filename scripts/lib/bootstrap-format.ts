import {componentSpecimenIssue} from '../../src/docs/component-specimen-data'
/** Portable pages, validated before opening a database connection. */
import {readFile,stat} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {z} from 'zod'
import {Pages} from '../../src/collections/Pages'
import {DesignSystems} from '../../src/collections/DesignSystems'
import {Implementations} from '../../src/collections/Implementations'
import {mapHomeTargets} from '../../src/docs/system-home-template'
import {validSourceUrl} from '../../src/docs/external-sources'
import {getContract} from '../../src/contracts/catalog'
import {assetRevision, normalizeAssetPath, sha256, type StoredAssetFile} from '../../src/contracts/page-assets'
import {fontStackPattern} from '../../src/docs/type-spacing-data'
import {layoutSpecimenIssue} from '../../src/docs/layout-specimen-data'
import type {Snapshot} from './system-template'

export class BootstrapFormatError extends Error {}
const slug=z.string().regex(/^[a-z][a-z0-9-]{0,79}$/)
const hash=z.string().regex(/^[a-f0-9]{64}$/)
export const maxBootstrapBytes=25*1024*1024
const nodeTypes=new Set(['root','paragraph','heading','text','linebreak','tab','list','listitem','link','autolink','quote','horizontalrule','code','code-highlight'])
function safeLink(value:unknown):boolean {
  if(typeof value!=='string'||!value||/[\u0000-\u0020\u007f]/.test(value))return false
  if(value.startsWith('#')||value.startsWith('/')&&!value.startsWith('//'))return true
  try {const u=new URL(value);return ['https:','http:','mailto:','tel:'].includes(u.protocol)&&!u.username&&!u.password}catch{return false}
}
const richText=z.object({root:z.record(z.string(),z.unknown())}).strict().superRefine((value,ctx)=>{
  function visit(node:any,path:(string|number)[],depth:number){
    const fail=(message:string)=>ctx.addIssue({code:'custom',path,message})
    if(!node||typeof node!=='object'||Array.isArray(node)||!nodeTypes.has(node.type)||depth>32){fail('Unsupported rich-text node or nesting depth.');return}
    if(!Number.isInteger(node.version)||node.version<1)fail('Rich-text node requires a positive version.')
    if(node.type==='text'||node.type==='code-highlight'){if(typeof node.text!=='string')fail('Text node requires text.');return}
    if(node.type==='heading'&&!/^h[1-6]$/.test(node.tag))fail('Invalid heading tag.')
    if(['link','autolink'].includes(node.type)&&!safeLink(node.fields?.url??node.url))fail('Link requires a safe URL.')
    if(node.fields?.linkType==='internal')fail('Internal document relationships must be exported as URLs.')
    if(['root','paragraph','heading','list','listitem','link','autolink','quote','code'].includes(node.type)&&!Array.isArray(node.children)){fail('Rich-text container requires children.');return}
    if(node.children!=null){if(!Array.isArray(node.children))fail('children must be an array.');else node.children.forEach((child:any,i:number)=>visit(child,[...path,'children',i],depth+1))}
  }
  if(value.root.type!=='root')ctx.addIssue({code:'custom',path:['root','type'],message:'Expected a root node.'})
  visit(value.root,['root'],0)
})

// Derive content block names, enum values and required fields from the actual CMS.
// Unknown fields are rejected, rather than silently disappearing during import.
function fieldsSchema(fields:readonly any[]):z.ZodObject<any>{
  const shape:Record<string,z.ZodType>={}
  for(const field of fields){
    if(field.type==='tabs'){
      for(const tab of field.tabs){
        const inner=fieldsSchema(tab.fields)
        if(tab.name)shape[tab.name]=inner.nullish();else Object.assign(shape,inner.shape)
      }
      continue
    }
    if(['row','collapsible'].includes(field.type)){Object.assign(shape,fieldsSchema(field.fields).shape);continue}
    // Payload adds these managed fields when the live CMS initializes. They are
    // not portable content fields, including inside arrays and groups.
    if(!field.name||['ui','tabs','row','collapsible'].includes(field.type)||['publication','id','createdAt','updatedAt','deletedAt'].includes(field.name))continue
    let schema:z.ZodType
    switch(field.type){
      case 'text':case 'textarea':schema=z.string().max(field.maxLength??100000);if(field.custom?.portableFormat==='opaque-srgb')schema=(schema as z.ZodString).regex(/^#[a-f0-9]{6}$/i,'Opaque six-digit sRGB color required.');if(field.custom?.portableFormat==='font-stack')schema=(schema as z.ZodString).regex(fontStackPattern,'Font names or fallback stack required.');if(field.required)schema=(schema as z.ZodString).refine(v=>!!v.trim(),'Non-empty text required.');break
      case 'number':{let number=z.number().finite();if(field.min!=null)number=number.min(field.min);if(field.max!=null)number=number.max(field.max);schema=number;break}
      case 'checkbox':schema=z.boolean();break
      case 'select':{const values=field.options.map((v:any)=>typeof v==='string'?v:v.value);schema=z.enum(values);if(field.hasMany)schema=z.array(schema);break}
      case 'relationship':schema=slug;break
      case 'upload':schema=z.never();break // Binary uploads require a separate reviewed package.
      case 'group':schema=fieldsSchema(field.fields);break
      case 'array':schema=z.array(fieldsSchema(field.fields)).min(field.minRows??0).max(field.maxRows??2000);break
      case 'richText':schema=richText;break
      case 'json':schema=z.unknown().refine((value)=>{try{return Buffer.byteLength(JSON.stringify(value))<=32*1024}catch{return false}},'JSON props must be serializable and within 32 KB');break
      case 'blocks':schema=z.array(z.union(field.blocks.map((block:any)=>fieldsSchema(block.fields).extend({blockType:z.literal(block.slug),blockName:z.string().max(200).nullish()})) as [z.ZodType,z.ZodType,...z.ZodType[]])).max(500);break
      default:throw new Error(`Unsupported bootstrap field type: ${field.type}`)
    }
    shape[field.name]=field.required?schema:schema.nullish()
  }
  return z.object(shape).strict()
}
const contract=z.union([z.object({library:slug,component:slug,revision:hash}).strict(),z.object({}).strict()]).nullish()
const assetFileSchema=z.object({path:z.string().min(1).max(1024),sha256:hash,size:z.number().int().nonnegative(),encoding:z.enum(['utf8','base64']),content:z.string(),mime:z.string().max(200)}).strict()
const contractAssetsSchema=z.object({revision:hash,component:slug,label:z.string().max(200).optional(),status:z.enum(['complete','draft','unstructured']),sources:z.record(z.string(),z.string()).nullish(),files:z.array(assetFileSchema).min(1).max(100),fileCount:z.number().int().positive(),totalBytes:z.number().int().nonnegative()}).strict()
const status=z.enum(['draft','published']).optional()
const timestamps={createdAt:z.iso.datetime().optional(),updatedAt:z.iso.datetime().optional()}
const pageSchema=fieldsSchema(Pages.fields).extend({slug,title:z.string().trim().min(1).max(512),contract,contractAssets:contractAssetsSchema.nullish(),_status:status,...timestamps})
const implementationSchema=fieldsSchema(Implementations.fields).extend({contract,_status:status,...timestamps})
const moduleBindingSchema=z.object({moduleId:z.string().regex(/^[a-z0-9]+(?:\.[a-z0-9-]+)+$/,'Stable module id required.'),moduleVersion:z.string().regex(/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/,'Exact module version required.'),moduleApiVersion:z.number().int().positive(),enabled:z.boolean()}).strict()
const moduleConfigurationSchema=z.object({published:z.boolean(),revision:hash.nullable(),modules:z.array(moduleBindingSchema).max(200)}).strict()
export const bootstrapSchema=z.object({
  format:z.union([z.literal(1),z.literal(2)]),
  system:fieldsSchema(DesignSystems.fields).extend({slug,home:slug}),
  pages:z.array(pageSchema).min(1).max(2000),
  implementations:z.array(implementationSchema).max(2000).default([]),
  media:z.array(z.never()).max(0).default([]),
  moduleConfiguration:moduleConfigurationSchema.optional(),
  sourceCommit:z.string().regex(/^[a-f0-9]{40}$/).optional(),
  capturedAt:z.iso.datetime().optional(),
  contractRevision:hash.optional(),
}).strict().superRefine((data,ctx)=>{
  const configuration=data.moduleConfiguration
  if(data.format===2&&!configuration)ctx.addIssue({code:'custom',path:['moduleConfiguration'],message:'Format 2 requires a module configuration section.'})
  if(!configuration)return
  if(configuration.published&&!configuration.revision)ctx.addIssue({code:'custom',path:['moduleConfiguration','revision'],message:'Published module configurations require a revision.'})
  if(!configuration.published&&configuration.revision)ctx.addIssue({code:'custom',path:['moduleConfiguration','revision'],message:'Legacy mode carries no revision.'})
  const seen=new Set<string>()
  for(const [index,binding] of configuration.modules.entries()){
    if(seen.has(binding.moduleId))ctx.addIssue({code:'custom',path:['moduleConfiguration','modules',index,'moduleId'],message:'Duplicate module binding.'})
    seen.add(binding.moduleId)
  }
})

export function validateBootstrap(value:unknown):Snapshot {
  const result=bootstrapSchema.safeParse(value)
  if(!result.success)throw new BootstrapFormatError(result.error.issues.slice(0,12).map(i=>`${i.path.join('.')||'$'}: ${i.message}`).join('\n'))
  const data=result.data as Snapshot
  const fail=(path:string,message:string):never=>{throw new BootstrapFormatError(`${path}: ${message}`)}
  const pages=new Map<string,any>()
  for(const [i,page]of data.pages.entries()){
    for(const [j,block]of (page.content??[]).entries())if(block.blockType==='componentSpecimen'){const issue=componentSpecimenIssue(block);if(issue)fail(`pages.${i}.content.${j}`,issue)}
    for(const [j,block]of (page.content??[]).entries())if(block.blockType==='layoutSpecimen'){const issue=layoutSpecimenIssue(block);if(issue)fail(`pages.${i}.content.${j}`,issue)}
    if(pages.has(page.slug))fail(`pages.${i}.slug`,'Duplicate page slug.')
    pages.set(page.slug,page)
    if(page.system!=null&&page.system!==data.system.slug)fail(`pages.${i}.system`,'Page belongs to another system.')
    for(const [j,link]of (page.externalLinks??[]).entries())if(!validSourceUrl(link.url))fail(`pages.${i}.externalLinks.${j}.url`,'Expected HTTP(S) URL without credentials.')
    const assetSet=(page as any).contractAssets
    if(assetSet){
      if(assetSet.fileCount!==assetSet.files.length)fail(`pages.${i}.contractAssets.fileCount`,'File count does not match the files array.')
      const seen=new Set<string>()
      let total=0
      const stored:StoredAssetFile[]=[]
      for(const [j,file]of assetSet.files.entries()){
        let normalized=''
        try{normalized=normalizeAssetPath(file.path)}catch(error){fail(`pages.${i}.contractAssets.files.${j}.path`,error instanceof Error?error.message:'Invalid path.')}
        if(normalized!==file.path)fail(`pages.${i}.contractAssets.files.${j}.path`,'Path is not normalized.')
        if(seen.has(file.path))fail(`pages.${i}.contractAssets.files.${j}.path`,'Duplicate asset path.')
        seen.add(file.path)
        const bytes=file.encoding==='base64'?Buffer.from(file.content,'base64'):Buffer.from(file.content,'utf8')
        if(bytes.length!==file.size)fail(`pages.${i}.contractAssets.files.${j}.size`,'Stored size differs from the content.')
        if(sha256(bytes)!==file.sha256)fail(`pages.${i}.contractAssets.files.${j}.sha256`,'Asset checksum mismatch.')
        total+=file.size;stored.push(file)
      }
      if(total!==assetSet.totalBytes)fail(`pages.${i}.contractAssets.totalBytes`,'Total size differs from the files.')
      if(assetRevision(stored)!==assetSet.revision)fail(`pages.${i}.contractAssets.revision`,'Asset revision mismatch.')
      for(const [domain,pathName]of Object.entries(assetSet.sources??{}))if(typeof pathName!=='string'||!seen.has(pathName))fail(`pages.${i}.contractAssets.sources.${domain}`,'Source path is not part of the asset set.')
    }
  }
  if(!pages.has(data.system.home))fail('system.home','Unknown home page.')
  const components=new Set<string>()
  for(const [i,page]of data.pages.entries()){
    const visited=new Set([page.slug]);let parent=page.parent
    while(parent){if(!pages.has(parent))fail(`pages.${i}.parent`,'Unknown parent page.');if(visited.has(parent))fail(`pages.${i}.parent`,'Parent cycle.');visited.add(parent);parent=pages.get(parent).parent}
    mapHomeTargets(page.homeTemplate,target=>{if(typeof target!=='string'||!pages.has(target)||target===page.slug)fail(`pages.${i}.homeTemplate`,'Expected another page slug in this file.');return target})
    if(page.pageType==='component'){
      if(!slug.safeParse(page.component).success||components.has(page.component))fail(`pages.${i}.component`,'Unique component identifier required.')
      components.add(page.component)
    }
  }
  for(const [i,impl]of data.implementations.entries())if(pages.get(impl.componentPage)?.pageType!=='component')fail(`implementations.${i}.componentPage`,'Expected a component page in this file.')
  for(const [i,row]of [...data.pages,...data.implementations].entries())if(row.contract?.library&&!getContract(row.contract))fail(`contract.${i}`,'Referenced contract is not installed in this revision.')
  return data
}
export async function readBootstrapFile(file:string){
  const info=await stat(file)
  if(!info.isFile()||info.size>maxBootstrapBytes)throw new BootstrapFormatError('Bootstrap JSON must be a regular file no larger than 25 MiB.')
  const bytes=await readFile(file)
  if(bytes.length>maxBootstrapBytes)throw new BootstrapFormatError('Bootstrap JSON exceeds 25 MiB.')
  let value:unknown
  try{value=JSON.parse(bytes.toString('utf8'))}catch{throw new BootstrapFormatError('Invalid JSON syntax.')}
  return {snapshot:validateBootstrap(value),sha256:createHash('sha256').update(bytes).digest('hex')}
}

/** Shared size limit for CLI files and authenticated admin downloads. */
export function serializeBootstrap(snapshot:Snapshot){
  const json=JSON.stringify(snapshot,null,2)+'\n'
  if(Buffer.byteLength(json)>maxBootstrapBytes)throw new BootstrapFormatError('Export exceeds the 25 MiB initial import limit. No file was written.')
  return json
}
