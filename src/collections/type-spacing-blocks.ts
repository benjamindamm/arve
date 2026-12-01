import type {Block,Field} from 'payload'
import {fontStackPattern} from '../docs/type-spacing-data'
const intro:Field[]=[{name:'title',label:'Titel',type:'text',required:true},{name:'description',label:'Einordnung',type:'textarea'}]
const source:Field={name:'source',label:'Herkunft / Stand',type:'text'}
const number=(name:string,label:string,min:number,max:number):Field=>({name,label,type:'number',required:true,min,max})
export const typographySpecimenBlock:Block={slug:'typographySpecimen',labels:{singular:'Typografieprobe',plural:'Typografieproben'},fields:[
  ...intro,
  {name:'fontFamily',label:'Schrift / Fallback-Stack',type:'text',required:true,maxLength:200,custom:{portableFormat:'font-stack'},validate:(value:unknown)=>typeof value==='string'&&fontStackPattern.test(value)||'Schriftnamen oder Fallback-Stack angeben, z. B. system-ui, sans-serif.',admin:{description:'Verwendet im Projekt verfügbare oder lokal installierte Schriften. Lädt keine Schriftdatei.'}},
  {name:'mode',label:'Darstellung',type:'select',required:true,defaultValue:'comparison',options:[{value:'comparison',label:'Textrollen vergleichen'},{value:'composition',label:'Im Zusammenhang zeigen'}]},
  {name:'gapRem',label:'Abstand im Zusammenhang (rem)',type:'number',min:0,max:6,defaultValue:1,admin:{condition:(_,siblings)=>siblings.mode==='composition'}},
  {name:'samples',label:'Textproben',labels:{singular:'Textprobe',plural:'Textproben'},type:'array',required:true,minRows:1,maxRows:40,fields:[
    {name:'role',label:'Textrolle / Schnitt',type:'text',required:true},
    {name:'sample',label:'Beispieltext',type:'textarea',required:true,maxLength:2000},
    number('sizeRem','Schriftgrösse (rem)',.5,6),number('lineHeight','Zeilenhöhe (Faktor)',.8,3),number('weight','Gewicht',100,900),
    number('letterSpacingEm','Laufweite (em)',-.15,.5),
    {name:'italic',label:'Kursiv anfordern',type:'checkbox',defaultValue:false},
    {name:'maxWidthCh',label:'Maximale Textbreite (ch)',type:'number',min:10,max:120},
    {name:'usage',label:'Verwendung / Grenze',type:'text'},
  ]},source,
]}
export const spacingScaleBlock:Block={slug:'spacingScale',labels:{singular:'Abstandsskala',plural:'Abstandsskalen'},fields:[
  ...intro,{name:'steps',label:'Stufen',labels:{singular:'Stufe',plural:'Stufen'},type:'array',required:true,minRows:1,maxRows:60,fields:[
    {name:'name',label:'Name / Stufe',type:'text',required:true},number('valueRem','Abstand (rem)',0,16),
    {name:'token',label:'Token',type:'text'},{name:'usage',label:'Verwendung',type:'text'},
  ]},source,
]}
export const spacingExampleBlock:Block={slug:'spacingExample',labels:{singular:'Abstandsanwendung',plural:'Abstandsanwendungen'},fields:[
  ...intro,number('paddingRem','Innenabstand (rem)',0,8),number('labelGapRem','Label zu Wert (rem)',0,6),
  number('helpGapRem','Wert zu Hilfe (rem)',0,6),number('groupGapRem','Zwischen Feldgruppen (rem)',0,8),number('outerGapRem','Zum benachbarten Bereich (rem)',0,8),
  {name:'groups',label:'Statische Feldgruppen',labels:{singular:'Feldgruppe',plural:'Feldgruppen'},type:'array',required:true,minRows:2,maxRows:8,fields:[
    {name:'label',label:'Beschriftung',type:'text',required:true},
    {name:'value',label:'Beispielwert',type:'text',required:true},
    {name:'help',label:'Zugehörige Hilfe',type:'textarea'},
  ]},source,
]}
