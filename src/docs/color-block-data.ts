import {contrastRatio,contrastNumber,contrastTarget} from './contrast'

export const isOpaqueColor=(value:unknown):value is string=>typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value)
export type ColorSample={name:string;value:string;token?:string|null;usage?:string|null}
export type ContrastPair={label:string;preview:'text'|'action'|'boundary'|'focus';foregroundName:string;foreground:string;backgroundName:string;background:string;sample?:string|null;target?:number|null;context?:string|null}
export type ColorPaletteData={blockType:'colorPalette';title:string;description?:string|null;colors:ColorSample[];source?:string|null}
export type ContrastComparisonData={blockType:'contrastComparison';title:string;description?:string|null;initiallyVisible?:number|null;pairs:ContrastPair[];source?:string|null}
export function pairAssessment(pair:ContrastPair){
  if(!isOpaqueColor(pair.foreground)||!isOpaqueColor(pair.background))return {ratio:null,target:null,meetsTarget:null,label:'Berechnung offen'}
  const ratio=contrastRatio(pair.foreground,pair.background)
  const target=typeof pair.target==='number'&&Number.isFinite(pair.target)&&pair.target>=1&&pair.target<=21?pair.target:null
  const meetsTarget=target==null?null:ratio>=target
  return {ratio,target,meetsTarget,label:meetsTarget==null?'Ziel noch offen':meetsTarget?'Ziel erreicht':'Ziel unterschritten'}
}
/** Shared textual evidence for search and progressive MCP reads, live or static. */
export function colorBlockText(block:ColorPaletteData|ContrastComparisonData){
  const rows=block.blockType==='colorPalette'
    ?block.colors.map(color=>[color.name,color.value,color.token,color.usage].filter(Boolean).join(' · '))
    :block.pairs.map(pair=>{
      const result=pairAssessment(pair)
      return [pair.label,pair.preview,`${pair.foregroundName} ${pair.foreground} auf ${pair.backgroundName} ${pair.background}`,
        pair.sample,result.ratio==null?'Berechnung offen':`${contrastNumber(result.ratio)}:1`,
        result.target==null?'Kein Ziel festgelegt':`Gewähltes Ziel ${contrastTarget(result.target)}:1`,result.label,pair.context].filter(Boolean).join(' · ')
    })
  return [block.title,block.description,...rows,block.blockType==='contrastComparison'?'Opake sRGB-Farbpaare; keine vollständige Komponenten- oder Konformitätsprüfung.':null,block.source].filter(Boolean).join('\n')
}
