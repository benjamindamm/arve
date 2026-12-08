import {APIError,type CollectionBeforeChangeHook,type CollectionBeforeOperationHook} from 'payload'
import {relationID} from './permissions'
import {transactionLock} from './transaction-lock'
/** All page writes acquire this lock before per-document publication locks. */
export const lockPageHierarchy:CollectionBeforeOperationHook=async({args,operation})=>{
 if(['create','update','restoreVersion'].includes(operation))await transactionLock((args as any).req,198734,1011)
 return args
}
export const validatePageHierarchy:CollectionBeforeChangeHook=async({data,originalDoc,req})=>{
 const changed=!originalDoc||Object.hasOwn(data,'parent')&&relationID(data.parent)!==relationID(originalDoc.parent)||Object.hasOwn(data,'designSystem')&&relationID(data.designSystem)!==relationID(originalDoc.designSystem)
 const intent=req.context[`arve-publication:pages:${originalDoc?.id??'new'}`] as {draft?:boolean}|undefined
 const publishing=data._status==='published'||(!intent?.draft&&data._status!=='draft'&&originalDoc?._status==='published')
 if(!changed&&!publishing)return data
 const system=relationID(data.designSystem??originalDoc?.designSystem)
 const parent=Object.hasOwn(data,'parent')?relationID(data.parent):relationID(originalDoc?.parent)
 async function check(draft:boolean){
  let current=parent;const seen=new Set<number>(originalDoc?.id?[originalDoc.id]:[])
  while(current){
   if(seen.has(current))throw new APIError(draft?'Eine Seite kann nicht unter sich selbst oder einer ihrer Unterseiten liegen.':'Diese Veröffentlichung würde einen Kreis erzeugen. Zuerst die geänderte übergeordnete Struktur veröffentlichen.',400)
   seen.add(current)
   const page=await req.payload.findByID({collection:'pages',id:current,draft,depth:0,overrideAccess:true,disableErrors:true,req})
   if(!page||relationID(page.designSystem)!==system)throw new APIError('Die übergeordnete Seite muss zum selben Design-System gehören.',400)
   if(!draft&&page._status!=='published')throw new APIError('Die übergeordnete Seite zuerst veröffentlichen.',400)
   current=relationID(page.parent)
  }
 }
 if(changed)await check(true)
 if(publishing)await check(false)
 return data
}
