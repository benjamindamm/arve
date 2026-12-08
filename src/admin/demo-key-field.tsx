'use client'
import {useEffect,useState} from 'react'
import {SelectField,useConfig,useField,useFormFields} from '@payloadcms/ui'
import type {SelectFieldClientProps} from 'payload'
import {demoOptions} from '../docs/demo-registry'

export function DemoKeyField(props:SelectFieldClientProps){
 const {config}=useConfig(),system=useFormFields(([fields])=>fields.designSystem?.value)
 const {value}=useField<string>({potentiallyStalePath:props.path})
 const [resolved,setResolved]=useState<{id:unknown;slug?:string}>()
 useEffect(()=>{
  if(!system)return
  const request=new AbortController()
  const id=typeof system==='object'?(system as {id:number}).id:system
  fetch(`${config.routes.api}/design-systems/${encodeURIComponent(String(id))}?depth=0`,{signal:request.signal,credentials:'same-origin'})
   .then(async response=>response.ok?response.json():null).then(doc=>{if(!request.signal.aborted)setResolved({id:system,slug:doc?.slug})})
   .catch(()=>{if(!request.signal.aborted)setResolved({id:system})})
  return()=>request.abort()
 },[system,config.routes.api])
 const slug=resolved?.id===system?resolved?.slug:undefined,options=demoOptions(slug,value)
 const ready=!!system&&resolved?.id===system
 const description=!system?'Zuerst ein Design-System wählen.':!ready?'Beispiele werden geladen …':options.some(o=>!o.isDisabled)?'Ausführbare Beispiele dieses Systems. Neue Beispiele werden im Projekt registriert.':value?'Die bestehende Zuordnung bleibt erhalten. Für dieses System sind keine weiteren Beispiele registriert.':'Für dieses System sind noch keine ausführbaren Beispiele registriert. Komponentenproben im Inhalt funktionieren unabhängig davon.'
 return <SelectField {...props} readOnly={props.readOnly||!ready||!options.length} field={{...props.field,options,admin:{...props.field.admin,isSortable:false,isClearable:true,placeholder:"Beispiel wählen",description}}}/>
}
