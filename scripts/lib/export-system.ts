import assert from 'node:assert/strict'
import {mapHomeTargets} from '../../src/docs/system-home-template'
import {BootstrapFormatError,validateBootstrap,type Snapshot3} from './bootstrap-format'
import {assetSetBelongsToSystem} from '../../src/contracts/asset-set-access'

const clean=(v:any):any=>Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([key,value])=>!['id','createdAt','updatedAt'].includes(key)&&value!=null).map(([key,value])=>[key,clean(value)])):v
const pick=(v:any,fields:string[])=>clean(Object.fromEntries(fields.filter(key=>v[key]!=null).map(key=>[key,v[key]])))
const id=(value:any)=>typeof value==='object'?value?.id:value

/** Published module selection for the portable section. Drafts never leak. */
async function publishedModuleConfiguration(payload:any,system:number,req:any){
  const {docs:[configuration]}=await payload.find({collection:'system-module-configurations',where:{and:[{designSystem:{equals:system}},{_status:{equals:'published'}}]},draft:false,limit:1,depth:0,req})
  return {published:Boolean(configuration),revision:configuration?.publication?.contentHash??null,modules:(configuration?.modules??[]).map(({moduleId,moduleVersion,moduleApiVersion,enabled}:any)=>({moduleId,moduleVersion,moduleApiVersion,enabled}))}
}

/** Consistent read-only snapshot. No CMS content, approvals or reference files change. */
export async function exportSystem(payload:any,identity:string|number,state:'latest'|'published'='latest'):Promise<Snapshot3>{
  assert(typeof identity==='number'?Number.isSafeInteger(identity)&&identity>0:/^[a-z][a-z0-9-]{0,79}$/.test(identity),'Invalid design-system identifier.')
  const tx=await payload.db.beginTransaction({isolationLevel:'repeatable read',accessMode:'read only'})
  assert(tx,'Export requires a read-only database transaction.')
  const req={transactionID:tx},draft=state==='latest'
  try{
    const {docs:[system]}=await payload.find({collection:'design-systems',where:typeof identity==='number'?{id:{equals:identity}}:{slug:{equals:identity}},depth:0,limit:1,req})
    assert(system,'Design system not found.')
    const {docs:pages}=await payload.find({collection:'pages',where:{and:[{designSystem:{equals:system.id}},...(!draft?[{_status:{equals:'published'}}]:[])]},draft,depth:0,pagination:false,sort:'slug',req})
    assert(pages.length,'No pages in the selected export state.')
    const assetSets=new Map<number,any>()
    for(const page of pages){const setID=id(page.contractAssets);if(typeof setID==='number'&&!assetSets.has(setID)){const set=await payload.findByID({collection:'contract-asset-sets',id:setID,depth:0,overrideAccess:true,disableErrors:true,req});assert(set,'Contract asset set unavailable for page '+page.slug);assert(await assetSetBelongsToSystem(payload,set,system.id,req),'Contract asset set belongs to another system or has no valid origin: '+page.slug);assetSets.set(setID,set)}}
    const byID=new Map(pages.map((page:any)=>[page.id,page.slug]))
    const resolve=(value:any)=>{const slug=byID.get(id(value));assert(slug,'A referenced page is missing from the selected export state.');return slug}
    assert(system.home,'Choose a home page for this system before exporting.')
    const categoryIDs=new Set<number>()
    for(const page of pages){const categoryID=id(page.catalogue?.category);if(typeof categoryID==='number')categoryIDs.add(categoryID)}
    const categories=categoryIDs.size?(await payload.find({collection:'catalogue-categories',where:{id:{in:[...categoryIDs]}},depth:0,pagination:false,sort:'order',req})).docs:[]
    const categoryByID=new Map<number,any>(categories.map((category:any)=>[category.id,category]))
    const rows=pages.map((page:any)=>{
      const row=pick(page,['title','pageType','structureRole','chapterRole','pathMode','authoringSkillMode','authoringSkill','catalogue','presentation','searchMetadata','template','homeTemplate','externalLinks','order','summary','editorialStatus','editorialNote','editorialOwner','component','contract','demo','slug','content','_status','profileChapterKey'])
      row.system=system.slug
      const categoryID=id(page.catalogue?.category)
      if(typeof categoryID==='number'){
        const category=categoryByID.get(categoryID)
        assert(category,'Catalogue category unavailable for page '+page.slug)
        row.catalogue={...row.catalogue,category:category.key}
      }
      const setID=id(page.contractAssets)
      if(typeof setID==='number'){
        const set=assetSets.get(setID)
        assert(set,'Contract asset set unavailable for page '+page.slug)
        row.contractAssets={revision:set.revision,component:set.component,...(set.label?{label:set.label}:{}),status:set.status,...(set.sources?{sources:set.sources}:{}),files:set.files,fileCount:set.fileCount,totalBytes:set.totalBytes}
      }
      if(page.parent!=null)row.parent=resolve(page.parent)
      if(row.homeTemplate)row.homeTemplate=mapHomeTargets(row.homeTemplate,resolve)
      if(row.content?.some((block:any)=>block.blockType==='guideline'&&block.image!=null))throw new BootstrapFormatError('Pages contain uploaded media; the initial JSON import currently supports content and external links only. No incomplete export was written.')
      return row
    })
    const componentIDs=pages.filter((page:any)=>page.pageType==='component').map((page:any)=>page.id)
    const implementations=componentIDs.length?(await payload.find({collection:'implementations',where:{and:[{componentPage:{in:componentIDs}},...(!draft?[{_status:{equals:'published'}}]:[])]},draft,depth:0,pagination:false,sort:'id',req})).docs:[]
    const skills=(await payload.find({collection:'authoring-skills',where:{or:[{scope:{equals:'global'}},{designSystem:{equals:system.id}}]},depth:0,pagination:false,req})).docs as any[]
    const snapshot={format:3,capturedAt:new Date().toISOString(),
      systems:[{
        system:{...pick(system,['slug','name','description','theme','componentRelease','guidance']),home:resolve(system.home)},
        pages:rows,
        implementations:implementations.map((impl:any)=>({...pick(impl,['name','editorialStatus','platform','releaseStatus','packageName','packageVersion','owner','contexts','contract','verification','_status']),componentPage:resolve(impl.componentPage)})),
        moduleConfiguration:await publishedModuleConfiguration(payload,system.id,req),
      }],
      catalogueCategories:categories.map((category:any)=>({key:category.key,title:category.title,hint:category.hint,order:category.order})),
      authoringSkills:skills.map(skill=>({skillId:skill.skillId,title:skill.title,description:skill.description,scope:skill.scope,status:skill.status??'published',baseSkillId:skill.baseSkillId,revision:skill.revision,files:(skill.files??[]).map((file:any)=>({path:file.path,content:file.content,sha256:file.sha256}))})),
      media:[],
    }
    return validateBootstrap(snapshot) as Snapshot3
  }finally{await payload.db.rollbackTransaction(tx)}
}
