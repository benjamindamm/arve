import {contrastRatio,contrastNumber,contrastTarget} from './contrast'

export const isOpaqueColor=(value:unknown):value is string=>typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value)
export type ColorSample={name:string;value:string;token?:string|null;usage?:string|null}
export type ContrastPair={label:string;preview:'text'|'action'|'boundary'|'focus';foregroundName:string;foreground:string;backgroundName:string;background:string;sample?:string|null;target?:number|null;context?:string|null}
export type ColorPaletteData={blockType:'colorPalette';blockName?:string|null;title:string;description?:string|null;colors:ColorSample[];source?:string|null}
export type ContrastComparisonData={blockType:'contrastComparison';blockName?:string|null;title:string;description?:string|null;initiallyVisible?:number|null;pairs:ContrastPair[];source?:string|null}
/** A named contour is drawn as a vector. A text sample always stays literal. */
export const isInfoContour=(pair:ContrastPair)=>pair.preview==='boundary'&&pair.sample===':info:'
export const contrastSample=(pair:ContrastPair)=>isInfoContour(pair)?'Information im Kreis':pair.sample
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
      return [pair.label,isInfoContour(pair)?'Symbol':pair.preview,`${pair.foregroundName} ${pair.foreground} auf ${pair.backgroundName} ${pair.background}`,
        contrastSample(pair),result.ratio==null?'Berechnung offen':`${contrastNumber(result.ratio)}:1`,
        result.target==null?'Kein Ziel festgelegt':`Gewähltes Ziel ${contrastTarget(result.target)}:1`,result.label,pair.context].filter(Boolean).join(' · ')
    })
  return [block.title,block.description,...rows,block.blockType==='contrastComparison'?'Opake sRGB-Farbpaare; keine vollständige Komponenten- oder Konformitätsprüfung.':null,block.source].filter(Boolean).join('\n')
}

/** A pair of endpoints measures two samples, never a full gradient. */
export function gradientEndpoints({blockName,pairs}: Pick<ContrastComparisonData,'blockName'|'pairs'>) {
  const [first,last]=pairs
  if (blockName!=='contrast-gradient'||!last||first.preview!=='text'||last.preview!=='text')return
  if (!isOpaqueColor(first.foreground)||!isOpaqueColor(first.background)||!isOpaqueColor(last.background))return
  if (first.foreground!==last.foreground||first.sample!==last.sample||!first.sample)return
  return {start:first.background,end:last.background,foreground:first.foreground,sample:first.sample}
}
