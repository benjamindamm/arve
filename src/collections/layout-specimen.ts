import type {Block,Field} from 'payload'
import {layoutSpecimenIssue,regionLabels} from '../docs/layout-specimen-data'
const number=(name:string,label:string,min:number,max:number,required=false,arrangement?:string):Field=>({name,label,type:'number',required,min,max,...(arrangement?{admin:{condition:(_,siblings)=>siblings.arrangement===arrangement}}:{})})
export const layoutSpecimenBlock:Block={slug:'layoutSpecimen',labels:{singular:'Layoutprobe',plural:'Layoutproben'},fields:[
  {name:'title',label:'Titel',type:'text',required:true},{name:'description',label:'Einsatz / Einordnung',type:'textarea'},
  {name:'arrangement',label:'Anordnung',type:'select',required:true,options:[{value:'main-sidebar',label:'Hauptinhalt mit Seitenbereich'},{value:'grid',label:'Kartenraster'},{value:'single',label:'Ein Inhaltsbereich'},{value:'sections',label:'Abschnitte untereinander'}]},
  number('containerMaxRem','Maximale Inhaltsbreite (rem)',20,120,true),number('gapRem','Bereichsabstand breit (rem)',0,8,true),
  {name:'showNarrow',label:'Schmale Anordnung gegenüberstellen',type:'checkbox',defaultValue:true},
  number('breakpointRem','Umbruch bei verfügbarer Inhaltsbreite (rem)',20,120),number('narrowGapRem','Bereichsabstand schmal (rem)',0,8),
  number('mainMinRem','Hauptinhalt mindestens (rem)',12,80,false,'main-sidebar'),number('sidebarRem','Zusatzinfos oder Navigation breit (rem)',8,40,false,'main-sidebar'),
  number('singleMaxRem','Einzelbereich maximal (rem)',12,120,false,'single'),number('columns','Spalten breit',1,6,false,'grid'),number('narrowColumns','Spalten schmal',1,6,false,'grid'),
  {name:'regions',label:'Bereiche in Lesereihenfolge',labels:{singular:'Bereich',plural:'Bereiche'},type:'array',required:true,minRows:1,maxRows:30,
    validate:(value:unknown,{siblingData}:any)=>layoutSpecimenIssue({...siblingData,regions:value})??true,
    fields:[{name:'role',label:'Rolle',type:'select',required:true,options:Object.entries(regionLabels).map(([value,label])=>({value,label}))},
      {name:'label',label:'Bereichstitel',type:'text',required:true,maxLength:80},{name:'content',label:'Beispielinhalt',type:'textarea',maxLength:1000,admin:{description:'Für Inhaltsbereiche erforderlich. Kopf, Navigation und Abschluss können nur einen Titel tragen.'}},
      {name:'actionLabel',label:'Vorgesehene Aktion (statisch)',type:'text',maxLength:120},
    ]},
  {name:'behavior',label:'Scrollen, Wachstum und Grenzen',type:'textarea'},
  {name:'source',label:'Herkunft / Stand',type:'text'},
]}
