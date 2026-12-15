import type {ComponentRelease} from './component-release'
import {type ExternalSource} from './external-sources'
import type {ReactNode} from 'react'
import type {Editorial} from './editorial'
import {Badge} from '../components/ui/badge'
import { EditorialDraftActions, PublishedEditorialActions } from './editorial-actions'
import type { DraftPageActions } from './editorial-preview-paths'
import { staticPublication } from './site-path'
import './editorial.css'

export function EditorialBadge({editorial,compact=false}:{editorial:Editorial;compact?:boolean}){
 const status=editorial.status??'unassigned'
 if(compact&&status==='checked')return null
 if(compact)return <span className="editorial-dot" data-status={status} role="img" aria-label={'Redaktion: '+editorial.label} title={'Redaktion: '+editorial.label}/>
 return <Badge variant="outline" className="editorial-badge gap-1.5 rounded-sm border-[var(--editorial-color)] px-2 py-1 text-[0.8rem] leading-[1.4] font-medium text-foreground" data-status={status}><i aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[var(--editorial-color)]"/>{editorial.label}</Badge>
}
export function EditorialPage({editorial,children,className='',as:Tag='article',demo=false,externalLinks=[],componentRelease,heading,pageId,draft}:{pageId?:number;draft?:DraftPageActions;heading?:ReactNode;componentRelease?:ComponentRelease|null;externalLinks?:ExternalSource[];editorial:Editorial;children:ReactNode;className?:string;as?:'article'|'section';demo?:boolean}){
 return <Tag className={'editorial-page '+className} data-status={editorial.status??'unassigned'}>
  {heading}
  <div className="editorial-bar">
    <div className="editorial-meta">
      {draft && <strong className="editorial-preview-label">Entwurfs&shy;vorschau</strong>}
      <small>{demo?'Demo · redaktioneller Stand':'Redaktioneller Stand'}</small>
      <EditorialBadge editorial={editorial}/>
    </div>
    {draft ? <EditorialDraftActions draft={draft}/> : !staticPublication && pageId ? <PublishedEditorialActions pageId={pageId}/> : null}
  </div>
  {(editorial.note||editorial.owner)&&<div className="editorial-context" data-review-field="context">{editorial.note&&<p><strong>{editorial.status==='clarify'?'Offen:':'Redaktion:'} </strong>{editorial.note}</p>}{editorial.owner&&<p>Zuständig: {editorial.owner}</p>}</div>}
  {externalLinks.length>0 && <div className="editorial-sources" data-review-field="externalLinks">
    <div className="page-sources-desktop"><p>Quellen</p><SourceLinks links={externalLinks}/></div>
    <details className="page-sources-mobile"><summary>Quellen ({externalLinks.length})</summary><SourceLinks links={externalLinks}/></details>
  </div>}
  {children}
  <PageStand release={componentRelease}/>
 </Tag>
}

function SourceLinks({links}:{links:ExternalSource[]}){
 return <nav className="page-sources" aria-label="Externe Quellen">{links.map((source,index)=><a className="page-source-link" key={source.url+index} href={source.url} target="_blank" rel="noopener noreferrer" aria-label={source.label+" (öffnet in neuem Tab)"}><SourceIcon type={source.type}/><span>{source.label}</span><svg className="page-source-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 5 11M3 5v8h8"/></svg></a>)}</nav>
}

function SourceIcon({type}:{type:ExternalSource['type']}){return <svg className="page-source-icon" viewBox="0 0 20 20" aria-hidden="true">{type==='figma'?<><circle cx="7" cy="4" r="3"/><circle cx="13" cy="4" r="3"/><circle cx="7" cy="10" r="3"/><circle cx="13" cy="10" r="3"/><path d="M4 13h6v3a3 3 0 0 1-6 0Z"/></>:type==='storybook'||type==='documentation'?<><path d="M3 3h6l1 1 1-1h6v13h-6l-1 1-1-1H3Z M10 4v13"/></>:type==='repository'?<path d="m7 5-5 5 5 5m6-10 5 5-5 5M11 3l-2 14"/>:<path d="m8 12 4-4m-5-1 2-2a3 3 0 0 1 4 4l-2 2m-2-2-2 2a3 3 0 0 0 4 4l2-2"/>}</svg>}

function PageStand({release}:{release?:ComponentRelease|null}){
 const libraries=release?.libraries??[]
 const version=release?.version
 return <footer className="page-stand">
  <h2>Quelle und Stand</h2>
  {version?<p className="page-stand-release">Dokumentationsstand <strong>{version}</strong></p>:!libraries.length?<p className="page-stand-release">Stand nicht deklariert.</p>:null}
  {!!libraries.length&&<ul>{libraries.map((library,i)=><li key={i}><span>{library.library}{library.platform?<small> · {library.platform}</small>:null}</span> <strong>{library.version}</strong></li>)}</ul>}
  <p className="page-stand-note">Zielstand der Dokumentation, keine technische Freigabe einzelner Komponenten.</p>
 </footer>
}
