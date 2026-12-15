import {placeDraft} from '../editorial/operations'
import {isPageType} from '../docs/page-types'
import {APIError,initTransaction,commitTransaction,killTransaction,type Endpoint,type PayloadRequest} from 'payload'
import {hasSystemRole,relationID} from '../access/permissions'
import {lockSystemPages} from '../access/transaction-lock'
import type {TreePage} from './page-tree-model'
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}
const id=(v:unknown)=>{if(!/^[1-9]\d*$/.test(String(v))||!Number.isSafeInteger(Number(v)))throw new APIError('Ungültige Kennung.',400);return Number(v)}
export async function readPageTree(req:PayloadRequest){
 if(!req.user)throw new APIError('Bitte anmelden.',401)
 const system=id(new URL(req.url??'http://localhost').searchParams.get('system'))
 const doc=await req.payload.findByID({collection:'design-systems',id:system,depth:0,overrideAccess:false,req})
 const editable=hasSystemRole(req.user,system,'author')
 const published=await req.payload.find({collection:'pages',where:{and:[{designSystem:{equals:system}},{_status:{equals:'published'}}]},draft:false,pagination:false,depth:0,select:{title:true},overrideAccess:false,req})
 const publicIDs=new Set(published.docs.map(p=>p.id))
 const found=await req.payload.find({collection:'pages',where:{designSystem:{equals:system}},draft:editable,pagination:false,depth:0,select:{title:true,slug:true,parent:true,order:true,pageType:true,editorialStatus:true,updatedAt:true,_status:true},overrideAccess:false,req})
 const pages:TreePage[]=found.docs.map(p=>({id:p.id,title:p.title,slug:p.slug,parent:relationID(p.parent)??null,order:p.order??0,pageType:p.pageType,editorialStatus:p.editorialStatus,updatedAt:p.updatedAt,publication:p._status==='published'?'published':publicIDs.has(p.id)?'changes':'draft'}))
 return Response.json({system:{id:doc.id,name:doc.name,slug:doc.slug,home:relationID(doc.home)??null},editable,pages},{headers})
}
const bodyKeys=['system','page','parent','position','expectedUpdatedAt','title','slug','pageType']
export async function writePagePlacement(req:PayloadRequest){
 if(!req.user)throw new APIError('Bitte anmelden.',401)
 if(req.payloadAPI!=='local'&&!req.headers.get('content-type')?.toLowerCase().startsWith('application/json'))throw new APIError('JSON-Daten erforderlich.',415)
 let body:any
 try{body=await req.json?.()}catch{throw new APIError('Ungültige JSON-Daten.',400)}
 if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>!bodyKeys.includes(k)))throw new APIError('Ungültige Angaben.',400)
 const system=id(body.system),parent=body.parent==null?null:id(body.parent)
 if(!hasSystemRole(req.user,system,'author'))throw new APIError('Keine Schreibrechte für dieses Design-System.',403)
 if(!['first','last'].includes(body.position))throw new APIError('Bitte eine Position wählen.',400)
 const pageID=body.page==null?undefined:id(body.page)
 const ownTransaction=await initTransaction(req)
 try{
  await lockSystemPages(req,system,...(pageID?[pageID]:[]))
  await req.payload.findByID({collection:'design-systems',id:system,depth:0,overrideAccess:false,req})
  if(parent){const p=await req.payload.findByID({collection:'pages',id:parent,draft:true,depth:0,overrideAccess:false,req});if(relationID(p.designSystem)!==system)throw new APIError('Die übergeordnete Seite gehört zu einem anderen Design-System.',400)}
  let current
  if(pageID){const page=await req.payload.findByID({collection:'pages',id:pageID,draft:true,depth:0,overrideAccess:false,req});current=page;if(relationID(page.designSystem)!==system)throw new APIError('Die Seite gehört zu einem anderen Design-System.',400);if(typeof body.expectedUpdatedAt!=='string'||page.updatedAt!==body.expectedUpdatedAt)throw new APIError('Die Seite wurde inzwischen geändert. Bitte den Seitenbaum neu laden.',409)}
  const siblings=await req.payload.find({collection:'pages',where:{and:[{designSystem:{equals:system}},...(parent?[{parent:{equals:parent}}]:[{or:[{parent:{exists:false}},{parent:{equals:null}}]}]),...(pageID?[{id:{not_equals:pageID}}]:[])]},draft:true,pagination:false,depth:0,select:{order:true},overrideAccess:false,req})
  const orders=siblings.docs.map(p=>p.order??0),order=body.position==='first'?Math.min(0,...orders)-10:Math.max(0,...orders)+10
  if(!Number.isFinite(order))throw new APIError('Die Reihenfolge konnte nicht bestimmt werden.',400)
  let page
  if(pageID&&current)page=await placeDraft({read:async()=>current!,save:data=>req.payload.update({collection:'pages',id:pageID,data,draft:true,depth:0,overrideAccess:false,req})},body.expectedUpdatedAt,parent,order)
  else{
   if(typeof body.title!=='string'||!body.title.trim()||body.title.length>512||typeof body.slug!=='string'||!/^[a-z][a-z0-9-]{0,159}$/.test(body.slug)||!isPageType(body.pageType))throw new APIError('Titel, URL-Kennung und Seitentyp prüfen.',400)
   page=await req.payload.create({collection:'pages',data:{title:body.title.trim(),slug:body.slug,pageType:body.pageType,designSystem:system,parent,order,_status:'draft'},draft:true,depth:0,overrideAccess:false,req})
  }
  if(ownTransaction)await commitTransaction(req)
  return Response.json({id:page.id,message:'Als Entwurf gespeichert. Die veröffentlichte Struktur bleibt bis zur Freigabe unverändert.'},{headers})
 }catch(e){if(ownTransaction)await killTransaction(req);throw e}
}
export const pageTreeEndpoints:Endpoint[]=[{path:'/handbook-tree',method:'get',handler:readPageTree},{path:'/handbook-tree',method:'post',handler:writePagePlacement}]
