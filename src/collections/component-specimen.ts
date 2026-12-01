import type {Block,Field} from 'payload'
import {componentSpecimenIssue,specimenAxes,specimenKinds,specimenMeasures,specimenColors,specimenStates,stateNames} from '../docs/component-specimen-data'
const labels:Record<string,string>={minHeightRem:'Mindesthöhe (rem)',paddingXRem:'Innenabstand horizontal (rem)',paddingYRem:'Innenabstand vertikal (rem)',radiusRem:'Eckenradius (rem)',fontSizeRem:'Schriftgrösse (rem)',maxWidthRem:'Maximale Breite (rem)',ringWidthPx:'Fokusring (px)',ringOffsetPx:'Abstand Fokusring (px)',background:'Fläche',foreground:'Text',border:'Kontur',focus:'Fokus',error:'Fehler',hoverBorder:'Hoverkontur',title:'Titel',variant:'Variante',label:'Beschriftung',value:'Beispielwert',help:'Hilfetext',reason:'Grund der Nichtverfügbarkeit'}
const color=(name:string,required=true):Field=>({name,label:labels[name],type:'text',required,custom:{portableFormat:'opaque-srgb'},validate:(v:unknown)=>v==null&&!required||typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)||'Farbe als #RRGGBB angeben.'})
const measure=(name:string,required=true):Field=>({name,label:labels[name],type:'number',required,min:specimenMeasures[name as keyof typeof specimenMeasures][0],max:specimenMeasures[name as keyof typeof specimenMeasures][1]})
export const componentSpecimenBlock:Block={slug:'componentSpecimen',labels:{singular:'Komponentenprobe',plural:'Komponentenproben'},fields:[
 {name:'title',label:'Titel',type:'text',required:true},{name:'description',label:'Kurze Einordnung',type:'textarea'},
 {name:'kind',label:'Natives Element',type:'select',required:true,options:specimenKinds.map(value=>({value,label:{input:'Eingabefeld',textarea:'Mehrzeiliges Textfeld',button:'Button',checkbox:'Checkbox'}[value]}))},
 {name:'axis',label:'Was wird verglichen?',type:'select',required:true,options:specimenAxes.map(value=>({value,label:value==='variants'?'Varianten bei gleichem Zustand':'Zustände derselben Variante'}))},
 {name:'recipe',label:'Darstellungswerte',type:'group',fields:[...Object.keys(specimenMeasures).map(k=>measure(k)),...specimenColors.map(k=>color(k))]},
 {name:'samples',label:'Proben',labels:{singular:'Probe',plural:'Proben'},type:'array',required:true,minRows:1,maxRows:12,validate:(v:unknown,{siblingData}:any)=>componentSpecimenIssue({...siblingData,samples:v})??true,fields:[
 ...['title','variant','label'].map(name=>({name,label:labels[name],type:'text' as const,required:true})),
 {name:'state',label:'Zustand',type:'select',required:true,options:specimenStates.map(value=>({value,label:stateNames[value]}))},
 ...['value','help','error','reason'].map(name=>({name,label:name==='error'?'Fehlermeldung':labels[name],type:'textarea' as const})),{name:'checked',label:'Ausgewählt',type:'checkbox'},
 ...['minHeightRem','paddingXRem','radiusRem'].map(k=>measure(k,false)),...['background','foreground','border'].map(k=>color(k,false))]},
 {name:'source',label:'Herkunft / Stand',type:'text'},
]}
