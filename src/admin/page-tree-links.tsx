'use client'
import {hasSystemRole,systemIDs,isAdministrator} from '../editorial/roles'
import Link from 'next/link'
import { draftPreviewHref } from '../docs/editorial-preview-paths'
import {useAuth,useConfig,useDocumentInfo,useFormFields} from '@payloadcms/ui'
export function PageTreeDocumentLink() {
 const {id}=useDocumentInfo(), {config}=useConfig()
 const system=useFormFields(([fields])=>fields.designSystem?.value)
 const {user}=useAuth()
 const status=useFormFields(([fields])=>fields._status?.value)
 const systemID=typeof system==='object'&&system?(system as {id:number}).id:system
 if(!systemID)return null
 return <nav className="arve-page-actions" aria-label="Seitennavigation">
   <Link className="arve-tree-entry" href={`${config.routes.admin}/handbook?system=${systemID}${id?'&page='+id:''}`}><span>Zum </span>Seitenbaum</Link>
   {id && hasSystemRole({...user,collection:"users"},Number(systemID),"author") && <a className="arve-tree-entry" href={'/redaktion/aenderungen/'+id}>Vergleichen</a>}
   {id && hasSystemRole({...user,collection:"users"},Number(systemID),"author") && status==='draft' && <a className="arve-tree-entry" href={draftPreviewHref(id)}>Entwurf <span>im Portal </span>ansehen</a>}
 </nav>
}
export function PageTreeNavLink(){const {config}=useConfig();const {user}=useAuth();return <><Link className="arve-tree-entry" href={`${config.routes.admin}/handbook`}>Seitenbaum</Link>{(isAdministrator({...user,collection:"users"})||systemIDs({...user,collection:"users"},"author").length>0)&&<a style={{display:"block"}} className="arve-tree-entry" href="/redaktion/aenderungen">Änderungen prüfen</a>}</>}
export function PageTreeSystemLink(){const {id}=useDocumentInfo(),{config}=useConfig();return id?<Link className="arve-tree-entry" href={`${config.routes.admin}/handbook?system=${id}`}>Seitenbaum dieses Systems öffnen</Link>:<p>Das Design-System zuerst speichern.</p>}
export function PageTreeListLink(){return <div className="arve-tree-list-link"><PageTreeNavLink/></div>}
