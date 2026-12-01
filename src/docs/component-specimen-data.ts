export const specimenKinds=['input','textarea','button','checkbox'] as const
export const specimenAxes=['variants','states'] as const
export const specimenStates=['rest','hover','focus','invalid','invalid-focus','readonly','disabled'] as const
export const stateNames={rest:'Normal',hover:'Hover',focus:'Fokus',invalid:'Fehler','invalid-focus':'Fehler mit Fokus',readonly:'Nur lesen',disabled:'Nicht verfügbar'}
export const specimenMeasures={minHeightRem:[1,8],paddingXRem:[0,4],paddingYRem:[0,4],radiusRem:[0,4],fontSizeRem:[.5,3],maxWidthRem:[8,80],ringWidthPx:[1,8],ringOffsetPx:[0,8]} as const
export const specimenColors=['background','foreground','border','focus','error','hoverBorder'] as const
export type SpecimenSample={title:string;variant:string;state:typeof specimenStates[number];label:string;value?:string|null;help?:string|null;error?:string|null;reason?:string|null;checked?:boolean|null;minHeightRem?:number|null;paddingXRem?:number|null;radiusRem?:number|null;background?:string|null;foreground?:string|null;border?:string|null}
export type ComponentSpecimenData={blockType:'componentSpecimen';title:string;description?:string|null;kind:typeof specimenKinds[number];axis:typeof specimenAxes[number];source?:string|null;samples:SpecimenSample[];recipe:Record<typeof specimenColors[number],string>&Record<keyof typeof specimenMeasures,number>}
export function componentSpecimenIssue(value:unknown):string|undefined{
 const b=value as ComponentSpecimenData
 if(!b||!specimenKinds.includes(b.kind)||!specimenAxes.includes(b.axis))return 'Element und Vergleichsrichtung wählen.'
 if(!b.recipe||specimenColors.some(k=>!/^#[0-9a-f]{6}$/i.test(b.recipe[k]??'')))return 'Alle Farben als #RRGGBB angeben.'
 for(const [k,[min,max]]of Object.entries(specimenMeasures))if(!Number.isFinite(b.recipe[k as keyof typeof specimenMeasures])||b.recipe[k as keyof typeof specimenMeasures]<min||b.recipe[k as keyof typeof specimenMeasures]>max)return 'Die Masse der Probe prüfen.'
 if(!Array.isArray(b.samples)||!b.samples.length||b.samples.length>12)return 'Zwischen einer und zwölf Proben anlegen.'
 for(const s of b.samples){
  if(!s||!s.title?.trim()||!s.variant?.trim()||!s.label?.trim()||!specimenStates.includes(s.state))return 'Titel, Variante, Beschriftung und Zustand jeder Probe ergänzen.'
  if(s.state==='readonly'&&!['input','textarea'].includes(b.kind))return 'Nur Textfelder unterstützen „Nur lesen“.'
  if(s.state.startsWith('invalid')&&(!['input','textarea','checkbox'].includes(b.kind)||!s.error?.trim()))return 'Ein Fehlerzustand braucht ein geeignetes Feld und eine konkrete Meldung.'
  if(s.state==='disabled'&&!s.reason?.trim())return 'Den Grund der Nichtverfügbarkeit ergänzen.'
  for(const k of ['background','foreground','border'] as const)if(s[k]!=null&&!/^#[0-9a-f]{6}$/i.test(s[k]!))return 'Variantenfarben als #RRGGBB angeben.'
  for(const k of ['minHeightRem','paddingXRem','radiusRem'] as const)if(s[k]!=null&&(!Number.isFinite(s[k])||s[k]!<specimenMeasures[k][0]||s[k]!>specimenMeasures[k][1]))return 'Die Variantenmasse prüfen.'
 }
 if(b.axis==='variants'&&new Set(b.samples.map(s=>s.state)).size>1)return 'Beim Variantenvergleich bleibt der Zustand gleich.'
 if(b.axis==='states'&&(new Set(b.samples.map(s=>s.variant)).size>1||b.samples.some(s=>['minHeightRem','paddingXRem','radiusRem','background','foreground','border'].some(k=>s[k as keyof SpecimenSample]!=null))))return 'Beim Zustandsvergleich dieselbe Variante und dieselben Grundwerte verwenden.'
}
export function componentSpecimenText(b:ComponentSpecimenData){return [b.title,b.description,'Native Basis: system-ui, sans-serif; Zeilenhöhe 1,5; Kontur 1 CSS-px; Label Gewicht 600, Wert 400; Labelabstand 0,5 rem, Meldungsabstand 0,25 rem; weisse Vorschaufläche.',`Element: ${b.kind}; Vergleich: ${b.axis==='states'?'Zustände':'Varianten'}`,...Object.entries(b.recipe).map(([k,v])=>`${k}: ${v}`),...b.samples.flatMap(s=>[`${s.title}; Variante ${s.variant}; Zustand ${stateNames[s.state]}`,`Beschriftung: ${s.label}`,`Wert: ${s.value??'leer'}`,s.checked!=null?`Ausgewählt: ${s.checked?'ja':'nein'}`:'',s.help,s.error,s.reason,...Object.entries(s).filter(([k])=>['minHeightRem','paddingXRem','radiusRem','background','foreground','border'].includes(k)).map(([k,v])=>`${k}: ${v}`)]),b.source,'Statische native Gestaltungsprobe; kein Nachweis einer Bibliotheksimplementierung oder ausführbaren Zustandslogik.'].filter(Boolean).join('\n')}
