import type {CSSProperties} from 'react'
import palette from './foundation-colors.json'
import {contrastNumber,contrastTarget,evaluateContrast,foundationContrastTargets,type ContrastKind} from './contrast'
type Theme='light'|'dark'
export function ContrastResult({foreground,background,kind='text',label,showPair=false}:{foreground:string;background:string;kind?:ContrastKind;label?:string;showPair?:boolean}){
 const result=evaluateContrast(foreground,background,foundationContrastTargets[kind])
 const targetLabel={text:'Textziel',boundary:'Grenzziel',focus:'Fokusziel'}[kind]
 return <div className="cp-contrast-result" data-result={result.meetsTarget?'met':'below'}>
  {label&&<span className="cp-contrast-subject">{label}</span>}
  {showPair&&<code>{foreground} auf {background}</code>}
  <div><strong>{contrastNumber(result.ratio)}:1</strong><span>{targetLabel} {contrastTarget(result.target)}:1 {result.meetsTarget?'erreicht':'unterschritten'}</span></div>
 </div>
}
export function FieldContrastExamples({theme}:{theme:Theme}){
 const n=palette.neutral[theme],error=palette.roles.find(r=>r.id==='error')![theme]
 return <div className="cp-field-comparison">{(['normal','focus','error'] as const).map(state=><figure key={state}>
  <figcaption>{state==='normal'?'Ohne Fokus':state==='focus'?'Mit Fokus':'Fokus und Fehler'}</figcaption>
  <div className="cp-contrast-field" data-focus={state!=='normal'} style={{background:n.background,color:n.foreground,borderColor:state==='error'?error.border:n.border,'--cp-field-focus':n.focus} as CSSProperties}>
   <span>E-Mail-Adresse</span><strong>{state==='error'?'alex.example.ch':'alex@example.ch'}</strong>
  </div>
  {state==='error'&&<p className="cp-field-error" style={{color:error.foreground}}>Ergänze das @ in der Adresse.</p>}
  {state!=='focus'&&<ContrastResult foreground={state==='error'?error.border:n.border} background={n.background} kind="boundary" label="Feldgrenze auf Grundfläche" showPair/>}
  {state!=='normal'&&<ContrastResult foreground={n.focus} background={n.background} kind="focus" label="Fokusring auf Grundfläche" showPair/>}
 </figure>)}</div>
}
export function PaletteContrastExamples({theme}:{theme:Theme}){
 const n=palette.neutral[theme],primary=palette.roles.find(r=>r.id==='primary')![theme]
 return <>
  <div className="cp-contrast-texts">
   <figure><figcaption>Text auf primärer Handlung</figcaption><div className="cp-contrast-stage"><span className="cp-contrast-action" style={{background:primary.background,color:primary.foreground}}>Speichern</span></div><ContrastResult foreground={primary.foreground} background={primary.background} label="Normaler Text · Standard" showPair/></figure>
   <figure><figcaption>Ergänzender Text</figcaption><div className="cp-contrast-stage" style={{background:n.background,color:n.foreground}}><strong>Deine Dokumente</strong><span style={{color:n.muted}}>Zuletzt heute aktualisiert</span></div><ContrastResult foreground={n.muted} background={n.background} label="Ergänzender Text auf Grundfläche" showPair/></figure>
  </div>
  <FieldContrastExamples theme={theme}/>
 </>
}
