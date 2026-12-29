import {ColorText, ColorValue} from './color-value'
import {contrastNumber,contrastTarget} from './contrast'
import {contrastSample,isInfoContour,gradientEndpoints,isOpaqueColor,pairAssessment,type ColorPaletteData,type ContrastComparisonData,type ContrastPair} from './color-block-data'

export function ColorPalette({title,description,colors,source,blockName}:ColorPaletteData){
  const scale=blockName==='tone-scale'||blockName?.startsWith('tone-scale-')
  return <section className="color-palette" data-compact={scale||undefined} data-roles={blockName==='color-roles'||undefined}>
    <h2>{title}</h2>{description&&<p><ColorText text={description}/></p>}
    <ul className="color-palette-grid">{colors.map((color,index)=><li key={index}>
      <div className="color-palette-swatch" aria-hidden="true" style={isOpaqueColor(color.value)?{backgroundColor:color.value}:undefined}/>
      <div className="color-palette-label"><h3>{color.name}</h3><code>{color.value}</code>{color.token&&<span>{color.token}</span>}{color.usage&&<p><ColorText text={color.usage}/></p>}</div>
    </li>)}</ul>
    {source&&<p className="color-block-source"><ColorText text={source}/></p>}
  </section>
}
function PairPreview({pair}:{pair:ContrastPair}){
  if(!isOpaqueColor(pair.foreground)||!isOpaqueColor(pair.background))return <div className="contrast-pair-preview">Farbwerte prüfen</div>
  const {foreground,background,preview,sample}=pair
  if(isInfoContour(pair))return <div className="contrast-pair-preview" aria-hidden="true" style={{color:foreground,backgroundColor:background}}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" focusable="false"><circle cx="12" cy="12" r="10"/><path d="M12 11v5 M12 7.5v.1"/></svg></div>
  if(preview==='action')return <div className="contrast-pair-preview" aria-hidden="true"><span className="contrast-pair-action" style={{color:foreground,backgroundColor:background}}>{sample||'Beispielaktion'}</span></div>
  if(preview==='boundary'||preview==='focus')return <div className="contrast-pair-preview" aria-hidden="true" style={{backgroundColor:background}}><span className={'contrast-pair-'+preview} style={{borderColor:foreground}}/></div>
  return <div className="contrast-pair-preview contrast-pair-text" aria-hidden="true" style={{color:foreground,backgroundColor:background}}>{sample||'Beispieltext'}</div>
}
export function ContrastComparison({title,description,pairs,source,initiallyVisible,blockName}:ContrastComparisonData){
  const gradient=gradientEndpoints({blockName,pairs})
  const compact=!!gradient||blockName==='contrast-pairs'||blockName?.startsWith('contrast-pairs-')
  const visible=Number.isFinite(initiallyVisible)?Math.max(1,Math.trunc(initiallyVisible!)):4
  const cards=pairs.map((pair,index)=>{
      const result=pairAssessment(pair)
      const sample=contrastSample(pair)
      return <li key={index} className="contrast-pair-card">
        <h3>{pair.label}</h3>{!(gradient && index<2)&&<PairPreview pair={pair}/>}
        <p className="contrast-pair-result" data-result={result.meetsTarget==null?'open':result.meetsTarget?'pass':'fail'}><strong>{result.ratio==null?'Offen':contrastNumber(result.ratio)+':1'}</strong><span>{result.label}</span></p>
        {sample&&<p className={compact?'sr-only':'contrast-pair-sample'}>{sample}</p>}
        {compact?<p className="contrast-values"><span>{pair.foregroundName} <code><ColorValue value={pair.foreground}/></code></span> <span>auf {pair.backgroundName} <code><ColorValue value={pair.background}/></code></span>{result.target!=null&&<small>Ziel {contrastTarget(result.target)}:1</small>}</p>:<dl><div><dt>{isInfoContour(pair)?'Symbol':pair.preview==='focus'?'Fokusmarkierung':pair.preview==='boundary'?'Kontur':'Text'}</dt><dd>{pair.foregroundName} <code><ColorValue value={pair.foreground}/></code></dd></div>
          <div><dt>Angrenzende Fläche</dt><dd>{pair.backgroundName} <code><ColorValue value={pair.background}/></code></dd></div>
          <div><dt>Gewähltes Ziel</dt><dd>{result.target==null?'Noch nicht festgelegt':contrastTarget(result.target)+':1'}</dd></div></dl>}
        {pair.context&&<p className="contrast-pair-context"><ColorText text={pair.context}/></p>}
      </li>
    })
  return <section className="contrast-comparison" data-compact={compact||undefined}>
    <h2>{title}</h2>{description&&<p><ColorText text={description}/></p>}
    {gradient&&<div className="contrast-endpoints" aria-hidden="true" style={{background:'linear-gradient(90deg,'+gradient.start+' 22%, '+gradient.end+' 78%)',color:gradient.foreground}}>
      <span>{gradient.sample}</span><span>{gradient.sample}</span>
    </div>}
    <ul className="contrast-pair-grid">{cards.slice(0,visible)}</ul>
    {cards.length>visible&&<details className="contrast-pair-more"><summary>Weitere Vergleiche ({cards.length-visible})</summary><ul className="contrast-pair-grid">{cards.slice(visible)}</ul></details>}
    <p className="color-block-source">Berechnet für opake sRGB-Farbpaare. Das Ergebnis gilt für das gezeigte Paar, nicht für die gesamte Komponente.{source&&<> <ColorText text={source}/></>}</p>
  </section>
}
