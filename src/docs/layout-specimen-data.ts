import {within,metric} from './type-spacing-data'
export const layoutArrangements=['main-sidebar','grid','single','sections'] as const
export const layoutRegionRoles=['header','navigation','main','aside','card','section','footer'] as const
export const regionLabels={header:'Kopfbereich',navigation:'Navigation',main:'Hauptinhalt',aside:'Zusatzinfos',card:'Karte',section:'Abschnitt',footer:'Abschluss'} as const
export type LayoutRegion={role:typeof layoutRegionRoles[number];label:string;content?:string|null;actionLabel?:string|null}
export type LayoutSpecimenData={blockType:'layoutSpecimen';title:string;description?:string|null;arrangement:typeof layoutArrangements[number];containerMaxRem:number;gapRem:number;breakpointRem?:number|null;narrowGapRem?:number|null;mainMinRem?:number|null;sidebarRem?:number|null;singleMaxRem?:number|null;columns?:number|null;narrowColumns?:number|null;showNarrow?:boolean|null;behavior?:string|null;regions:LayoutRegion[];source?:string|null}
export function hasNarrowLayout(block:LayoutSpecimenData){
  return block.showNarrow!==false&&(block.arrangement==='main-sidebar'&&block.regions.some(r=>r.role==='aside')||block.arrangement==='grid'&&(block.columns??1)!==(block.narrowColumns??1)||block.arrangement==='single'&&(block.singleMaxRem??block.containerMaxRem)<block.containerMaxRem)
}
/** Shared by CMS validation, portable imports and rendering. Never invent missing rules. */
export function layoutSpecimenIssue(value:unknown):string|undefined{
  const b=value as LayoutSpecimenData
  if(!b||!layoutArrangements.includes(b.arrangement))return 'Eine Anordnung wählen.'
  if(!within(b.containerMaxRem,20,120)||!within(b.gapRem,0,8))return 'Containerbreite und Bereichsabstand ergänzen oder korrigieren.'
  for(const [key,min,max]of [['breakpointRem',20,120],['narrowGapRem',0,8],['mainMinRem',12,80],['sidebarRem',8,40],['singleMaxRem',12,120],['columns',1,6],['narrowColumns',1,6]] as const)if(b[key]!=null&&!within(b[key],min,max))return 'Layoutmasse liegen ausserhalb der unterstützten Grenzen.'
  if(!Array.isArray(b.regions)||!b.regions.length)return 'Mindestens einen Bereich ergänzen.'
  if(b.regions.some(r=>!r||!layoutRegionRoles.includes(r.role)))return 'Eine gültige Bereichsrolle wählen.'
  const count=(role:string)=>b.regions.filter(r=>r.role===role).length
  for(const role of ['header','navigation','main','aside','footer'])if(count(role)>1)return 'Kopfbereich, Navigation, Hauptinhalt, Zusatzinfos und Abschluss jeweils höchstens einmal verwenden.'
  const bodyRoles=b.arrangement==='main-sidebar'?['main','aside']:b.arrangement==='grid'?['card']:b.arrangement==='single'?['main']:['section']
  if(b.regions.some(r=>!['header','navigation','footer',...bodyRoles].includes(r.role)))return 'Die Bereichsrollen passen nicht zur gewählten Anordnung.'
  if(!b.regions.some(r=>bodyRoles.includes(r.role)))return 'Inhalt für die gewählte Anordnung ergänzen.'
  if(b.regions.some(r=>bodyRoles.includes(r.role)&&!(typeof r.content==='string'&&r.content.trim())))return 'Die Inhaltsbereiche brauchen einen konkreten Beispielinhalt.'
  if(b.arrangement==='main-sidebar'&&count('main')!==1)return 'Main+Sidebar benötigt genau einen Hauptinhalt.'
  const order=(role:string)=>role==='header'?0:role==='navigation'?1:role==='aside'?3:role==='footer'?4:2
  if(b.regions.some((r,i)=>i>0&&order(r.role)<order(b.regions[i-1].role)))return 'Bereiche in Lesereihenfolge ordnen: Kopf, Navigation, Inhalt, Zusatzinfos, Abschluss.'
  if(b.arrangement==='main-sidebar'&&count('aside')){
    if(b.mainMinRem==null||b.sidebarRem==null)return 'Mindestbreite des Hauptinhalts und Breite der Zusatzinfos ergänzen.'
    const required=b.mainMinRem+b.sidebarRem+b.gapRem
    if(required>b.containerMaxRem)return 'Hauptinhalt, Zusatzinfos und Abstand passen nicht in den Container.'
    if(b.breakpointRem!=null&&b.breakpointRem<required)return 'Die Umbruchgrenze muss Hauptinhalt, Zusatzinfos und Abstand aufnehmen können.'
  }
  if(b.arrangement==='single'&&(b.singleMaxRem==null||b.singleMaxRem>b.containerMaxRem))return 'Eine Einzelbereichsbreite innerhalb des Containers festlegen.'
  if(b.arrangement==='grid'){
    if(!Number.isInteger(b.columns)||!within(b.columns,1,6))return 'Eine ganze Spaltenzahl zwischen 1 und 6 festlegen.'
    if(b.narrowColumns!=null&&(!Number.isInteger(b.narrowColumns)||b.narrowColumns>b.columns))return 'Die schmale Spaltenzahl muss ganzzahlig sein und darf die breite nicht überschreiten.'
    if((b.columns-1)*b.gapRem>=b.containerMaxRem)return 'Zwischenräume lassen keinen Platz für die Karten.'
    if(b.showNarrow!==false&&b.columns>1&&b.narrowColumns==null)return 'Die Spaltenzahl für die schmale Anordnung ergänzen.'
  }
  if(b.breakpointRem!=null&&b.breakpointRem>b.containerMaxRem)return 'Die Umbruchgrenze darf die maximale Containerbreite nicht überschreiten.'
  if(hasNarrowLayout(b)){
    if(b.narrowGapRem==null)return 'Den Bereichsabstand für die schmale Anordnung ergänzen.'
    if(b.arrangement!=='single'&&b.breakpointRem==null)return 'Für den Vergleich eine Umbruchgrenze festlegen oder die schmale Probe ausschalten.'
  }
}
export function layoutSpecimenText(b:LayoutSpecimenData){
  const lines=[b.title,b.description??'',`Anordnung: ${b.arrangement}`,`Maximaler Container ${metric(b.containerMaxRem)} rem; Bereichsabstand ${metric(b.gapRem)} rem`]
  if(b.arrangement==='main-sidebar'&&b.regions.some(r=>r.role==='aside')){
    if(b.mainMinRem!=null)lines.push(`Hauptinhalt mindestens ${metric(b.mainMinRem)} rem`)
    if(b.sidebarRem!=null)lines.push(`Zusatzinfos ${metric(b.sidebarRem)} rem`)
  }
  if(b.singleMaxRem!=null)lines.push(`Einzelbereich maximal ${metric(b.singleMaxRem)} rem`)
  if(b.columns!=null)lines.push(`Breit ${b.columns} Spalten; schmal ${b.narrowColumns??'offen'}`)
  lines.push(b.breakpointRem!=null?`Umbruch bei ${metric(b.breakpointRem)} rem verfügbarer Inhaltsbreite`:'Keine feste Umbruchgrenze angegeben')
  lines.push(hasNarrowLayout(b)?'Breite und schmale Probe gegenübergestellt':'Keine schmale Probe gegenübergestellt')
  if(b.narrowGapRem!=null)lines.push(`Schmaler Bereichsabstand ${metric(b.narrowGapRem)} rem`)
  lines.push('Lesereihenfolge: '+b.regions.map(r=>r.label).join(' → '))
  for(const r of b.regions)lines.push(`${regionLabels[r.role]}: ${r.label}`,r.content??'',...(r.actionLabel?[`Vorgesehene Aktion: ${r.actionLabel}`]:[]))
  lines.push(b.behavior??'',b.source??'','Schematische Anordnung; keine massstäbliche, ausführbare oder native Implementierungsprüfung.')
  return lines.filter(Boolean).join('\n')
}
