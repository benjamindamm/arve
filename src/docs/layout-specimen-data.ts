import {within,metric} from './type-spacing-data'
export const layoutArrangements=['main-sidebar','grid','single','sections'] as const
export const layoutRegionRoles=['header','navigation','main','aside','card','section','footer'] as const
export const regionLabels={header:'Kopfbereich',navigation:'Navigation',main:'Hauptinhalt',aside:'Zusatzinfos',card:'Karte',section:'Abschnitt',footer:'Abschluss'} as const
export type LayoutRegion={role:typeof layoutRegionRoles[number];label:string;content?:string|null;actionLabel?:string|null}
export type LayoutSpecimenData={blockName?:string|null;blockType:'layoutSpecimen';title:string;description?:string|null;arrangement:typeof layoutArrangements[number];containerMaxRem:number;gapRem:number;breakpointRem?:number|null;narrowGapRem?:number|null;mainMinRem?:number|null;sidebarRem?:number|null;singleMaxRem?:number|null;columns?:number|null;narrowColumns?:number|null;showNarrow?:boolean|null;behavior?:string|null;regions:LayoutRegion[];source?:string|null}
export function collectionComparison(b:LayoutSpecimenData){
  if(b.blockName!=='collection-comparison'||b.arrangement!=='sections')return
  const header=b.regions[0], detail=b.regions.at(-1), rows=b.regions.slice(1,-1)
  if(header?.role!=='header'||!header.content||detail?.role!=='footer'||!detail.content)return
  if(rows.length<2||rows.some(row=>row.role!=='section'||!row.content))return
  const selected=rows.find(row=>row.label===detail.label)
  if(!selected||new Set(rows.map(row=>row.label)).size!==rows.length)return
  return {header,rows,selected,detail}
}
// A named specimen opts into a left-hand navigation rail. Other navigation regions stay full-width.
export function navigationFrame(block:LayoutSpecimenData){
  return block.blockName==='navigation-frame' && block.arrangement==='main-sidebar'
}
export function comparesCardPriority(block: LayoutSpecimenData) {
  return block.blockName === 'grid-priorities' && block.arrangement === 'grid'
    && (block.columns ?? 0)>1 && block.regions.length>=2
    && block.regions.every(region=>region.role==='card')
}
export function hasNarrowLayout(block:LayoutSpecimenData){
  return block.showNarrow!==false&&(navigationFrame(block)||block.arrangement==='main-sidebar'&&block.regions.some(r=>r.role==='aside')||block.arrangement==='grid'&&(block.columns??1)!==(block.narrowColumns??1)||block.arrangement==='single'&&(block.singleMaxRem??block.containerMaxRem)<block.containerMaxRem)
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
  if(b.blockName==='navigation-frame'){
    if(!navigationFrame(b)||!count('navigation')||count('aside'))return 'Für den Seitenrahmen Navigation und Hauptinhalt als zwei Bereiche anlegen.'
    if(!b.regions.find(r=>r.role==='navigation')?.content?.trim())return 'Navigationsziele für beide Breiten eintragen.'
    if(b.mainMinRem==null||b.sidebarRem==null)return 'Mindestbreite des Hauptinhalts und Navigationsbreite ergänzen.'
    const required=b.mainMinRem+b.sidebarRem+b.gapRem
    if(required>b.containerMaxRem||(b.breakpointRem!=null&&b.breakpointRem<required))return 'Hauptinhalt, Navigation und Abstand müssen in die breite Anordnung passen.'
  }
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
  const comparison=collectionComparison(b)
  if(comparison){
    const {header,rows,detail}=comparison
    return [b.title,b.description,'Liste, Tabelle und Liste mit Detail',
      ...rows.map(row=>[header.label+' · '+row.label,header.content+' · '+row.content,
        row.actionLabel&&((header.actionLabel||'Aktion')+' · '+row.actionLabel)].filter(Boolean).join(', ')),
      'Detail · '+detail.label,detail.content,b.behavior,b.source].filter(Boolean).join('\n')
  }
  const lines=[b.title,b.description??'',`Anordnung: ${b.arrangement}`,`${b.breakpointRem===b.containerMaxRem?'Breite der Skizze':'Maximaler Container'} ${metric(b.containerMaxRem)} rem · Bereichsabstand ${metric(b.gapRem)} rem`]
  if(comparesCardPriority(b))lines.push('Gleiche Karten in derselben Reihenfolge. Im zweiten Raster erhält die erste Karte bei genügend Platz zwei Spalten.')
  if(navigationFrame(b)&&b.sidebarRem!=null&&b.mainMinRem!=null) {
    lines.push(`Navigation seitlich ${metric(b.sidebarRem)} rem`,`Hauptinhalt mindestens ${metric(b.mainMinRem)} rem`,`Bei voller Breite bleiben ${metric(b.containerMaxRem-b.sidebarRem-b.gapRem)} rem für den Hauptinhalt.`)
    if(hasNarrowLayout(b))lines.push('Schmal steht die Navigation vor dem Hauptinhalt.')
  }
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
