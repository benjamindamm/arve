'use client'
import {useEffect, useId, useState} from 'react'
import Link from 'next/link'
import type {Page} from '../payload-types'
import {Input} from '../components/ui/input'
import {NativeSelect} from './native-select'
import {patternCatalog, filterPatterns} from './pattern-catalog'
import {blockAnchor} from './content-outline'
import {normalizeCatalogue} from './component-catalogue-data'
import './pattern-catalogue.css'

type Guide = {title:string; summary?:string | null; path:string}
/** The same published blocks remain available through MCP; the catalogue reveals detail on demand. */
export function PatternCatalogue({content,guides=[]}:{content:Page['content'];guides?:Guide[]}) {
  const id=useId(),[query,setQuery]=useState(''),[category,setCategory]=useState('')
  const patterns=patternCatalog(content)
  const categories=[...new Set(patterns.map(entry=>entry.category))]
  const found=filterPatterns(patterns,query,category)
  const terms=normalizeCatalogue(query).trim().split(/\s+/).filter(Boolean)
  const foundGuides=guides.filter(guide=>terms.every(term=>normalizeCatalogue(guide.title+' '+(guide.summary??'')).includes(term)))
  useEffect(()=>{
    const reveal=()=>{
      let target:HTMLElement|null=null
      try {target=document.getElementById(decodeURIComponent(window.location.hash.slice(1)))} catch {return}
      if(!target)return
      for(let node:HTMLElement|null=target;node;node=node.parentElement)if(node instanceof HTMLDetailsElement)node.open=true
    }
    reveal();window.addEventListener('hashchange',reveal)
    return ()=>window.removeEventListener('hashchange',reveal)
  },[])
  return <div className="pattern-catalogue">
    <div className="pattern-search">
      <label htmlFor={id}>Pattern suchen</label>
      <Input id={id} type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Nach Aufgabe, Begriff oder Kennung suchen"/>
    </div>
    {guides.length>0&&<section aria-labelledby={id+'-guides'} className="pattern-guides">
      <h2 id={id+'-guides'}>Gestaltungsregeln</h2>
      {foundGuides.length?<ul>{foundGuides.map(guide=><li key={guide.path}><Link href={guide.path}><strong>{guide.title}</strong>{guide.summary&&<span>{guide.summary}</span>}<span aria-hidden="true" className="pattern-guide-arrow">→</span></Link></li>)}</ul>:<p>Keine passende Fachseite gefunden.</p>}
    </section>}
    {patterns.length>0&&<section aria-labelledby={id+'-observations'}>
      <div className="pattern-catalogue-heading"><div><h2 id={id+'-observations'}>Beobachtete Abläufe</h2><p>Ideen für wiederkehrende Aufgaben. Noch keine freigegebenen UX-Regeln.</p></div><div className="pattern-category"><label htmlFor={id+'-category'}>Kategorie</label><NativeSelect id={id+'-category'} value={category} onChange={event=>setCategory(event.target.value)}><option value="">Alle Kategorien</option>{categories.map(value=><option key={value} value={value}>{value}</option>)}</NativeSelect></div></div>
      <div className="pattern-results"><p role="status">{found.length} von {patterns.length} Abläufen</p>{(query||category)&&<button type="button" onClick={()=>{setQuery('');setCategory('')}}>Suche zurücksetzen</button>}</div>
      {!found.length&&<p className="pattern-empty">Kein passender Ablauf. Versuche einen anderen Begriff oder wähle „Alle Kategorien“.</p>}
      {categories.map(group=>{
        const entries=found.filter(entry=>entry.category===group)
        if(!entries.length)return null
        return <section className="pattern-group" key={group} aria-label={group}><h3>{group}</h3><div className="pattern-entries">{entries.map(entry=>{
          const original=content?.find(block=>block.blockType==='workflowStudy'&&block.blockName===entry.id)
          return <details key={entry.id} className="pattern-entry" id={original?blockAnchor(original):entry.id}>
            <summary><span><strong>{entry.title}</strong><span className="pattern-task">{entry.task}</span></span><span className="pattern-entry-mark" aria-hidden="true">+</span></summary>
            <div className="pattern-entry-detail"><ol>{entry.steps.map((step,index)=><li key={step.id??index}><strong>{step.title}</strong><p>{step.description}</p>{step.next&&<p>Weiter: {step.next}</p>}</li>)}</ol><details className="pattern-evidence"><summary>Beobachtung und Grenzen <span>{entry.id}</span></summary><p>{entry.observations}</p>{entry.tags.length>0&&<p>Tags: {entry.tags.join(', ')}</p>}</details></div>
          </details>
        })}</div></section>
      })}
    </section>}
  </div>
}
