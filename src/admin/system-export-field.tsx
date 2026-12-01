'use client'

import {useEffect,useId,useRef,useState} from 'react'
import {Button,useAuth,useConfig,useDocumentInfo,useFormModified,useFormProcessing} from '@payloadcms/ui'
import {hasSystemRole} from '../access/permissions'
import './system-export.css'

export function SystemExportField(){
  const {id}=useDocumentInfo(),{user}=useAuth(),{config}=useConfig()
  const modified=useFormModified(),processing=useFormProcessing()
  const [state,setState]=useState<'latest'|'published'>('latest')
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[done,setDone]=useState(false)
  const controller=useRef<AbortController|null>(null),group=useId()
  useEffect(()=>()=>controller.current?.abort(),[])
  if(!id)return <p className="arve-system-export-note">Das Design-System zuerst speichern, um es als JSON herunterzuladen.</p>
  if(!hasSystemRole(user,Number(id),'author'))return null
  async function download(){
    if(modified||processing||controller.current)return
    const request=new AbortController();controller.current=request
    setBusy(true);setError('');setDone(false)
    try{
      const response=await fetch(`${config.routes.api}/design-systems/${id}/export?state=${state}`,{credentials:'same-origin',cache:'no-store',signal:request.signal})
      if(!response.ok){const result=await response.json().catch(()=>null);throw Error(result?.error??'Der Export konnte nicht erstellt werden.')}
      const blob=await response.blob(),url=URL.createObjectURL(blob),link=document.createElement('a')
      link.href=url;link.download=response.headers.get('Content-Disposition')?.match(/filename="([^"]+)"/)?.[1]??'design-system.json'
      document.body.append(link);link.click();link.remove()
      setTimeout(()=>URL.revokeObjectURL(url),1000)
      setDone(true)
    }catch(error){if(!request.signal.aborted)setError(error instanceof Error?error.message:'Der Export konnte nicht erstellt werden.')}
    finally{controller.current=null;if(!request.signal.aborted)setBusy(false)}
  }
  return <section className="arve-system-export" aria-labelledby={`${group}-title`}>
    <h3 id={`${group}-title`}>Als JSON exportieren</h3>
    <p>Gespeicherte Seiten und Einstellungen für den Erstimport in eine neue Installation herunterladen.</p>
    <fieldset disabled={busy}><legend>Exportstand</legend>
      <label><input type="radio" name={group} checked={state==='latest'} onChange={()=>{setState('latest');setDone(false);setError('')}}/>Gespeicherter Stand, einschliesslich Entwürfen</label>
      <label><input type="radio" name={group} checked={state==='published'} onChange={()=>{setState('published');setDone(false);setError('')}}/>Nur veröffentlichte Seiten</label>
    </fieldset>
    {modified&&<p className="arve-system-export-note">Änderungen zuerst speichern. Der Export verwendet den gespeicherten Stand.</p>}
    <Button type="button" buttonStyle="secondary" disabled={busy||modified||processing} onClick={()=>void download()}>{busy?'Export wird erstellt …':'JSON herunterladen'}</Button>
    <p className="arve-system-export-note">Importierte Seiten beginnen als Entwurf. Codebeispiele und Contract-Dateien bleiben im Projekt.</p>
    {error&&<p role="alert">{error}</p>}
    {done&&<p role="status">Die JSON-Datei wurde zum Herunterladen bereitgestellt.</p>}
  </section>
}
