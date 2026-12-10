/** Authored loading patterns. Shared page structure, system-owned choices and references. */
import {createHash} from 'node:crypto'
import {pageStructures} from '../../src/docs/page-structure'
export const loadingExamplePackage={packageId:'dev.arve.loading-patterns',packageVersion:'1.0.0'}
const blockId=(key:string)=>{const h=createHash('sha256').update('loading-pattern:'+key).digest('hex').slice(0,32);return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`}
const choices={
 shadcn:{
  usage:'Skeleton: Die Form des kommenden Inhalts steht schon fest, etwa bei einer Kontaktkarte.\nSpinner: Eine Aktion läuft, ihr Fortschritt ist aber unbekannt.\nProgress: Der Fortschritt lässt sich messen, etwa 3 von 5 Dateien.\nBild oder Grafik: Halte das passende Bildformat frei. Ein Spinner allein verhindert keinen Layoutsprung.',
  flow:'Starte das Beispiel. Blende danach den Inhalt oder einen Fehler ein. Du siehst, welcher Bereich wartet und was du daneben weiter benutzen kannst.',
  links:[['Skeleton','skeleton'],['Spinner','spinner'],['Progress','progress']],
  source:{type:'documentation',label:'shadcn · Skeleton',url:'https://ui.shadcn.com/docs/components/skeleton'},
 },
 bootstrap:{
  usage:'Placeholder: Die Form des kommenden Inhalts steht schon fest, etwa bei einer Kontaktkarte.\nSpinner: Eine Aktion läuft, ihr Fortschritt ist aber unbekannt.\nProgress: Der Fortschritt lässt sich messen, etwa 3 von 5 Dateien.\nBild oder Grafik: Halte das passende Bildformat frei. Ein Spinner allein verhindert keinen Layoutsprung.',
  flow:'Starte das Beispiel. Blende danach den Inhalt oder einen Fehler ein. Vergleiche, wie viel Platz die Ladeanzeige und der fertige Inhalt brauchen.',
  links:[['Placeholder','placeholders'],['Spinner','spinners'],['Progress','progress']],
  source:{type:'documentation',label:'Bootstrap · Placeholders',url:'https://getbootstrap.com/docs/5.3/components/placeholders/'},
 },
} as const
export function loadingEditorial(system:'shadcn'|'bootstrap'){
 const selected=choices[system],slug=system+'-laden-und-fortschritt'
 const template:Record<string,any>={notes:''}
 for(const structure of pageStructures)template[structure.key]=Object.fromEntries(structure.sections.map(s=>[s.key,'']))
 template.pattern={
  task:'Zeige das Laden dort, wo der Inhalt erscheinen oder die Aktion ausgeführt werden soll. Lass andere Bereiche benutzbar, solange sie von diesem Vorgang unabhängig sind.',
  usage:selected.usage,
  flow:selected.flow,
  states:'Beim Aktualisieren: Lass vorhandene Daten stehen und kennzeichne sie als bisherigen Stand. Sperre Aktionen, die aktuelle Daten brauchen.\nBeim Nachladen: Ergänze neue Einträge, ohne die bisherigen zu ersetzen oder die Leseposition zu verschieben.\nBei Fehlern: Beende die Ladeanzeige und biete einen neuen Versuch an, wenn das sicher möglich ist.\nOhne Ergebnis: Zeige eine verständliche Leermeldung.\nOhne Speicherbestätigung: Erhalte die Eingabe. Sende sie nicht einfach erneut; die Änderung könnte bereits gespeichert sein.',
  accessibility:'Der Tastaturfokus bleibt bei der Aufgabe. Spinner und Ladeflächen bekommen keinen eigenen Tabstopp.\nScreenreader sollen erfahren, was lädt und wann es fertig ist. Eine gemeinsame Meldung genügt; nicht jeden Platzhalter einzeln ansagen.\nEine Sperre gilt auch für die Tastatur. Eine abgedunkelte Fläche allein reicht dafür nicht.\nBei reduzierter Bewegung bleibt der Status ohne Drehen oder Pulsieren erkennbar.',

 }
 const references=selected.links.map(([label,id])=>({type:'link',version:3,format:'',indent:0,fields:{url:`/systems/${system}/components/${id}`,linkType:'custom',newTab:false},children:[{type:'text',version:1,text:label}]}))
 const children:any[]=[]
 references.forEach((link,index)=>{if(index)children.push({type:'text',version:1,text:' · '});children.push(link)})
 children.push({type:'text',version:1,text:' · '},{type:'link',version:3,format:'',indent:0,fields:{url:`/systems/${system}/${system==='shadcn'?'laden-leer-fehler':'feedback'}`,linkType:'custom',newTab:false},children:[{type:'text',version:1,text:'Ergebnisse und Auswege'}]})
 return {slug,title:'Laden und Fortschritt',pageType:'pattern',summary:'Zeige, was lädt. Lass den Rest bedienbar.',skill:'arve-loading-handbook',template,
  content:[{blockType:'extensionExample' as const,blockId:blockId(slug+':demo'),sectionKey:'flow',...loadingExamplePackage,entryId:system,propsSchemaVersion:1,props:{},alternativeTitle:'Was lädt und was bleibt möglich?',alternativeText:'Acht steuerbare Beispiele: Kontaktkarte, Kurztext, Bild, Grafik, Speichern, Aktualisieren, Nachladen und Arbeitsbereich wechseln. Ladeanzeige und fertiger Inhalt brauchen gleich viel Platz. Die Notiz bleibt bedienbar, ausser wenn der ganze Arbeitsbereich wechselt. Ein weiterer Vergleich zeigt den Fortschritt bei fünf Dateien. Die Beispiele verwenden keine Datenverbindung.'},
   {blockType:'text' as const,blockId:blockId(slug+':links'),sectionKey:'states',body:{root:{type:'root',version:1,format:'',indent:0,direction:'ltr',children:[{type:'paragraph',version:1,format:'',indent:0,direction:'ltr',children}]}}}],
  externalLinks:[selected.source,...(system==='bootstrap'?[{type:'repository',label:'Quelle · v5.3.9',url:'https://github.com/twbs/bootstrap/blob/v5.3.9/scss/_spinners.scss'}]:[]),{type:'documentation',label:'WAI · Statusmeldungen',url:'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html'},{type:'documentation',label:'Layoutstabilität',url:'https://web.dev/articles/optimize-cls#images-without-dimensions'}],
  evidence:[system==='bootstrap'?'scss/_spinners.scss':'eingecheckte React-Bausteine Spinner, Skeleton und Button; Ablauf als lokale Handbuchempfehlung'],
 }
}
export function loadingSeedPage(system:'shadcn'|'bootstrap'){
 const {skill,evidence,...page}=loadingEditorial(system)
 return {...page,searchMetadata:{synonyms:['Loader','Loading','Ladezustand','Nachladen','Skeleton','Spinner','Backdrop','blockierendes Laden','Layoutverschiebung']},system,parent:system+'-patterns',structureRole:'page',chapterRole:null,pathMode:'chapter',order:system==='bootstrap'?47:3.5,_status:'published',editorialStatus:'review',editorialNote:'',authoringSkillMode:'override',authoringSkill:skill}
}
