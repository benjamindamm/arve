/** A font stack, never a stylesheet, URL, or font-loading instruction. */
export const fontStackPattern=/^\s*(?:[\p{L}\p{N}_-]+(?: +[\p{L}\p{N}_-]+)*|"[\p{L}\p{N} _-]+"|'[\p{L}\p{N} _-]+')(?:\s*,\s*(?:[\p{L}\p{N}_-]+(?: +[\p{L}\p{N}_-]+)*|"[\p{L}\p{N} _-]+"|'[\p{L}\p{N} _-]+'))*\s*$/u
export const within=(value:unknown,min:number,max:number):value is number=>typeof value==='number'&&Number.isFinite(value)&&value>=min&&value<=max
export const metric=(value:number)=>String(value).replace('.',',')
type Intro={title:string;description?:string|null;source?:string|null}
export type TypeSample={role:string;sample:string;sizeRem:number;lineHeight:number;weight:number;letterSpacingEm:number;italic?:boolean|null;maxWidthCh?:number|null;usage?:string|null}
export type TypographyData=Intro&{blockType:'typographySpecimen';fontFamily:string;mode:'comparison'|'composition';gapRem?:number|null;samples:TypeSample[]}
export type SpacingScaleData=Intro&{blockType:'spacingScale';steps:{name:string;valueRem:number;token?:string|null;usage?:string|null}[]}
export type SpacingExampleData=Intro&{blockType:'spacingExample';paddingRem:number;labelGapRem:number;helpGapRem:number;groupGapRem:number;outerGapRem:number;groups:{label:string;value:string;help?:string|null}[]}
export type TypeSpacingData=TypographyData|SpacingScaleData|SpacingExampleData
export function validTypeSample(row:TypeSample){return within(row.sizeRem,.5,6)&&within(row.lineHeight,.8,3)&&within(row.weight,100,900)&&within(row.letterSpacingEm,-.15,.5)&&(row.maxWidthCh==null||within(row.maxWidthCh,10,120))}
export function validSpacingExample(block:SpacingExampleData){return within(block.paddingRem,0,8)&&within(block.labelGapRem,0,6)&&within(block.helpGapRem,0,6)&&within(block.groupGapRem,0,8)&&within(block.outerGapRem,0,8)}
export function typeSpacingText(block:TypeSpacingData){
  const lines:string[]=[block.title,block.description??'']
  if(block.blockType==='typographySpecimen'){
    lines.push(`Angeforderte Schrift: ${block.fontFamily}`,`Darstellung: ${block.mode}`)
    if(block.mode==='composition')lines.push(`Abstand im Beispiel: ${metric(block.gapRem??1)} rem`)
    for(const row of block.samples)lines.push(`${row.role}: ${row.sample}`,`${metric(row.sizeRem)} rem; Zeilenhöhe ${metric(row.lineHeight)}; Gewicht ${row.weight}; Laufweite ${metric(row.letterSpacingEm)} em; ${row.italic?'kursiv':'normal'}${row.maxWidthCh!=null?`; Breite bis ${row.maxWidthCh} ch`:''}`,row.usage??'')
    lines.push('CSS-Schriftanforderung; verfügbare Schriftdateien und Schnitte sind damit nicht nachgewiesen. rem und ch sind relative Einheiten.')
  }else if(block.blockType==='spacingScale'){
    for(const step of block.steps)lines.push([step.name,`${metric(step.valueRem)} rem`,step.token,step.usage].filter(Boolean).join(' · '))
    lines.push('Balken in rem; Bezug ist die Root-Schriftgrösse, keine feste Pixelumrechnung.')
  }else{
    lines.push(`Innenabstand ${metric(block.paddingRem)} rem; Label zu Wert ${metric(block.labelGapRem)} rem; Wert zu Hilfe ${metric(block.helpGapRem)} rem; zwischen Feldgruppen ${metric(block.groupGapRem)} rem; zum benachbarten Bereich ${metric(block.outerGapRem)} rem`)
    for(const group of block.groups)lines.push([group.label,group.value,group.help].filter(Boolean).join(' · '))
    lines.push('Statische Feldskizze, keine bedienbaren Eingaben und kein Nachweis aktiver Zielflächen.')
  }
  return [...lines,block.source??''].filter(Boolean).join('\n')
}
