/** Authored loading patterns. Shared page structure, system-owned choices and references. */
import {createHash} from 'node:crypto'
import {pageStructures} from '../../src/docs/page-structure'
export const loadingExamplePackage={packageId:'dev.arve.loading-patterns',packageVersion:'1.0.0'}
const blockId=(key:string)=>{const h=createHash('sha256').update('loading-pattern:'+key).digest('hex').slice(0,32);return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`}
const choices={
 shadcn:{
  usage:'Bekannte Text- oder Cardstruktur: Skeleton in passender Grösse. Bild oder Grafik: das tatsächliche Format reservieren und den laufenden Abruf lokal kennzeichnen. Eine Aktion ohne messbaren Umfang: Spinner am Auslöser. Ein belegter Mengenfortschritt: Progress mit passender Einheit.\n\nSperre nur abhängige Aktionen. Eine ladende Card lässt die übrige Ansicht nutzbar; ein laufendes Speichern verhindert die erneute Übermittlung. Ein globaler Backdrop braucht einen Grund, der alle Aktionen der betroffenen Ansicht betrifft.',
  flow:'Wähle einen Ladebereich und starte die lokale Probe. „Inhalt zeigen“ oder „Fehler zeigen“ beendet die Wartephase bewusst. Vergleiche denselben Bereich vor und nach dem Austausch: Textmenge, Bildformat und Buttonfläche bleiben nachvollziehbar.\n\nProbiere während des lokalen Ladens die benachbarte Notiz aus. Bei der globalen Variante ist die vollständige Beispielansicht gesperrt; die Simulationssteuerung bleibt ausserhalb. Diese Ablaufregeln sind Handbuchempfehlungen, keine automatischen Funktionen der shadcn-Komponenten.',
  links:[['Skeleton','skeleton'],['Spinner','spinner'],['Progress','progress']],
  source:{type:'documentation',label:'shadcn · Skeleton',url:'https://ui.shadcn.com/docs/components/skeleton'},
 },
 bootstrap:{
  usage:'Bekannte Text- oder Cardstruktur: Placeholder bilden den späteren Inhalt grob ab. Bei Bild oder Grafik zuerst das passende Format freihalten; ein lokaler Spinner kann den Abruf ergänzen. Im Aktionsbutton den Spinner neben der Beschriftung platzieren. Progress nur mit verlässlichem Mengenbezug einsetzen.\n\nEin Overlay ist keine Standardantwort auf eine langsame Card. Unabhängige Bereiche bleiben nutzbar; nur abhängige Aktionen werden während derselben Anfrage gesperrt. Ein globaler Backdrop ist hier auf den Wechsel eines ganzen Arbeitsbereichs begrenzt.',
  flow:'Wähle einen Ladebereich und starte die lokale Probe. Zeige danach gezielt Inhalt oder Fehler. Bootstrap-Placeholder und Spinner stehen im selben reservierten Bereich wie das Ergebnis; die Buttonbreite bleibt beim Beschriftungswechsel erhalten.\n\nDie Notiz neben einem lokal ladenden Bereich bleibt bedienbar. Die globale Variante sperrt dagegen die gesamte Beispielansicht einschliesslich Tastaturbedienung. Diese Sperr- und Abschlusslogik ergänzt die Bootstrap-Bausteine; sie wird nicht vom Spinner geliefert.',
  links:[['Placeholder','placeholders'],['Spinner','spinners'],['Progress','progress']],
  source:{type:'documentation',label:'Bootstrap · Placeholders',url:'https://getbootstrap.com/docs/5.3/components/placeholders/'},
 },
} as const
export function loadingEditorial(system:'shadcn'|'bootstrap'){
 const selected=choices[system],slug=system+'-laden-und-fortschritt'
 const template:Record<string,any>={notes:''}
 for(const structure of pageStructures)template[structure.key]=Object.fromEntries(structure.sections.map(s=>[s.key,'']))
 template.pattern={
  task:'Zeige, welcher Inhalt noch fehlt und was währenddessen möglich bleibt. Die Ladeanzeige gehört zur betroffenen Aufgabe; ihre Grösse darf keinen Umfang versprechen, den der spätere Inhalt nicht hat.',
  usage:selected.usage,
  flow:selected.flow,
  states:'Erstaufruf: bekannte Struktur und passenden Raum reservieren. Aktualisierung: den bisherigen Stand nach Möglichkeit lesbar lassen und als solchen kennzeichnen; Aktionen auf veralteten Daten gesondert beurteilen. Nachladen: bestehende Einträge und Leseposition erhalten.\n\nLeeres Ergebnis und Abruffehler beenden das Laden mit eigener Rückmeldung. Bei Teilantworten bleiben fertige Bereiche nutzbar. Veraltete Antworten dürfen neuere Kriterien nicht überschreiben. Dauert es ungewöhnlich lange, einen tatsächlich verfügbaren Ausweg nennen. Eine fehlende Speicherbestätigung ist kein sicherer Fehler: nicht ungeprüft erneut senden.',
  accessibility:'Der Status nennt den betroffenen Vorgang, ohne den Fokus auf den Loader zu versetzen. Dekorative Ladeflächen bleiben ohne Tabstopp und eigene Ansagen; ein gemeinsamer Status liegt ausserhalb des beschäftigten Inhaltsbereichs. aria-busy kennzeichnet Aktualisierung und sperrt keine Aktion.\n\nEine echte Sperre muss Maus und Tastatur betreffen, nicht nur die Fläche verdunkeln. Abbruch nur anbieten, wenn seine Wirkung geklärt ist. Bei reduzierter Bewegung bleibt der Zustand ohne Drehen oder Pulsieren verständlich. Schmale Ansicht, lange Beschriftungen und Austausch im eingebetteten Portal prüfen.',
 }
 const references=selected.links.map(([label,id])=>({type:'link',version:3,format:'',indent:0,fields:{url:`/systems/${system}/components/${id}`,linkType:'custom',newTab:false},children:[{type:'text',version:1,text:label}]}))
 const children:any[]=[]
 references.forEach((link,index)=>{if(index)children.push({type:'text',version:1,text:' · '});children.push(link)})
 children.push({type:'text',version:1,text:' · '},{type:'link',version:3,format:'',indent:0,fields:{url:`/systems/${system}/${system==='shadcn'?'laden-leer-fehler':'feedback'}`,linkType:'custom',newTab:false},children:[{type:'text',version:1,text:'Ergebnisse und Auswege'}]})
 return {slug,title:'Laden und Fortschritt',pageType:'pattern',summary:'Passende Anzeigen wählen, Inhalte stabil halten und nur sperren, was wirklich warten muss.',skill:'arve-loading-handbook',template,
  content:[{blockType:'extensionExample' as const,blockId:blockId(slug+':demo'),sectionKey:'flow',...loadingExamplePackage,entryId:system,propsSchemaVersion:1,props:{},alternativeTitle:'Was lädt und was bleibt möglich?',alternativeText:'Steuerbare lokale Fälle: Card und kurze Textpassage mit passender Platzreserve; Bild und Grafik im gleichbleibenden 16:9-Rahmen; Spinner im Button bei stabiler Breite; Aktualisierung mit bisherigem Stand; zwei nachgeladene Zeilen; ein begründeter globaler Backdrop. Unabhängige Notiz bleibt bei lokalen Fällen bedienbar, abhängige Aktionen sind gesperrt. Beim globalen Arbeitsbereichswechsel sind alle Aktionen innerhalb der Beispielansicht gesperrt. Inhalt und Abruffehler werden bewusst ausgelöst; ein separater Vergleich zählt fünf lokale Fortschrittsschritte. Das Beispiel speichert oder lädt keine produktiven Daten.'},
   {blockType:'text' as const,blockId:blockId(slug+':links'),sectionKey:'states',body:{root:{type:'root',version:1,format:'',indent:0,direction:'ltr',children:[{type:'paragraph',version:1,format:'',indent:0,direction:'ltr',children}]}}}],
  externalLinks:[selected.source,...(system==='bootstrap'?[{type:'repository',label:'Quelle · v5.3.9',url:'https://github.com/twbs/bootstrap/blob/v5.3.9/scss/_spinners.scss'}]:[]),{type:'documentation',label:'WAI · Statusmeldungen',url:'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html'},{type:'documentation',label:'Layoutstabilität',url:'https://web.dev/articles/optimize-cls#images-without-dimensions'}],
  evidence:[system==='bootstrap'?'scss/_spinners.scss':'eingecheckte React-Bausteine Spinner, Skeleton und Button; Ablauf als lokale Handbuchempfehlung'],
 }
}
export function loadingSeedPage(system:'shadcn'|'bootstrap'){
 const {skill,evidence,...page}=loadingEditorial(system)
 return {...page,searchMetadata:{synonyms:['Loader','Loading','Ladezustand','Nachladen','Skeleton','Spinner','Backdrop','blockierendes Laden','Layoutverschiebung']},system,parent:system+'-patterns',structureRole:'page',chapterRole:null,pathMode:'chapter',order:system==='bootstrap'?47:3.5,_status:'published',editorialStatus:'review',editorialNote:'',authoringSkillMode:'override',authoringSkill:skill}
}
