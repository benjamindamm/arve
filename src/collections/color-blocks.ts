import type {Block,Field} from 'payload'
import {isOpaqueColor} from '../docs/color-block-data'

const color=(name:string,label:string):Field=>({name,label,type:'text',required:true,
  validate:(value:unknown)=>isOpaqueColor(value)||'Eine opake sRGB-Farbe mit sechs Hexstellen angeben, z. B. #123456.',
  custom:{portableFormat:'opaque-srgb'},admin:{placeholder:'#123456'}})
const heading:Field[]=[
  {name:'title',label:'Titel',type:'text',required:true},
  {name:'description',label:'Einordnung',type:'textarea'},
]
const provenance:Field={name:'source',label:'Herkunft / Stand',type:'text'}

export const colorPaletteBlock:Block={
  slug:'colorPalette',labels:{singular:'Farbproben',plural:'Farbproben'},
  fields:[...heading,{name:'colors',label:'Farben',labels:{singular:'Farbe',plural:'Farben'},type:'array',required:true,minRows:1,maxRows:200,fields:[
    {name:'name',label:'Name / Farbrolle',type:'text',required:true},
    color('value','Farbwert'),
    {name:'token',label:'Token / Stufe',type:'text'},
    {name:'usage',label:'Verwendung',type:'text'},
  ]},provenance],
}
export const contrastComparisonBlock:Block={
  slug:'contrastComparison',labels:{singular:'Kontrastvergleich',plural:'Kontrastvergleiche'},
  fields:[...heading,{name:'initiallyVisible',label:'Direkt sichtbare Vergleiche',type:'number',defaultValue:4,min:1,max:100,admin:{description:'Weitere Paare bleiben aufklappbar. Alle Paare sind über MCP lesbar.'}},{name:'pairs',label:'Anwendungen',labels:{singular:'Vergleich',plural:'Vergleiche'},type:'array',required:true,minRows:1,maxRows:100,fields:[
    {name:'label',label:'Anwendung und Zustand',type:'text',required:true},
    {name:'preview',label:'Geprüfter Gegenstand',type:'select',required:true,defaultValue:'text',options:[
      {value:'text',label:'Text auf Fläche'},{value:'action',label:'Text auf Aktionsfläche'},
      {value:'boundary',label:'Kontur gegen Fläche'},{value:'focus',label:'Fokusmarkierung gegen Fläche'},
    ]},
    {name:'foregroundName',label:'Name des Textes / Strichs',type:'text',required:true},
    color('foreground','Text- / Strichfarbe'),
    {name:'backgroundName',label:'Name der angrenzenden Fläche',type:'text',required:true},
    color('background','Angrenzende Fläche'),
    {name:'sample',label:'Beispieltext',type:'text',maxLength:160,admin:{description:'Für die Kontur eines Infosymbols wähle «Kontur gegen Fläche» und gib :info: ein. Leer zeigt die Feldkontur.'}},
    {name:'target',label:'Gewähltes Kontrastziel',type:'number',min:1,max:21,admin:{description:'Z. B. 4,5. Leer lassen, solange kein Ziel festgelegt ist. Ergebnis wird aus den Farben berechnet.'}},
    {name:'context',label:'Geltung / Einschränkung',type:'textarea'},
  ]},provenance],
}
