import type {CSSProperties} from 'react'
import {fontStackPattern,metric,within,validTypeSample,validSpacingExample,type TypographyData,type TypeSample,type SpacingScaleData,type SpacingExampleData} from './type-spacing-data'
function recipe(row:TypeSample){return `${metric(row.sizeRem)} rem · ${row.weight}${row.italic?' kursiv':''} · Zeilenhöhe ${metric(row.lineHeight)} · Laufweite ${metric(row.letterSpacingEm)} em${row.maxWidthCh!=null?` · bis ${row.maxWidthCh} ch`:''}`}
function sampleStyle(row:TypeSample):CSSProperties{return {fontSize:row.sizeRem+'rem',fontWeight:row.weight,lineHeight:row.lineHeight,letterSpacing:row.letterSpacingEm+'em',fontStyle:row.italic?'italic':'normal',maxWidth:row.maxWidthCh?row.maxWidthCh+'ch':undefined,fontSynthesis:'none'}}
export function TypographySpecimen(block:TypographyData){
  const valid=fontStackPattern.test(block.fontFamily)&&block.samples.every(validTypeSample)&&(block.gapRem==null||within(block.gapRem,0,6))
  return <section className="typography-specimen"><h2>{block.title}</h2>{block.description&&<p>{block.description}</p>}
    <p className="specimen-note">Angeforderte Schrift: <code>{block.fontFamily}</code>. Die Probe lädt keine Schriftdatei.</p>
    {!valid?<p>Werte für die Schriftprobe ergänzen oder korrigieren.</p>:block.mode==='composition'?<>
      <div lang="de" className="type-composition" style={{fontFamily:block.fontFamily,gap:(block.gapRem??1)+'rem'}}>{block.samples.map((row,i)=><p key={i} className="type-sample" style={sampleStyle(row)}>{row.sample}</p>)}</div>
      <details className="type-recipe-details"><summary>Textrollen und Werte ({block.samples.length})</summary><dl className="type-recipe-list">{block.samples.map((row,i)=><div key={i}><dt>{row.role}</dt><dd>{recipe(row)}{row.usage&&<span>{row.usage}</span>}</dd></div>)}</dl></details>
    </>:<ul className="type-sample-list">{block.samples.map((row,i)=><li key={i}><h3>{row.role}</h3><div lang="de" className="type-sample-area" style={{fontFamily:block.fontFamily}}><p className="type-sample" style={sampleStyle(row)}>{row.sample}</p></div><div className="type-sample-meta"><p>{recipe(row)}</p>{row.usage&&<p>{row.usage}</p>}</div></li>)}</ul>}
    <p className="specimen-note">Die verfügbare Schrift und ihre Schnitte hängen von Projekt und Gerät ab. rem und ch sind relative Einheiten.{block.source&&<> {block.source}</>}</p>
  </section>
}
export function SpacingScale(block:SpacingScaleData){
  const valid=block.steps.every(step=>within(step.valueRem,0,16))
  const max=valid?Math.max(...block.steps.map(step=>step.valueRem)):0
  return <section className="spacing-scale"><h2>{block.title}</h2>{block.description&&<p>{block.description}</p>}
    {!valid?<p>Abstandswerte ergänzen oder korrigieren.</p>:<div className="specimen-scroll" role="region" aria-label="Abstandsskala, bei Bedarf seitlich scrollbar" tabIndex={0}>
      <ul className="spacing-scale-list" style={{minWidth:`calc(${max}rem + 8rem)`}}>{block.steps.map((step,i)=><li key={i}><div><h3>{step.name}</h3><code>{metric(step.valueRem)} rem</code>{step.token&&<span>{step.token}</span>}</div><div className="spacing-scale-track"><span aria-hidden="true" className="spacing-scale-bar" style={{width:step.valueRem+'rem'}}/>{step.usage&&<p>{step.usage}</p>}</div></li>)}</ul>
    </div>}
    <p className="specimen-note">Balken in rem, relativ zur Root-Schriftgrösse. Bei Bedarf seitlich scrollen.{block.source&&<> {block.source}</>}</p>
  </section>
}
export function SpacingExample(block:SpacingExampleData){
  const valid=validSpacingExample(block)
  const values=[['Innenabstand',block.paddingRem],['Label zu Wert',block.labelGapRem],['Wert zu Hilfe',block.helpGapRem],['Zwischen Feldgruppen',block.groupGapRem],['Zum Umfeld',block.outerGapRem]] as const
  return <section className="spacing-example"><h2>{block.title}</h2>{block.description&&<p>{block.description}</p>}
    <dl className="spacing-legend">{values.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{metric(value)} rem</dd></div>)}</dl>
    {!valid?<p>Abstandswerte ergänzen oder korrigieren.</p>:<div className="specimen-scroll" role="region" aria-label="Statische Abstandsprobe, bei Bedarf seitlich scrollbar" tabIndex={0}>
      <div className="spacing-scene" style={{gap:block.outerGapRem+'rem',minWidth:`calc(${block.paddingRem*2}rem + 12rem)`}}>
        <p className="spacing-neighbor">Benachbarter Bereich</p>
        <div className="spacing-inset" style={{padding:block.paddingRem+'rem'}}><div className="spacing-groups" style={{gap:block.groupGapRem+'rem'}}>{block.groups.map((group,i)=><div className="spacing-group" key={i}>
          <div className="spacing-label-value" style={{gap:block.labelGapRem+'rem'}}><p className="spacing-label">{group.label}</p><p className="spacing-value">{group.value}</p></div>
          {group.help&&<p className="spacing-help" style={{marginBlockStart:block.helpGapRem+'rem'}}>{group.help}</p>}
        </div>)}</div></div>
        <p className="spacing-neighbor">Nächster Bereich</p>
      </div>
    </div>}
    <p className="specimen-note">Statische Feldskizze: markierter Innenraum und freie Abstände zeigen unterschiedliche Beziehungen. Keine bedienbaren Eingaben.{block.source&&<> {block.source}</>}</p>
  </section>
}
