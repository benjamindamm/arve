import {APIError,type CollectionBeforeChangeHook,type CollectionBeforeOperationHook} from 'payload'
import {relationID} from './permissions'
import {transactionLock} from './transaction-lock'

export type HierarchyNode = {structureRole?: string | null; chapterRole?: string | null}

/** Canonical placement: one home, chapters below home, subchapters only below the layout chapter. */
export function hierarchyIssue(page: HierarchyNode, parent: HierarchyNode | null | undefined): string | null {
  const role = page.structureRole ?? 'page'
  if (role === 'home') return parent ? 'Die Startseite hat keine übergeordnete Seite.' : null
  // Existing standalone pages stay valid until an editor places them in the tree.
  // Homes, chapters and subchapters always need a canonical position.
  if (!parent) return role === 'page' ? null : 'Nur die Startseite steht ohne übergeordnete Seite.'
  const parentRole = parent.structureRole ?? 'page'
  if (role === 'chapter') return parentRole === 'home' ? null : 'Kapitel stehen direkt unter der Startseite.'
  if (role === 'subchapter') return parentRole === 'chapter' && parent.chapterRole === 'layout' ? null : 'Unterkapitel stehen nur unter dem Layout-Kapitel.'
  if (role === 'page') return ['chapter', 'subchapter'].includes(parentRole) ? null : 'Seiten stehen unter einem Kapitel oder Unterkapitel.'
  return 'Unbekannte Strukturrolle: ' + role
}

/** All page writes acquire this lock before per-document publication locks. */
export const lockPageHierarchy:CollectionBeforeOperationHook=async({args,operation})=>{
 if(['create','update','restoreVersion'].includes(operation))await transactionLock((args as any).req,198734,1011)
 return args
}
export const validatePageHierarchy:CollectionBeforeChangeHook=async({data,originalDoc,req})=>{
 // Seeded and migrated content is code-controlled and validated by its own checks.
 // Authenticated editorial writes are always checked.
 if(!req.user&&req.payloadAPI==='local')return data
 const placementChanged=!originalDoc||Object.hasOwn(data,'parent')&&relationID(data.parent)!==relationID(originalDoc.parent)||Object.hasOwn(data,'designSystem')&&relationID(data.designSystem)!==relationID(originalDoc.designSystem)
 const roleChanged=Object.hasOwn(data,'structureRole')&&(data.structureRole??'page')!==(originalDoc?.structureRole??'page')||Object.hasOwn(data,'chapterRole')&&(data.chapterRole??null)!==(originalDoc?.chapterRole??null)
 const changed=placementChanged||roleChanged
 const intent=req.context[`arve-publication:pages:${originalDoc?.id??'new'}`] as {draft?:boolean}|undefined
 const publishing=data._status==='published'||(!intent?.draft&&data._status!=='draft'&&originalDoc?._status==='published')
 if(!changed&&!publishing)return data
 const merged={...originalDoc,...data}
 const system=relationID(merged.designSystem)
 const parent=relationID(merged.parent)
 const role=merged.structureRole??'page'
 const chapterRole=merged.chapterRole??null
 async function check(draft:boolean){
  const prefix=draft?'Ungültige Seitenhierarchie: ':'Diese Veröffentlichung würde eine ungültige Hierarchie erzeugen: '
  if(role==='home'){
   if(parent)throw new APIError(prefix+'Die Startseite hat keine übergeordnete Seite.',400)
   const homes=await req.payload.find({collection:'pages',where:{and:[{designSystem:{equals:system}},{structureRole:{equals:'home'}},...(!draft?[{_status:{equals:'published'}}]:[])]},draft,limit:2,depth:0,overrideAccess:true,req})
   if(homes.docs.some(page=>page.id!==originalDoc?.id))throw new APIError(prefix+'Je Design-System ist genau eine Startseite erlaubt.',400)
  }
  let current=parent;const seen=new Set<number>(originalDoc?.id?[originalDoc.id]:[])
  let direct=true
  while(current){
   if(seen.has(current))throw new APIError(draft?'Eine Seite kann nicht unter sich selbst oder einer ihrer Unterseiten liegen.':'Diese Veröffentlichung würde einen Kreis erzeugen. Zuerst die geänderte übergeordnete Struktur veröffentlichen.',400)
   seen.add(current)
   const page=await req.payload.findByID({collection:'pages',id:current,draft,depth:0,overrideAccess:true,disableErrors:true,req})
   if(!page||relationID(page.designSystem)!==system)throw new APIError('Die übergeordnete Seite muss zum selben Design-System gehören.',400)
   if(!draft&&page._status!=='published')throw new APIError('Die übergeordnete Seite zuerst veröffentlichen.',400)
   if(direct){
    const issue=hierarchyIssue({structureRole:role,chapterRole},page)
    if(issue)throw new APIError(prefix+issue,400)
    direct=false
   }
   current=relationID(page.parent)
  }
  // Drafts may be placed step by step; only publication requires a canonical parent.
  if(!parent&&!draft){
   const issue=hierarchyIssue({structureRole:role,chapterRole},null)
   if(issue)throw new APIError(prefix+issue,400)
  }
 }
 if(changed)await check(true)
 if(publishing)await check(false)
 return data
}
