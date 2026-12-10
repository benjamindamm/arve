import assert from 'node:assert/strict'
import {loadingSeedPage} from '../content/loading-pages'
/** Create/update the two page drafts atomically; never publish or rewrite the chapter. */
export async function writeLoadingPageDrafts(payload:any){
 const transactionID=await payload.db.beginTransaction();assert(transactionID,'Transactions required')
 const req={transactionID,context:{arveReferenceSeed:true}}
 try{
  const targets=[]
  for(const slug of ['shadcn','bootstrap'] as const){
   const system=(await payload.find({collection:'design-systems',where:{slug:{equals:slug}},limit:1,depth:0,req})).docs[0]
   assert(system,'Missing design system: '+slug)
   const parent=(await payload.find({collection:'pages',where:{and:[{designSystem:{equals:system.id}},{slug:{equals:slug+'-patterns'}}]},draft:true,depth:0,limit:1,req})).docs[0]
   assert(parent,'Missing pattern chapter: '+slug)
   const page=loadingSeedPage(slug)
   const existing=(await payload.find({collection:'pages',where:{and:[{designSystem:{equals:system.id}},{slug:{equals:page.slug}}]},draft:true,depth:0,limit:1,req})).docs[0]
   targets.push({system,parent,page,existing})
  }
  const changes=[]
  for(const {system,parent,page,existing} of targets){
   const data={...page,designSystem:system.id,parent:parent.id,_status:'draft',publication:{contentHash:null,reviewedHash:null,reviewedBy:null,reviewedAt:null,publishedBy:null,publishedAt:null}}
   const doc=existing?await payload.update({collection:'pages',id:existing.id,draft:true,req,data}):await payload.create({collection:'pages',draft:true,req,data})
   changes.push({slug:page.slug,id:doc.id,action:existing?'updated-draft':'created-draft'})
  }
  await payload.db.commitTransaction(transactionID)
  return {pages:changes,published:false}
 }catch(error){await payload.db.rollbackTransaction(transactionID);throw error}
}
