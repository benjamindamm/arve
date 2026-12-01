import type {CSSProperties} from 'react'
import {componentSpecimenIssue,stateNames,type ComponentSpecimenData,type SpecimenSample} from './component-specimen-data'
function Sample({block,sample:s}:{block:ComponentSpecimenData;sample:SpecimenSample}){
 const r={...block.recipe,...Object.fromEntries(Object.entries(s).filter(([k,v])=>v!=null&&['minHeightRem','paddingXRem','radiusRem','background','foreground','border'].includes(k)))}
 const style=Object.fromEntries(Object.entries(r).map(([k,v])=>['--cprobe-'+k,typeof v==='number'?v+(k.endsWith('Px')?'px':'rem'):v])) as CSSProperties
 const error=s.state.startsWith('invalid'),focused=s.state.includes('focus')||s.state==='focus'
 const classes='cprobe-control'+(error?' cprobe-invalid':'')+(focused?' cprobe-focus':'')+(s.state==='hover'?' cprobe-hover':'')
 const props={className:classes,disabled:s.state==='disabled',readOnly:s.state==='readonly','aria-invalid':error||undefined}
 return <figure className="cprobe-sample" style={style}><figcaption><strong>{s.title}</strong><span>{s.variant} · {stateNames[s.state]}</span></figcaption>
 <div className="cprobe-preview" inert aria-hidden="true"><div className="cprobe-field"><span className="cprobe-label">{s.label}</span>
 {block.kind==='input'?<input {...props} value={s.value??''} readOnly/>:block.kind==='textarea'?<textarea {...props} value={s.value??''} readOnly rows={3}/>:block.kind==='button'?<button {...props} type="button">{s.value||s.label}</button>:<input {...props} type="checkbox" checked={s.checked??false} readOnly/>}
 {s.help&&<span className="cprobe-help">{s.help}</span>}{error&&<span className="cprobe-error">{s.error}</span>}</div></div>
 <p className="cprobe-equivalent">{s.label}: {block.kind==='checkbox'?(s.checked?'ausgewählt':'nicht ausgewählt'):s.value||'leer'}{s.help&&` · ${s.help}`}{error&&` · ${s.error}`}</p>
 {s.reason&&<p className="cprobe-reason">{s.reason}</p>}
 </figure>
}
export function ComponentSpecimen(block:ComponentSpecimenData){
 const issue=componentSpecimenIssue(block)
 if(issue)return <section><h2>{block.title}</h2><p>Probe noch unvollständig: {issue}</p></section>
 return <section className="component-specimen"><h2>{block.title}</h2>{block.description&&<p>{block.description}</p>}<p className="cprobe-scope">Statische Gestaltungsproben · {block.axis==='states'?'Eine Variante, verschiedene Zustände':'Varianten im selben Zustand'}</p>
 <div className="cprobe-grid">{block.samples.slice(0,4).map((s,i)=><Sample key={i} block={block} sample={s}/>)}</div>
 {block.samples.length>4&&<details><summary>Weitere {block.samples.length-4} Proben</summary><div className="cprobe-grid">{block.samples.slice(4).map((s,i)=><Sample key={i} block={block} sample={s}/>)}</div></details>}
 {block.source&&<p className="cprobe-source">{block.source}</p>}</section>
}
