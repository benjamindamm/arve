import {restoreDraft} from '../editorial/operations'
import {PublicationError} from '../editorial/publication'
import {APIError,headersWithCors,restoreVersionOperation,type Endpoint,type PayloadRequest} from 'payload'
/** Restore is deliberately separate from publishing, including Payload's version-view button. */
export async function restoreAsDraft(req:PayloadRequest,collection:'pages'|'implementations'|'system-module-configurations',id:number){
 try{return await restoreDraft(req.user,id,(id,draft)=>restoreVersionOperation({collection:req.payload.collections[collection],id,draft,overrideAccess:false,req,depth:0}))}
 catch(error){if(error instanceof PublicationError)throw new APIError(error.message,error.status);throw error}
}
export function restoreDraftEndpoint(collection:'pages'|'implementations'|'system-module-configurations'):Endpoint{
 return {path:'/versions/:id',method:'post',handler:async req=>{
  const id=String(req.routeParams?.id??'');if(!/^\d+$/.test(id))throw new APIError('Ungültige Versions-ID.',400)
  const result=await restoreAsDraft(req,collection,Number(id))
  return Response.json({...result,message:'Als Entwurf wiederhergestellt. Bitte erneut prüfen.'},{headers:headersWithCors({headers:new Headers(),req})})
 }}
}
