'use client'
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
   {id && user?.isAdministrator && <a className="arve-tree-entry" href={'/redaktion/aenderungen/'+id}>Vergleichen</a>}
   {id && user?.isAdministrator && status==='draft' && <a className="arve-tree-entry" href={draftPreviewHref(id)}>Entwurf <span>im Portal </span>ansehen</a>}
 </nav>
}
export function PageTreeNavLink(){const {config}=useConfig();const {user}=useAuth();return <><Link className="arve-tree-entry" href={`${config.routes.admin}/handbook`}>Seitenbaum</Link>{user?.isAdministrator&&<a style={{display:"block"}} className="arve-tree-entry" href="/redaktion/aenderungen">Änderungen prüfen</a>}</>}
export function PageTreeSystemLink(){const {id}=useDocumentInfo(),{config}=useConfig();return id?<Link className="arve-tree-entry" href={`${config.routes.admin}/handbook?system=${id}`}>Seitenbaum dieses Systems öffnen</Link>:<p>Das Design-System zuerst speichern.</p>}
export function PageTreeListLink(){return <div className="arve-tree-list-link"><PageTreeNavLink/></div>}
