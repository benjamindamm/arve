'use client'
import Link from 'next/link'
import {useRef,useState} from 'react'
import {CopyTextButton} from './copy-text-button'
import {sitePath} from './site-path'
export function skillFileHref(skill:string,file:string){return '/handbuch/dateien/'+encodeURIComponent(skill)+'/'+file.split('/').map(encodeURIComponent).join('/')}
/** Read the existing original-file page on demand, including on static hosting. */
export function SkillFile({skill,name}:{skill:string;name:string}){
 const [content,setContent]=useState<string>(),[error,setError]=useState(false)
 const [open,setOpen]=useState(false)
 const loading=useRef(false),href=skillFileHref(skill,name)
 async function load(){
  if(content!==undefined||loading.current)return
  loading.current=true;setError(false)
  try{
   const response=await fetch(sitePath(href));if(!response.ok)throw Error('Quelle nicht erreichbar')
   const document=new DOMParser().parseFromString(await response.text(),'text/html')
   const source=document.querySelector('pre.guide-full-source code')?.textContent
   if(source==null)throw Error('Quelldatei fehlt')
   setContent(source)
  }catch{setError(true)}finally{loading.current=false}
 }
 return <details className="authoring-skill-file" onToggle={event=>{setOpen(event.currentTarget.open);if(event.currentTarget.open)void load()}}><summary>{name}</summary><div className="guide-file-actions"><Link href={href}>Separat lesen</Link>{content!==undefined&&<CopyTextButton value={content} label="Datei kopieren"/>}</div>
 {open&&(content!==undefined?<pre tabIndex={0} aria-label={skill+' · '+name}><code>{content}</code></pre>:error?<p role="alert">Datei konnte nicht geladen werden. <button type="button" onClick={()=>void load()}>Erneut laden</button> oder separat lesen.</p>:<p role="status">Datei wird geladen …</p>)}
 </details>
}
