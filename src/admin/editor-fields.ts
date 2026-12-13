import type {Block,Field} from 'payload'

const blocks:Record<string,{group:string;description:string;image:string}>={
 text:{group:'Text und Empfehlungen',description:'Abschnitte mit Überschriften, Text und Listen.',image:'text'},
 guideline:{group:'Text und Empfehlungen',description:'Eine Empfehlung mit Bild und kurzer Begründung.',image:'guideline'},
 colorPalette:{group:'Grundlagen',description:'Eigene Farben, Rollen und Verwendungen zeigen.',image:'colors'},
 contrastComparison:{group:'Grundlagen',description:'Farbpaare gegenüberstellen und Kontrast berechnen.',image:'contrast'},
 typographySpecimen:{group:'Grundlagen',description:'Schriftgrössen, Schnitte und Textrollen vergleichen.',image:'type'},
 motionRoles:{group:'Grundlagen',description:'Auslöser, Wechsel und reduzierte Alternative vergleichen.',image:'layout'},
 motionDuration:{group:'Grundlagen',description:'Zeitspannen bei gleichem Verlauf vergleichen.',image:'spacing'},
 motionCurves:{group:'Grundlagen',description:'Verläufe bei gleicher Dauer vergleichen.',image:'spacing'},
 spacingRelations:{group:'Grundlagen',description:'Abstufung und Dichte an gleichen Inhalten vergleichen.',image:'spacing'},
 spacingInset:{group:'Grundlagen',description:'Innenraum bei festem Abstand zwischen Flächen variieren.',image:'spacing'},
 spacingScale:{group:'Grundlagen',description:'Abstandsstufen mit eigenen Werten zeigen.',image:'spacing'},
 spacingExample:{group:'Grundlagen',description:'Nähe, Innenabstände und Gruppierung erklären.',image:'spacing'},
 layoutSpecimen:{group:'Layouts und Komponenten',description:'Bereiche und ihre breite oder schmale Anordnung zeigen.',image:'layout'},
 componentSpecimen:{group:'Layouts und Komponenten',description:'Varianten oder Zustände mit eigenen Werten vergleichen.',image:'component'},
 externalEmbed:{group:'Externe Beispiele',description:'Bestehende HTTPS-Seite als iframe einbetten. Benötigt keine Anpassung im Quellsystem.',image:'component'},
 extensionExample:{group:'Externe Beispiele',description:'Erweitert: versioniertes Paket mit begrenzten Props und optionalem Protokoll.',image:'component'},
}
/** Only presentation changes: names, data paths, validation and access stay intact. */
export function editorField(field:Field):Field{
 const f={...field} as any
 if(f.type==='richText'&&f.name==='body')f.label='Text'
 if(f.fields)f.fields=f.fields.map(editorField)
 if(f.tabs)f.tabs=f.tabs.map((tab:any)=>({...tab,fields:tab.fields.map(editorField)}))
 if(f.type==='group'&&f.name==='recipe'){
  const numeric=f.fields.filter((x:any)=>x.type==='number'),colors=f.fields.filter((x:any)=>x.custom?.portableFormat==='opaque-srgb')
  if(numeric.length||colors.length)f.fields=[...(numeric.length?[{type:'collapsible',label:'Masse und Schrift',admin:{initCollapsed:true},fields:numeric}]:[]),...(colors.length?[{type:'collapsible',label:'Farben',admin:{initCollapsed:true},fields:colors}]:[]),...f.fields.filter((x:any)=>!numeric.includes(x)&&!colors.includes(x))]
 }
 if(f.type==='blocks'){
  f.admin={...f.admin,initCollapsed:true,description:'Text und Darstellungen bilden gemeinsam die Seite. Die Reihenfolge hier ist die Reihenfolge im Handbuch.'}
  f.labels={singular:'Baustein',plural:'Bausteine'}
  f.blocks=f.blocks.map((block:Block)=>{
   const info=blocks[block.slug]
   return {...block,admin:{...block.admin,group:info?.group??'Weitere Darstellungen',components:{...block.admin?.components,Label:'/src/admin/editor-row-label#EditorBlockLabel'},images:{...block.admin?.images,thumbnail:{url:`/admin-blocks/${info?.image??'text'}.svg`,alt:info?.description??'Weitere Darstellung'}}},fields:block.fields.map(editorField)}
  })
 }
 if(f.type==='array')f.admin={...f.admin,initCollapsed:true,components:{...f.admin?.components,RowLabel:f.admin?.components?.RowLabel??'/src/admin/editor-row-label#EditorRowLabel'}}
 if(f.type==='text'&&f.custom?.portableFormat==='opaque-srgb')f.admin={...f.admin,placeholder:'#123456',components:{...f.admin?.components,Field:'/src/admin/color-field#ColorField'}}
 return f
}
export function pageEditorFields(fields:Field[]):Field[]{
 const all=fields.map(editorField).map((f:any)=>f.name==='slug'?{...f,label:'URL-Kennung'}:f.name==='order'?{...f,label:'Reihenfolge im Kapitel'}:f)
 const take=(names:string[])=>names.map(name=>all.find((f:any)=>f.name===name)).filter(Boolean) as Field[]
 const sidebar=take(['designSystem','parent','pageType','editorialStatus','editorialNote','editorialOwner','publication']).map((f:any)=>({...f,admin:{...f.admin,position:'sidebar'},...(f.name==='publication'?{fields:[{type:'collapsible',label:'Freigabenachweis',admin:{initCollapsed:true},fields:f.fields}]}:{})}))
 const template=take(['template']).map((f:any)=>({...f,label:'Ergänzende Angaben zur Seitenvorlage',admin:{...f.admin,description:'Diese Angaben werden im Handbuch ausgegeben. Nur ergänzen, was nicht bereits in den Inhaltsbausteinen erklärt wird.'}}))
 const represented=new Set(['title','summary','designSystem','parent','pageType','editorialStatus','editorialNote','editorialOwner','publication','homeTemplate','template','content','externalLinks','demo','component','slug','order'])
 return [...take(['title','summary']),{
  type:'tabs',tabs:[
   {label:'Inhalt',fields:[...take(['homeTemplate','content']),{type:'collapsible',label:'Ergänzende Seitenangaben',admin:{initCollapsed:true},fields:template}]},
   {label:'Quellen und Beispiele',description:'Externe Quellen und optionale ausführbare Beispiele zuordnen.',fields:[
    {type:'ui',name:'externalEmbedPreviews',admin:{components:{Field:'/src/admin/external-embed-preview#ExternalEmbedPreviews'}}},
    ...take(['externalLinks','demo']),
   ]},
   {label:'Einstellungen',description:'URL und Reihenfolge der Seite. Bestehende URLs nur bewusst ändern.',fields:take(['component','slug','order'])},
  ],
 },...sidebar,...all.filter((f:any)=>!represented.has(f.name))]
}
/** Insert module fields through presentation wrappers without changing their paths. */
export function insertEditorFields(fields:Field[],before:string[],extra:Field[]):boolean{
 const at=fields.findIndex((f:any)=>before.includes(f.name))
 if(at>=0){fields.splice(at,0,...extra);return true}
 for(const field of fields){
  if(field.type==='tabs'){for(const tab of field.tabs)if(insertEditorFields(tab.fields,before,extra))return true}
  else if(!('name'in field)&&'fields'in field&&insertEditorFields(field.fields,before,extra))return true
 }
 return false
}

export function copyEditorContainers(fields:Field[]):Field[]{
 return fields.map(field=>field.type==='tabs'?{...field,tabs:field.tabs.map(tab=>({...tab,fields:copyEditorContainers(tab.fields)}))}:!('name'in field)&&'fields'in field?{...field,fields:copyEditorContainers(field.fields)}:field)
}
