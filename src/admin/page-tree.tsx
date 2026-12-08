'use client'
import {useEffect,useRef,useState} from 'react'
import Link from 'next/link'
import {useConfig} from '@payloadcms/ui'
import {useRouter} from 'next/navigation'
import {buildPageTree,filterPageTree,pageTypeNames,unavailableParents,type TreeNode,type TreePage} from './page-tree-model'
import {editorialStates} from '../docs/editorial'
type System={id:number;name:string;slug:string}
type TreeData={system:System&{home:number|null};editable:boolean;pages:TreePage[]}
type Edit={page?:TreePage;parent:number|null}
const publicationLabels={draft:'Unveröffentlicht',changes:'Unveröffentlichte Änderungen',published:'Veröffentlicht'}
export function PageTree({systems,initialSystem,initialPage=null}:{systems:System[];initialSystem:string;initialPage?:number|null}){
 const {config}=useConfig(),admin=config.routes.admin,api=config.routes.api,router=useRouter()
 const [system,setSystem]=useState(systems.find(s=>String(s.id)===initialSystem)?.id??systems[0]?.id)
 const reveal=useRef<number|null>(initialPage)
 const [highlighted,setHighlighted]=useState<number|null>(initialPage)
 const [data,setData]=useState<TreeData|null>(null),[error,setError]=useState(''),[query,setQuery]=useState(''),[loading,setLoading]=useState(true),[revision,setRevision]=useState(0)
 const [expanded,setExpanded]=useState<Set<number>>(new Set()),[edit,setEdit]=useState<Edit|null>(null),[notice,setNotice]=useState('')
 useEffect(()=>{
  if(!system){setLoading(false);return}
  const request=new AbortController();setLoading(true);setError('');setData(null);setEdit(null)
  fetch(`${api}/pages/handbook-tree?system=${system}`,{signal:request.signal,credentials:'same-origin',cache:'no-store'}).then(async r=>{const json=await r.json();if(!r.ok)throw Error(json.errors?.[0]?.message??'Der Seitenbaum konnte nicht geladen werden.');return json as TreeData}).then(result=>{if(request.signal.aborted)return;setData(result);const roots=buildPageTree(result.pages);const opened=new Set<number>(roots.length===1?[roots[0].id]:[]);if(result.system.home)opened.add(result.system.home);let current=result.pages.find(p=>p.id===reveal.current);const seen=new Set<number>();while(current?.parent&&!seen.has(current.parent)){seen.add(current.parent);opened.add(current.parent);current=result.pages.find(p=>p.id===current?.parent)}setExpanded(opened)}).catch(e=>{if(!request.signal.aborted)setError(e.message)}).finally(()=>{if(!request.signal.aborted)setLoading(false)})
  return()=>request.abort()
 },[system,revision,api])
 const roots=data?buildPageTree(data.pages):[],filtered=filterPageTree(roots,query)
 const issueCount=data?roots.flatMap(function walk(p):TreeNode[]{return [p,...p.children.flatMap(walk)]}).filter(p=>p.issue).length:0
 function selectSystem(value:string){setSystem(Number(value));reveal.current=null;setHighlighted(null);setQuery('');setNotice('');router.replace(`${admin}/handbook?system=${value}`)}
 function nodes(items:TreeNode[]){return <ul className="arve-tree-nodes">{items.map(p=>{const open=!!query.trim()||expanded.has(p.id),editorial=editorialStates.find(s=>s.value===p.editorialStatus)
  return <li key={p.id}><div className={'arve-tree-row'+(highlighted===p.id?' arve-tree-row-current':'')}>
   {p.children.length?<button type="button" className="arve-tree-toggle" disabled={!!query.trim()} title={query.trim()?'Trefferpfade bleiben während der Suche aufgeklappt.':undefined} aria-expanded={open} aria-label={`Unterseiten von ${p.title}`} onClick={()=>setExpanded(current=>{const next=new Set(current);if(next.has(p.id))next.delete(p.id);else next.add(p.id);return next})}>{open?'▾':'▸'}</button>:<span className="arve-tree-toggle"/>}
   <div className="arve-tree-page"><div className="arve-tree-title">{editorial&&editorial.value!=='checked'&&<span className={`arve-tree-dot arve-tree-dot-${editorial.value}`} role="img" title={`Redaktion: ${editorial.label}`} aria-label={`Redaktion: ${editorial.label}`}/>}<Link href={`${admin}/collections/pages/${p.id}`}>{p.title}</Link>{p.id===data?.system.home&&<span className="arve-tree-tag">Startseite</span>}</div>
   <div className="arve-tree-meta"><span>{pageTypeNames[p.pageType??'']??'Seite'}</span><span>{publicationLabels[p.publication]}</span>{p.issue&&<span className="arve-tree-issue">{p.issue}</span>}</div></div>
   {data?.editable&&<div className="arve-tree-row-actions"><button type="button" aria-label={`${p.title} einordnen`} onClick={()=>setEdit({page:p,parent:p.parent})}>Einordnen</button><button type="button" aria-label={`Unterseite von ${p.title} anlegen`} onClick={()=>setEdit({parent:p.id})}>Unterseite</button></div>}
  </div>{p.children.length>0&&open&&nodes(p.children)}</li>
 })}</ul>}
 return <main className="arve-page-tree" id="inhalt"><header><h1>Seitenbaum</h1><p>Seiten finden und innerhalb eines Design-Systems einordnen.</p></header>
 <div className="arve-tree-toolbar"><label>Design-System<select value={system??''} onChange={e=>selectSystem(e.target.value)}>{systems.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label><label>Seiten suchen<input type="search" placeholder="Titel, URL-Kennung oder Seitentyp" value={query} onChange={e=>setQuery(e.target.value)}/></label>{data?.editable&&<button type="button" className="arve-tree-primary" onClick={()=>setEdit({parent:null})}>Seite anlegen</button>}</div>
 {notice&&<p role="status">{notice}</p>}{error&&<div role="alert"><p>{error}</p><button onClick={()=>setRevision(v=>v+1)}>Erneut laden</button></div>}
 {loading?<p role="status">Seitenbaum wird geladen …</p>:!systems.length?<p>Noch kein Design-System vorhanden.</p>:data&&<>
 <div className="arve-tree-summary"><p>{data.pages.length} Seiten · {data.editable?'Gespeicherter Stand einschliesslich Entwürfen':'Veröffentlichte Seiten · nur lesen'}</p><div><button type="button" onClick={()=>setRevision(v=>v+1)}>Neu laden</button><button type="button" disabled={!!query.trim()} onClick={()=>setExpanded(new Set(data.pages.map(p=>p.id)))}>Alle aufklappen</button><button type="button" disabled={!!query.trim()} onClick={()=>setExpanded(new Set())}>Alle einklappen</button></div></div>
 {issueCount>0&&<p role="alert">{issueCount} Seiten haben eine unvollständige oder ungültige Zuordnung. Sie werden trotzdem angezeigt. Beim Einordnen bitte korrigieren.</p>}
 {filtered.length?nodes(filtered):<p>{query?'Keine passenden Seiten gefunden.':'In diesem System sind noch keine sichtbaren Seiten vorhanden.'}</p>}
 <p className="arve-tree-note">Einordnungen werden als Entwurf gespeichert. Die veröffentlichte Struktur ändert sich erst nach Prüfung und Veröffentlichung.</p>
 </>}
 {edit&&data&&<PlacementDialog key={`${system}-${edit.page?.id??'new'}-${edit.parent??'root'}`} edit={edit} data={data} api={api} onClose={()=>setEdit(null)} onSaved={(id,message)=>{setEdit(null);reveal.current=id;setHighlighted(id);setNotice(message);if(!edit.page)router.push(`${admin}/collections/pages/${id}`);else setRevision(v=>v+1)}}/>}
 </main>
}
function PlacementDialog({edit,data,api,onClose,onSaved}:{edit:Edit;data:TreeData;api:string;onClose:()=>void;onSaved:(id:number,message:string)=>void}){
 const ref=useRef<HTMLDialogElement>(null),[parent,setParent]=useState(edit.parent?String(edit.parent):''),[position,setPosition]=useState('last'),[title,setTitle]=useState(''),[slug,setSlug]=useState(''),[manualSlug,setManualSlug]=useState(false),[pageType,setPageType]=useState('guide'),[busy,setBusy]=useState(false),[error,setError]=useState('')
 useEffect(()=>{ref.current?.showModal()},[])
 const excluded=edit.page?unavailableParents(data.pages,edit.page.id):new Set<number>()
 const paths=new Map<number,string>();function walk(nodes:TreeNode[],prefix:string){for(const node of nodes){const path=prefix?`${prefix} / ${node.title}`:node.title;paths.set(node.id,path);walk(node.children,path)}}walk(buildPageTree(data.pages),'')
 async function save(e:React.FormEvent){e.preventDefault();if(busy)return;setBusy(true);setError('');try{
  const r=await fetch(`${api}/pages/handbook-tree`,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({system:data.system.id,parent:parent?Number(parent):null,position,...(edit.page?{page:edit.page.id,expectedUpdatedAt:edit.page.updatedAt}:{title,slug,pageType})})});const result=await r.json();if(!r.ok)throw Error(result.errors?.[0]?.message??'Die Änderung konnte nicht gespeichert werden.');onSaved(result.id,result.message)
 }catch(e){setError(e instanceof Error?e.message:'Die Änderung konnte nicht gespeichert werden.')}finally{setBusy(false)}}
 return <dialog ref={ref} className="arve-tree-dialog" aria-labelledby="tree-dialog-title" onCancel={e=>{if(busy)e.preventDefault();else onClose()}} onClose={onClose}><form onSubmit={save}><h2 id="tree-dialog-title">{edit.page?'Seite einordnen':'Seite anlegen'}</h2>{edit.page&&<p>{edit.page.title}</p>}<fieldset disabled={busy}>
 {!edit.page&&<><label>Titel<input autoFocus required maxLength={512} value={title} onChange={e=>{setTitle(e.target.value);if(!manualSlug)setSlug((data.system.slug+'-'+e.target.value.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-+$/,'')).slice(0,160))}}/></label><label>URL-Kennung<input required pattern="[a-z][a-z0-9-]*" maxLength={160} value={slug} onChange={e=>{setManualSlug(true);setSlug(e.target.value)}}/></label><label>Seitentyp<select value={pageType} onChange={e=>setPageType(e.target.value)}>{Object.entries(pageTypeNames).map(([key,name])=><option key={key} value={key}>{name}</option>)}</select></label></>}
 <label>Übergeordnete Seite<select autoFocus={!!edit.page} value={parent} onChange={e=>setParent(e.target.value)}><option value="">Oberste Ebene</option>{data.pages.filter(p=>!excluded.has(p.id)).sort((a,b)=>(paths.get(a.id)??a.title).localeCompare(paths.get(b.id)??b.title,'de')).map(p=><option key={p.id} value={p.id}>{p.title}{p.parent&&paths.get(p.parent)?` · ${paths.get(p.parent)}`:''}</option>)}</select></label>
 <label>Position<select value={position} onChange={e=>setPosition(e.target.value)}><option value="last">Am Ende dieses Bereichs</option><option value="first">Am Anfang dieses Bereichs</option></select></label>
 </fieldset><p>Als Entwurf speichern. Die öffentliche Seite und ihre Adresse bleiben bis zur Veröffentlichung unverändert. Bei hierarchischen URLs kann eine neue Zuordnung später auch die Adressen von Unterseiten ändern.</p>{error&&<p role="alert">{error}</p>}<footer><button type="button" disabled={busy} onClick={onClose}>Abbrechen</button><button type="submit" className="arve-tree-primary" disabled={busy}>{busy?'Wird gespeichert …':edit.page?'Einordnung speichern':'Anlegen und bearbeiten'}</button></footer></form></dialog>
}
