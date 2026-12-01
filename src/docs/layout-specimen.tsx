import type {CSSProperties} from 'react'
import {metric} from './type-spacing-data'
import {hasNarrowLayout,layoutSpecimenIssue,regionLabels,type LayoutSpecimenData} from './layout-specimen-data'
function Map({block,narrow,compare}:{block:LayoutSpecimenData;narrow:boolean;compare:boolean}){
  const aside=block.regions.some(r=>r.role==='aside')
  const columns=block.arrangement==='grid'?(narrow?block.narrowColumns: block.columns)??1:block.arrangement==='main-sidebar'&&aside&&!narrow?2:1
  const style:CSSProperties={gridTemplateColumns:block.arrangement==='main-sidebar'&&aside&&!narrow?`minmax(0,${block.containerMaxRem-block.sidebarRem!-block.gapRem}fr) minmax(0,${block.sidebarRem}fr)`:`repeat(${columns},minmax(0,1fr))`,gap:`${(narrow?block.narrowGapRem??block.gapRem:block.gapRem)/block.containerMaxRem*100}cqi`}
  return <figure className={`layout-probe-view ${narrow?'layout-view-narrow':'layout-view-wide'} ${columns>1?'layout-view-multiple':''} ${compare?'layout-has-comparison':''}`}>
    <figcaption>{compare?(narrow?'Schmale Anordnung':'Breite Anordnung'):'Anordnung'}{narrow&&block.breakpointRem!=null&&<span>Unter {metric(block.breakpointRem)} rem Inhaltsbreite</span>}{compare&&!narrow&&columns>1&&<span className="layout-mobile-caption">Bereichsnamen; vollständige Inhalte in der schmalen Anordnung.</span>}</figcaption>
    <div className="layout-probe-scroll" role="region" aria-label={`${narrow?'Schmales':'Breites'} Layoutschema, bei Bedarf scrollbar`} tabIndex={0}>
      <div className="layout-probe-map" style={style}>{block.regions.map((r,i)=>{
        const full=['header','navigation','footer'].includes(r.role)
        const width=block.arrangement==='single'&&r.role==='main'&&!narrow?`${block.singleMaxRem!/block.containerMaxRem*100}%`:undefined
        return <div key={i} className={'layout-probe-region layout-region-'+r.role} style={{gridColumn:full?'1 / -1':undefined,width,justifySelf:width?'center':undefined}}>
          <span className="layout-probe-role">{regionLabels[r.role]}</span><h3>{r.label}</h3>
          {r.content&&<p className="layout-probe-content">{r.content}</p>}
          {r.actionLabel&&<p className="layout-probe-action">Vorgesehene Aktion: <strong>{r.actionLabel}</strong></p>}
        </div>
      })}</div>
    </div>
  </figure>
}
export function LayoutSpecimen(block:LayoutSpecimenData){
  const issue=layoutSpecimenIssue(block),compare=!issue&&hasNarrowLayout(block)
  const values=issue?[]:[['Container maximal',`${metric(block.containerMaxRem)} rem`],['Bereichsabstand breit',`${metric(block.gapRem)} rem`],
    ...(block.arrangement==='main-sidebar'&&block.regions.some(r=>r.role==='aside')?[['Hauptinhalt mindestens',`${metric(block.mainMinRem!)} rem`],['Zusatzinfos breit',`${metric(block.sidebarRem!)} rem`]]:[]),
    ...(block.arrangement==='grid'?[['Spalten breit',String(block.columns)],['Spalten schmal',block.narrowColumns!=null?String(block.narrowColumns):'Offen']]:[]),
    ...(block.singleMaxRem!=null?[['Einzelbereich maximal',`${metric(block.singleMaxRem)} rem`]]:[]),
    ...(block.breakpointRem!=null?[['Umbruch bei',`${metric(block.breakpointRem)} rem Inhaltsbreite`]]:[]),
    ...(compare?[['Bereichsabstand schmal',`${metric(block.narrowGapRem!)} rem`]]:[])]
  return <section className="layout-specimen"><h2>{block.title}</h2>{block.description&&<p>{block.description}</p>}
    {issue?<p>Layoutprobe ergänzen oder korrigieren: {issue}</p>:<>
      <p className="layout-probe-note">Schematische Anordnung. Die dargestellte Grösse ist kein Massstab für die festgelegten rem-Werte.</p>
      <dl className="layout-probe-values">{values.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className={'layout-probe-views '+(compare?'layout-probe-compare':'')}><Map block={block} narrow={false} compare={compare}/>{compare&&<Map block={block} narrow compare/>}</div>
      <p className="layout-probe-order">Lesereihenfolge: {block.regions.map(r=>r.label).join(' → ')}</p>
      {block.behavior&&<p>{block.behavior}</p>}
    </>}
    {block.source&&<p className="layout-probe-note">{block.source}</p>}
  </section>
}
