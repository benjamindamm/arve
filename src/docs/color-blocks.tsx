import {contrastNumber,contrastTarget} from './contrast'
import {isOpaqueColor,pairAssessment,type ColorPaletteData,type ContrastComparisonData,type ContrastPair} from './color-block-data'

export function ColorPalette({title,description,colors,source}:ColorPaletteData){
  return <section className="color-palette">
    <h2>{title}</h2>{description&&<p>{description}</p>}
    <ul className="color-palette-grid">{colors.map((color,index)=><li key={index}>
      <div className="color-palette-swatch" aria-hidden="true" style={isOpaqueColor(color.value)?{backgroundColor:color.value}:undefined}/>
      <div className="color-palette-label"><h3>{color.name}</h3><code>{color.value}</code>{color.token&&<span>{color.token}</span>}{color.usage&&<p>{color.usage}</p>}</div>
    </li>)}</ul>
    {source&&<p className="color-block-source">{source}</p>}
  </section>
}
function PairPreview({pair}:{pair:ContrastPair}){
  if(!isOpaqueColor(pair.foreground)||!isOpaqueColor(pair.background))return <div className="contrast-pair-preview">Farbwerte prüfen</div>
  const {foreground,background,preview,sample}=pair
  if(preview==='action')return <div className="contrast-pair-preview" aria-hidden="true"><span className="contrast-pair-action" style={{color:foreground,backgroundColor:background}}>{sample||'Beispielaktion'}</span></div>
  if(preview==='boundary'||preview==='focus')return <div className="contrast-pair-preview" aria-hidden="true" style={{backgroundColor:background}}><span className={'contrast-pair-'+preview} style={{borderColor:foreground}}/></div>
  return <div className="contrast-pair-preview contrast-pair-text" aria-hidden="true" style={{color:foreground,backgroundColor:background}}>{sample||'Beispieltext'}</div>
}
export function ContrastComparison({title,description,pairs,source,initiallyVisible}:ContrastComparisonData){
  const visible=Number.isFinite(initiallyVisible)?Math.max(1,Math.trunc(initiallyVisible!)):4
  const cards=pairs.map((pair,index)=>{
      const result=pairAssessment(pair)
      return <li key={index} className="contrast-pair-card">
        <h3>{pair.label}</h3><PairPreview pair={pair}/>
        <p className="contrast-pair-result" data-result={result.meetsTarget==null?'open':result.meetsTarget?'pass':'fail'}><strong>{result.ratio==null?'Offen':contrastNumber(result.ratio)+':1'}</strong><span>{result.label}</span></p>
        {pair.sample&&<p className="contrast-pair-sample">Beispiel: {pair.sample}</p>}
        <dl><div><dt>{pair.preview==='focus'?'Fokusmarkierung':pair.preview==='boundary'?'Kontur':'Text'}</dt><dd>{pair.foregroundName} <code>{pair.foreground}</code></dd></div>
          <div><dt>Angrenzende Fläche</dt><dd>{pair.backgroundName} <code>{pair.background}</code></dd></div>
          <div><dt>Gewähltes Ziel</dt><dd>{result.target==null?'Noch nicht festgelegt':contrastTarget(result.target)+':1'}</dd></div></dl>
        {pair.context&&<p className="contrast-pair-context">{pair.context}</p>}
      </li>
    })
  return <section className="contrast-comparison">
    <h2>{title}</h2>{description&&<p>{description}</p>}
    <ul className="contrast-pair-grid">{cards.slice(0,visible)}</ul>
    {cards.length>visible&&<details className="contrast-pair-more"><summary>Weitere Vergleiche ({cards.length-visible})</summary><ul className="contrast-pair-grid">{cards.slice(visible)}</ul></details>}
    <p className="color-block-source">Berechnet für opake sRGB-Farbpaare. Das Ergebnis gilt für das gezeigte Paar, nicht für die gesamte Komponente.{source&&<> {source}</>}</p>
  </section>
}
