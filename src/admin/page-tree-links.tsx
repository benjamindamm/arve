'use client'
import Link from 'next/link'
import {useConfig,useDocumentInfo,useFormFields} from '@payloadcms/ui'
export function PageTreeDocumentLink(){const {id}=useDocumentInfo(),{config}=useConfig(),system=useFormFields(([fields])=>fields.designSystem?.value);const systemID=typeof system==='object'&&system?(system as {id:number}).id:system;return systemID?<Link className="arve-tree-entry" href={`${config.routes.admin}/handbook?system=${systemID}${id?'&page='+id:''}`}>Zum Seitenbaum</Link>:null}
export function PageTreeNavLink(){const {config}=useConfig();return <Link className="arve-tree-entry" href={`${config.routes.admin}/handbook`}>Seitenbaum</Link>}
export function PageTreeSystemLink(){const {id}=useDocumentInfo(),{config}=useConfig();return id?<Link className="arve-tree-entry" href={`${config.routes.admin}/handbook?system=${id}`}>Seitenbaum dieses Systems öffnen</Link>:<p>Das Design-System zuerst speichern.</p>}
export function PageTreeListLink(){return <div className="arve-tree-list-link"><PageTreeNavLink/></div>}
