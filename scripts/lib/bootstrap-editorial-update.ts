import assert from 'node:assert/strict'
import {mapHomeTargets} from '../../src/docs/system-home-template'

/** One atomic set of draft versions, preserving the public pages and their IDs. */
export async function writeBootstrapEditorialDrafts(payload:any,seed:any){
 assert.equal(seed.system.slug,'bootstrap')
 const transactionID=await payload.db.beginTransaction();assert(transactionID,'Transactions required')
 const req={transactionID,context:{arveReferenceSeed:true}}
 try{
  const system=(await payload.find({collection:'design-systems',where:{slug:{equals:seed.system.slug}},limit:1,depth:0,req})).docs[0]
  assert(system,'Bootstrap reference missing; use reference:setup first')
  const targets=[]
  for(const page of seed.pages){
   const current=(await payload.find({collection:'pages',where:{and:[{designSystem:{equals:system.id}},{slug:{equals:page.slug}}]},draft:true,depth:0,limit:1,req})).docs[0]
   assert(current,`Missing existing page: ${page.slug}`)
   targets.push({current,page})
  }
  const ids=new Map(targets.map(({current,page}:any)=>[page.slug,current.id]))
  for(const {current,page} of targets){
   const {title,summary,template,content,externalLinks,authoringSkillMode,authoringSkill,homeTemplate}=page
   const home=homeTemplate?mapHomeTargets(homeTemplate,(slug:string)=>{const id=ids.get(slug);assert(id,`Unknown start-page target: ${slug}`);return id}):current.homeTemplate
   await payload.update({collection:'pages',id:current.id,draft:true,req,data:{title,summary,template,content,externalLinks,...(page.catalogue?{catalogue:{...current.catalogue,description:page.catalogue.description}}:{}),authoringSkillMode,authoringSkill,homeTemplate:home,editorialStatus:'review',editorialNote:'',publication:{contentHash:null,reviewedHash:null,reviewedBy:null,reviewedAt:null,publishedBy:null,publishedAt:null}}})
  }
  await payload.db.commitTransaction(transactionID)
  return {mode:'applied-drafts',pages:targets.length,published:false}
 }catch(error){await payload.db.rollbackTransaction(transactionID);throw error}
}
