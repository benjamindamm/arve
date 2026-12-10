/** Authored Bootstrap reference content. Source values: upstream v5.3.9.
 * Local design recommendations and simulated workflows are explicitly labelled.
 * Consumed by the snapshot builder and the draft-only CMS update command. */
import {createHash} from 'node:crypto'
import {loadingEditorial} from './loading-pages'
export type EditorialPage = {slug:string; title:string; summary:string; pageType:string; skill?:string; template:Record<string,unknown>; content:any[]; externalLinks:{type:string;label:string;url:string}[]; evidence:string[]; homeTemplate?:Record<string,unknown>}
export const examplePackage = {packageId:'dev.arve.bootstrap-examples',packageVersion:'1.1.0'}
const upstream='https://github.com/twbs/bootstrap/blob/v5.3.9/'
const docs='https://getbootstrap.com/docs/5.3/'
export function editorialBlock(slug:string,key:string,block:any){
 const hash=createHash('sha256').update(`bootstrap-editorial:${slug}:${key}`).digest('hex').slice(0,32)
 return {...block,blockId:`${hash.slice(0,8)}-${hash.slice(8,12)}-${hash.slice(12,16)}-${hash.slice(16,20)}-${hash.slice(20)}`}
}
export function example(slug:string,entryId:string,sectionKey:string,title:string,text:string){return editorialBlock(slug,entryId,{blockType:'extensionExample',sectionKey,...examplePackage,entryId,propsSchemaVersion:1,props:{},alternativeTitle:title,alternativeText:text})}
function page(id:string,title:string,type:string,summary:string,fields:Record<string,string>,source:string,path:string,skill?:string,content:any[]=[]):EditorialPage{
 const slug=`bootstrap-${id}`
 return {slug,title,pageType:type,summary,skill,template:{notes:'',[type]:fields},content,externalLinks:[{type:'other',label:'Bootstrap · Dokumentation',url:docs+source},{type:'other',label:'Quelle · v5.3.9',url:upstream+path}],evidence:[path]}
}
const f=(id:string,title:string,summary:string,fields:Record<string,string>,source:string,path:string,skill:string,content:any[]=[])=>page(id,title,'foundation',summary,fields,source,path,`arve-${skill}-handbook`,content)
const l=(id:string,title:string,summary:string,fields:Record<string,string>,source:string,path:string,content:any[])=>page(id,title,'layout',summary,fields,source,path,'arve-page-layouts-handbook',content)
const patternSources:Record<string,[string,string]>={ 'formulare-validierung':['forms/validation/','site/content/docs/5.3/forms/validation.md'], 'suchen-filtern':['forms/overview/','site/content/docs/5.3/forms/overview.md'], feedback:['components/alerts/','site/content/docs/5.3/components/alerts.md'], navigation:['components/navbar/','site/content/docs/5.3/components/navbar.md'] }
const pat=(id:string,title:string,summary:string,fields:Record<string,string>,entry:string,text:string)=>page(id,title,'pattern',summary,fields,...patternSources[id],'arve-pattern-handbook',[example(`bootstrap-${id}`,entry,'flow',title,text)])
const hub=(id:string,title:string,summary:string,fields:Record<string,string>,source:string)=>page(id,title,'overview',summary,fields,source,`site/content/docs/5.3/${source.replace(/\/$/,'')}.md`)
const block=(id:string,key:string,sectionKey:string,body:any)=>editorialBlock(`bootstrap-${id}`,key,{sectionKey,...body})
const colorSource='Bootstrap 5.3.9 · scss/_variables.scss und scss/_variables-dark.scss; unveränderte Standardwerte.'
const families=[['primary','#0d6efd','Hauptaktion; keine automatisch festgelegte Markenfarbe.'],['secondary','#6c757d','Unterstützende Aktion; nicht mit deaktiviert verwechseln.'],['success','#198754','Bestätigter Erfolg; kein bloss gestarteter Vorgang.'],['danger','#dc3545','Fehler oder destruktive Aktion; Text nennt die konkrete Bedeutung.'],['warning','#ffc107','Warnung mit Handlungsbedarf; dunkler Text.'],['info','#0dcaf0','Sachliche Zusatzinformation; dunkler Text.'],['light','#f8f9fa','Helle Inhaltsfläche; kein eigener Status.'],['dark','#212529','Dunkle Fläche oder dunkler Text auf heller Fläche.']]
const palette=block('farben','roles','roles',{blockType:'colorPalette',title:'Rolle wählen, nicht Lieblingsfarbe',description:'Helle Standardpalette. Die Beispiele zeigen opake Grundwerte; Hover, Transparenz und Dark Mode werden separat beurteilt.',colors:families.map(([name,value,usage])=>({name,value,token:`--bs-${name}`,usage})),source:colorSource})
const contrast=block('farben','contrast','accessibility',{blockType:'contrastComparison',title:'Lesbare Paarungen',description:'Berechnung für opake sRGB-Werte. Textziel: WCAG 2.2 AA, 1.4.3, normaler Text mit 4,5:1. Das Ergebnis bewertet dieses Farbpaar, nicht die vollständige Komponente.',initiallyVisible:4,pairs:[
 {label:'Primäre Aktion · Standard',preview:'action',foregroundName:'Weiss',foreground:'#ffffff',backgroundName:'primary',background:'#0d6efd',sample:'Änderungen speichern',target:4.5,context:'Standardpaarung von .btn-primary. Hover und Gedrückt haben andere Flächenwerte.'},
 {label:'Warnhinweis · lesbar',preview:'text',foregroundName:'Dunkler Text',foreground:'#212529',backgroundName:'warning',background:'#ffc107',sample:'Prüfe die Empfängeradresse.',target:4.5,context:'Text und Symbol erklären die Warnung.'},
 {label:'Warnhinweis · ungeeignet',preview:'text',foregroundName:'Weiss',foreground:'#ffffff',backgroundName:'warning',background:'#ffc107',sample:'Prüfe die Empfängeradresse.',target:4.5,context:'Für normalen Text durch die dunkle Paarung ersetzen; nicht bloss die Schrift fetter machen.'},
 {label:'Fliesstext · helle Fläche',preview:'text',foregroundName:'body-color',foreground:'#212529',backgroundName:'body-bg',background:'#ffffff',sample:'Die Änderungen wurden gespeichert.',target:4.5,context:'Ausgangspaarung im hellen Modus.'},
 {label:'Fliesstext · dunkle Fläche',preview:'text',foregroundName:'body-color · dark',foreground:'#dee2e6',backgroundName:'body-bg · dark',background:'#212529',sample:'Die Änderungen wurden gespeichert.',target:4.5,context:'Bootstrap-Dark-Mode. Beispiele dieses Handbuchs starten hell; daraus folgt keine Prüfung sämtlicher dunkler Komponenten.'},
 {label:'Dekorative Trennlinie · kein Feldrand',preview:'boundary',foregroundName:'gray-300',foreground:'#dee2e6',backgroundName:'Weiss',background:'#ffffff',sample:'Dekorative Trennung',context:'Kein pauschales 3:1-Ziel: Dekoration und notwendige Erkennungsmerkmale unterscheiden. Einen benötigten Feldrand im tatsächlichen Kontext prüfen.'}
 ],source:colorSource})
export const bootstrapEditorialPages:EditorialPage[]=[
 f('farben','Farben','Farben nach Bedeutung wählen und lesbare Text-Flächen-Paare kombinieren.',{
 purpose:'Wähle Farbe nach ihrer Aufgabe: Handlung hervorheben, Rückmeldung erklären oder Text und Flächen unterscheiden. Bootstraps Standardpalette definiert weder deine Marke noch eine Chartpalette.',
 roles:'Primary hebt die führende Handlung hervor, secondary eine unterstützende. Erfolg, Warnung, Fehler und Information brauchen jeweils erklärenden Text. Grundfläche und Inhaltsfläche werden über body-/secondary-/tertiary-bg unterschieden, nicht über Statusfarben. Auswahl, Fokus und Hover bleiben verschiedene Zustände.',
 source:'Die Farbproben zeigen unveränderte Bootstrap-Werte. Für Hinweise stehen pro Rolle text-emphasis, bg-subtle und border-subtle bereit; diese drei Werte gemeinsam einsetzen. Im Dark Mode wechseln die zugehörigen Werte über data-bs-theme="dark". Eigene Markenfarben sind ein Theme-Entwurf und verlangen neue Paarprüfungen.',
 accessibility:'Prüfe Vordergrund und Hintergrund gemeinsam; die Vergleiche nennen die Werte und das Kontrastergebnis. Bei Bildern, Transparenz und Fokus-Schatten zählt die tatsächlich sichtbare Mischfarbe. Ergänze farbige Status immer durch Text. Diagramme brauchen eine eigene Zuordnung: Ein negativer Datenwert ist nicht automatisch ein Fehler.'
 },'customize/color/','scss/_variables.scss','color',[palette,block('farben','grays','roles',{blockType:'colorPalette',title:'Flächen und Graustufen',description:'Wähle helle Werte für Flächen und prüfe Text und Konturen gegen den jeweiligen Hintergrund.',colors:['#f8f9fa','#e9ecef','#dee2e6','#ced4da','#adb5bd','#6c757d','#495057','#343a40','#212529'].map((value,i)=>({name:`Gray-${(i+1)*100}`,value,token:`--bs-gray-${(i+1)*100}`,usage:i<3?'Flächen und dekorative Trennung; erforderliche Kontur separat prüfen.':'Text oder Kontur nur mit geprüfter angrenzender Fläche.'})),source:colorSource}),contrast]),
 f('typografie','Typografie','Textrollen im Zusammenhang, Schriftgewichte und begrenzte Lesebreiten.',{
 purpose:'Mache Seitentitel, Lesetext und ergänzende Hinweise durch Grösse und Gewicht unterscheidbar. Verwende dafür Bootstraps Systemschrift-Stack; eine eigene Hausschrift wird hier nicht geladen.',
 roles:'Wähle die Überschriftenebene nach der Dokumentstruktur, die Schriftgrösse nach dem gewünschten Gewicht. Ein Display-Stil erzeugt keine zusätzliche h1. Nutze lead für einen kurzen Einstieg und small für ergänzende Angaben. Wichtige Einschränkungen bleiben ebenso gut lesbar wie der Haupttext.',
 source:'Bootstrap: Basis 1 rem, Zeilenhöhe 1,5; Überschriften Gewicht 500 und Zeilenhöhe 1,2. RFS verkleinert grosse Werte unterhalb seines 1200-px-Breakpoints; h5 und h6 bleiben im Standard bei 1,25 beziehungsweise 1 rem. Die Proben zeigen feste Endwerte, keine RFS-Simulation. Die sichtbaren Schnitte hängen von der lokal verfügbaren Systemschrift ab; die Beispiele sind deutsch und prüfen keine weitere Sprachfassung.',
 accessibility:'Lass Text umbrechen und mit Browserzoom wachsen. Die Probe empfiehlt 65 ch Lesebreite; Bootstrap gibt diesen Wert nicht vor. Kürze nur entbehrliche Ausschnitte und biete den vollständigen Inhalt in einer erreichbaren Detailansicht an. Ein title-Attribut allein reicht dafür nicht. Eine Schriftgrösse allein sichert noch keine gute Lesbarkeit.'
 },'content/typography/','scss/_type.scss','typography',[
 block('typografie','composition','roles',{blockType:'typographySpecimen',title:'Eine klare Textfolge',description:'Lokale Zusammenstellung vorhandener Bootstrap-Stile. Die Hierarchie bleibt auch ohne Farbe erkennbar.',fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',mode:'composition',gapRem:1,samples:[{role:'Seitentitel · h1-Endwert',sample:'Benachrichtigungen',sizeRem:2.5,lineHeight:1.2,weight:500,letterSpacingEm:0,maxWidthCh:24,usage:'Ein Haupttitel pro dargestellter Seite.'},{role:'Einführung · lead',sample:'Lege fest, welche Änderungen dich erreichen sollen.',sizeRem:1.25,lineHeight:1.5,weight:300,letterSpacingEm:0,maxWidthCh:65,usage:'Kurzer Einstieg; nicht jeder Absatz wird zum Lead.'},{role:'Abschnitt · h2-Endwert',sample:'E-Mail-Benachrichtigungen',sizeRem:2,lineHeight:1.2,weight:500,letterSpacingEm:0,maxWidthCh:32},{role:'Fliesstext',sample:'Wähle die für dich relevanten Meldungen. Du kannst die Einstellung später ändern. Änderungen gelten nach dem Speichern.',sizeRem:1,lineHeight:1.5,weight:400,letterSpacingEm:0,maxWidthCh:65},{role:'Ergänzende Hilfe · small',sample:'Sicherheitsrelevante Meldungen erhältst du weiterhin.',sizeRem:.875,lineHeight:1.5,weight:400,letterSpacingEm:0,maxWidthCh:65}],source:'Bootstrap 5.3.9 · _variables.scss; Anordnung und Lesebreite: Empfehlung dieses Handbuchs.'}),
 block('typografie','headings','roles',{blockType:'typographySpecimen',title:'Überschriften und Display-Stil',description:'Feste Endgrössen zur Auswahl der visuellen Gewichtung. Semantische Ebenen folgen dem Dokument; responsive RFS-Verkleinerung wird hier nicht simuliert.',fontFamily:'system-ui, sans-serif',mode:'comparison',samples:[2.5,2,1.75,1.5,1.25,1].map((sizeRem,i)=>({role:`h${i+1} · Endgrösse`,sample:'Informationen zum Vorgang',sizeRem,lineHeight:1.2,weight:500,letterSpacingEm:0,usage:'Grösse wählen und semantische Ebene unabhängig passend setzen.'})).concat([{role:'Display 3 · Endgrösse',sample:'Überblick',sizeRem:4,lineHeight:1.2,weight:300,letterSpacingEm:0,usage:'Sehr kurze hervorgehobene Botschaft; kein Ersatz für die normale Seitenüberschrift.'}]),source:'Bootstrap 5.3.9 · $h1-font-size bis $h6-font-size und $display-font-sizes.'}),
 block('typografie','weights','roles',{blockType:'typographySpecimen',title:'Schnitte am selben Text vergleichen',description:'Numerische Anforderung an die Systemschrift. Ob ein echter Schnitt vorhanden ist oder synthetisiert wird, hängt vom Gerät ab. Laufweite bleibt im Standard normal (hier 0 em).',fontFamily:'system-ui, sans-serif',mode:'comparison',samples:[300,400,500,600,700].map(weight=>({role:`Gewicht ${weight}`,sample:'Änderungen nachvollziehbar machen',sizeRem:1,lineHeight:1.5,weight,letterSpacingEm:0,usage:weight>=600?'Gezielte Betonung, keine eigene Überschriftenebene.':weight===300?'Kurzer Einstieg mit lead.':weight===400?'Lesetext und ergänzende Hilfe.':'Überschriften im Bootstrap-Standard.'})),source:'Bootstrap 5.3.9 · font-weight-Utilities.'})]),
 f('abstaende','Abstände und Grössen','Nähe, Gruppentrennung und Innenraum mit einer gemeinsamen Abstandsskala.',{
 purpose:'Halte Label, Feld und Hilfe nah beieinander. Trenne Feldgruppen deutlicher und neue Themen mit mehr Weissraum. So zeigt Abstand, was zusammengehört.',
 roles:'Das Formularbeispiel empfiehlt Werte aus der Bootstrap-Skala: 8 px zwischen Label und Feld, 4 px zur Hilfe, 16 px zwischen Feldgruppen und 24 px zum Nachbarbereich. Innenabstand hält Inhalt vom Rand fern; zähle ihn nicht nochmals als Aussenabstand. Eine kompakte Tabelle braucht weniger Raum als ein Formular.',
 source:'Bootstrap leitet die Utility-Stufen 0 bis 5 von $spacer: 1rem ab. Der Index ist keine Pixelzahl; 3 bedeutet 1 rem, 5 bedeutet 3 rem. Bei 16-px-Wurzelschrift ergeben sich die beschrifteten Beispielwerte. Raster-Gutter werden unter Container und Grid erklärt.',
 accessibility:'Wenig Platz ist kein Grund, alle Klickziele zu verkleinern. Sichtbare Form, aktive Fläche und Abstand zum nächsten Ziel getrennt prüfen. WCAG 2.2 AA, 2.5.8 nennt 24 × 24 CSS-px oder zulässige Abstands-/weitere Ausnahmen; das ist keine pauschale Mindesthöhe für jedes Element. Textvergrösserung darf Hilfe und Aktionen nicht überlagern.'
 },'utilities/spacing/','scss/_variables.scss','spacing',[
 block('abstaende','groups','roles',{blockType:'spacingExample',title:'Ein Zusammenhang, mehrere Abstände',description:'Statische Empfehlung für ein kompaktes Formular. Gemeinsame Kanten und unterschiedliche Abstände ordnen die Inhalte, ohne jede Gruppe einzurahmen.',paddingRem:1.5,labelGapRem:.5,helpGapRem:.25,groupGapRem:1,outerGapRem:1.5,groups:[{label:'Name',value:'Alex Beispiel',help:'So erscheint dein Name im Verzeichnis.'},{label:'E-Mail-Adresse',value:'alex@beispiel.ch',help:'Für Nachrichten zu deinem Konto.'}],source:'Werte aus Bootstrap 5.3.9; Verwendung in dieser Probe: Handbuchempfehlung.'}),
 block('abstaende','scale','source',{blockType:'spacingScale',title:'Die sechs Utility-Stufen',steps:[0,.25,.5,1,1.5,3].map((valueRem,i)=>({name:`Stufe ${i}`,valueRem,token:`m-${i} / p-${i}`,usage:['Kein zusätzlicher Abstand','Enge Zuordnung','Zusammengehörige Elemente','Feldgruppen','Bereiche oder Innenraum','Grosszügige Abschnittstrennung'][i]})),source:'Bootstrap 5.3.9 · $spacers; Einsatztexte sind Handbuchempfehlungen.'})]),
 f('form-und-ebenen','Form und Ebenen','Abstand, Kontur, Fläche und Überlagerung gezielt unterscheiden.',{
 purpose:'Ordne Inhalte zuerst mit Ausrichtung und Weissraum. Ergänze eine Kontur, wenn eine Gruppe klar begrenzt sein soll, oder eine abgesetzte Fläche, wenn sie hervorstechen soll. Überlagerungen eignen sich für vorübergehende Ergänzungen und Unterbrechungen.',
 roles:'Rundung und Schatten machen eine Fläche nicht bedienbar. Wähle aus Bootstraps Radien und drei Schatten-Utilities wenige zusammenpassende Ausführungen. Vergleiche Kontur und Schatten bei gleichem Inhalt und gleicher Fläche. Verbundene Buttons teilen sich die inneren Kanten; nur die Aussenkanten werden gerundet.',
 source:'Standardradius: 0,375 rem; kleine Variante: 0,25 rem; grosse Variante: 0,5 rem. Bootstrap trennt den Komponenten-Stapel von Schatten: Dropdown 1000, Modal 1055, Tooltip 1080 sind z-index-Werte, keine visuellen Höhenstufen. Ein eigener Stacking Context kann diese Reihenfolge begrenzen.',
 accessibility:'Ersetze Fokusring und nötige Feldkontur nicht durch einen Schatten. Für Fokusfalle, Escape und Fokusrückkehr gelten die Regeln von Modal und Offcanvas. Die Überlagerung in der Probe bleibt innerhalb des Beispiels, damit sie keine Erläuterungen verdeckt.'
 },'utilities/shadows/','scss/_variables.scss','shape-layers',[example('bootstrap-form-und-ebenen','shape','roles','Flächen im selben Umfeld','Drei gleich grosse Inhaltsgruppen im selben Umfeld: ohne Hülle, mit Kontur, mit Schatten. Position und Inhalt bleiben gleich; nur die Begrenzung ändert sich. Eine zweite Probe zeigt eine lokal begrenzte Überlagerung über einer Liste.')]),
 f('icons','Icons','Originalzeichen finden, benennen und mit oder ohne Text einsetzen.',{
 purpose:'Ergänze Handlungen und Status durch wiedererkennbare Zeichen. Füge bei mehrdeutigen Motiven Text hinzu; auch ein verbreitetes Icon ist nicht für jede Zielgruppe selbsterklärend.',
 roles:'Kombiniere Text und Icon zur selben Handlung, etwa „Herunterladen“. Ergänze ein Statuszeichen durch „Gespeichert“, sobald der Erfolg bestätigt ist. Ein Button ohne sichtbaren Text braucht einen zugänglichen Namen und genügend aktive Fläche. Die Probe nutzt Original-SVGs aus Bootstrap Icons.',
 source:'Bootstrap Icons 1.13.2 ist eine getrennte MIT-lizenzierte Bibliothek. Sie ist nicht in Bootstrap-CSS enthalten. Die Probe verwendet eine kleine SVG-Auswahl aus dem offiziellen Paket. Outline und Fill sind unterschiedliche Zeichenvarianten; es gibt keinen globalen Strichstärkenregler wie bei einer Stroke-Iconfamilie. Neue Motive zuerst im Originalkatalog suchen. Eine eigene Erweiterung benötigt dokumentierte Herkunft und dieselbe Prüfung im Gebrauch.',
 accessibility:'Dekorative SVGs neben sichtbarem Text werden ausgeblendet. Icon-only-Aktionen behalten einen Namen auch ohne Tooltip. Vergleiche 16, 20 und 24 px im Textzusammenhang; diese Auswahl ist eine Handbuchempfehlung und keine universelle Grösse. Bei eigener Farbgebung gilt das Kontrastziel für das tatsächliche Symbol gegen seine Fläche.'
 },'extend/icons/','site/content/docs/5.3/extend/icons.md','icons',[example('bootstrap-icons','icons','roles','Icons im Gebrauch','Originale Bootstrap-Icons zeigen Download mit Text, eine benannte Schliessen-Aktion und einen Status. Derselbe Pfeil erscheint mit 16, 20 und 24 px neben Text; Herz und ausgefülltes Herz vergleichen unterschiedliche Zeichenvarianten.')]),
 f('bewegung','Animation','Was Bewegung bedeutet, welche Zeiten gelten und was bei reduzierter Animation bleibt.',{
 purpose:'Zeige durch Bewegung, was sich verändert: Ein Button reagiert auf Betätigung, ein Panel öffnet Inhalt, ein Spinner begleitet die Verarbeitung. Zeige Erfolg erst, wenn das Ergebnis bestätigt ist.',
 roles:'Nutze Farb- oder Schattenwechsel für eine Bedienreaktion, Aufklappen oder Einblenden für neuen Inhalt und einen Spinner mit lesbarem Status für Verarbeitung. „Mikroanimation“ sagt nur, wie klein die Bewegung ist; wähle sie nach ihrer Aufgabe.',
 source:'Bootstrap 5.3.9 verwendet komponentenspezifische Rezepte, keine universelle Zeitskala: Button-Farbe 150 ms ease-in-out, Collapse-Höhe 350 ms ease, Offcanvas-Transform 300 ms ease-in-out. Die Vergleichsprobe verwendet zusätzlich 150/300/600 ms als beschriftete Analysewerte, nicht als neue System-Tokens.',
 accessibility:'Die laufende Probe startet nur auf Auftrag. Bei reduzierter Bewegung bleibt derselbe Zielinhalt direkt erreichbar. Bootstrap reduziert viele Übergänge, stoppt aber nicht jede Automatik: Spinner werden im Standard langsamer, ein Carousel kann weiterwechseln. Die Demonstration ergänzt deshalb einen ruhigen Verarbeitungsstatus. Auto-Inhalte brauchen eine echte Pause; Fokus und Lesereihenfolge dürfen nicht vom Animationsende abhängen.'
 },'getting-started/accessibility/#reduced-motion','scss/_transitions.scss','animation',[example('bootstrap-bewegung','animation','roles','Bedeutung, Zeit und ruhige Alternative','Wähle Bedienreaktion, Aufklappen oder Verarbeitung und starte die Probe. Dauer und Verlauf lassen sich getrennt vergleichen. Die reduzierte Alternative zeigt denselben Zielzustand beziehungsweise den Text „Wird verarbeitet“ ohne Bewegung. Dies ist ein lokaler Vergleich, kein universeller Bootstrap-Timingstandard.')]),
 f('interaktion','Interaktion','Bedienbarkeit erkennen und Hover, Fokus, Auswahl und Deaktivierung unterscheiden.',{
 purpose:'Mache Bedienbarkeit vor dem ersten Klick sichtbar: unterstreiche Textlinks und gib Buttons eine erkennbare Aktionsfläche. Ob ein Element navigiert oder etwas ausführt, entscheidet sein Verhalten.',
 roles:'Ein Link öffnet ein Ziel, auch wenn er wie ein Button aussieht. Ein Button führt eine Handlung aus, auch als dezenter Text. Unterscheide Hover am Mauszeiger, Fokus am Tastaturziel und bleibende Auswahl. Einfügemarke und Textmarkierung zeigen die Bearbeitung im Text; sie ersetzen keinen Fokusring.',
 source:'Bootstrap liefert komponentenabhängige Fokusrezepte, keine überall identische Ringfarbe oder -breite. Native disabled-Felder und -Buttons verlassen die Tab-Reihenfolge. aria-disabled kennzeichnet nur den Zustand und unterbindet keine Aktion; bei fokussierbaren Alternativen muss die Anwendung Maus und Tastatur selbst sperren.',
 accessibility:'Tab folgt der logischen Reihenfolge, Enter aktiviert einen Link, Enter oder Leertaste einen nativen Button. Escape richtet sich nach der Komponente: Ein Modal kann schliessen, eine unveränderte Eingabe wird dadurch nicht global verworfen. Nach einem Dialog kehrt der Fokus sinnvoll zurück. Unterstreichung, Kontur und Text sichern Erkennbarkeit auch ohne Hover und Farbe.'
 },'helpers/focus-ring/','scss/_buttons.scss','interaction',[example('bootstrap-interaktion','interaction','roles','Link, Button und tatsächlicher Fokus','Zwei echte Links führen zum selben sichtbaren Ziel: einmal als Text, einmal als Button gestaltet. Eine getrennte Schaltfläche ändert einen lokalen Zustand. Native Deaktivierung und eine ausdrücklich begründete aria-disabled-Variante zeigen unterschiedliche Tab-Erreichbarkeit. Fokus lässt sich mit der Tastatur tatsächlich prüfen.')]),
 l('container-und-grid','Container und Grid','Container, zwölf Spalten und Zwischenräume an derselben Anordnung vergleichen.',{
 purpose:'Begrenze mit einem Container die Inhaltsbreite und verteile sie bei Bedarf auf Spalten. Stelle Bereiche nur nebeneinander, wenn sie gemeinsam gebraucht werden. Für einen kurzen Text genügt ein einzelner begrenzter Bereich.',
 regions:'Der Container umfasst den Inhalt; eine row bündelt die col-Bereiche. Die drei gleichrangigen Themen der Probe behalten beim Stapeln ihre Lesereihenfolge. Lass eine letzte Rasterzelle frei, wenn kein weiterer Inhalt nötig ist.',
 grid:'Bootstrap hat zwölf Rasterspalten. Die Standard-Gutter betragen insgesamt 1,5 rem zwischen zwei Spalten. Container-Maximalbreiten: sm 540, md 720, lg 960, xl 1140 und xxl 1320 CSS-px. Unter 576 px ist .container mit seitlichem Innenraum fluid. Die Probe ist ein Schema; sie bildet nicht jede Containerstufe massstäblich nach.',
 responsive:'Das lokale Schema richtet sich nach dem verfügbaren Inhaltsbereich: unter 48 rem eine Spalte, ab 48 rem drei. Bootstrap-md und -xl beziehen sich dagegen auf den Viewport. Wer das Rezept mit col-Klassen umsetzt, muss den Platz nach Abzug von Navigation und Seitenrändern gesondert prüfen; die gleichen Zahlen sind nicht die gleiche Regel.',
 accessibility:'Die DOM-Reihenfolge trägt auch die schmale Ansicht. Visuelles Umsortieren erzeugt keine neue Tastaturreihenfolge. Bei Zoom und langen Überschriften prüfen, ob Regionen wachsen und alle Inhalte erreichbar bleiben. Eine nötige breite Tabelle scrollt lokal; der ganze Seitenrahmen darf nicht unbemerkt überlaufen.'
 },'layout/grid/','scss/_grid.scss',[block('container-und-grid','grid','regions',{blockType:'layoutSpecimen',title:'Drei Themen, je nach Platz eine bis drei Spalten',description:'Lokales Rezept nach verfügbarer Inhaltsbreite. Bootstrap liefert das Raster, nicht diese Container-Umbruchregel.',arrangement:'grid',containerMaxRem:82.5,gapRem:1.5,showNarrow:true,breakpointRem:48,narrowGapRem:1,columns:3,narrowColumns:1,regions:[{role:'card',label:'Profil',content:'Name, Kontakt und Sprache'},{role:'card',label:'Sicherheit',content:'Zugang und Anmeldeverfahren'},{role:'card',label:'Meldungen',content:'Abonnierte Benachrichtigungen'}],behavior:'Ab 48 rem verfügbarer Inhaltsbreite drei Spalten, darunter eine. Die Seitenränder und eine äussere Navigation zählen nicht zur Inhaltsbreite.',source:'Bootstrap 5.3.9 Grid; Spaltenwahl: Empfehlung dieses Handbuchs.'})]),
 l('seitenlayout','Seitenlayout','Stabiler Seitenrahmen mit Hauptinhalt und ergänzenden Informationen.',{
 purpose:'Halte Navigation, Seitentitel und Hauptaufgabe beim Seitenwechsel an wiedererkennbaren Orten. Füge einen zweiten Bereich nur hinzu, wenn er die Aufgabe unterstützt.',
 regions:'Kopf und Navigation führen zum aktuellen Bereich. Titel, Aufgabe und Abschlussaktion stehen im Hauptinhalt. Kontakt und Unterlagen ergänzen ihn in der Sidebar; ohne diese Inhalte entfällt sie. Selten benötigte Verweise stehen im Fuss.',
 grid:'Das lokale Schema teilt die Fläche bei maximaler Breite ungefähr im Verhältnis 2:1, mit 1,5 rem Trennung. Die Zusatzinfos bleiben im Rezept 23,25 rem breit; der Hauptinhalt erhält den übrigen Platz. Das ist keine exakte col-8/col-4-Umsetzung. Ein weiter Hauptbereich macht Fliesstext nicht automatisch vollbreit.',
 responsive:'Ab 62 rem verfügbarer Inhaltsbreite steht die Sidebar daneben, darunter folgt sie dem Hauptinhalt. Das ist eine lokale Containergrenze, nicht Bootstrap-lg (992 CSS-px Viewportbreite). Lange Zusatzinhalte wachsen ohne feste Höhe. Das Schema zeigt die Reihenfolge, keine funktionierende mobile Navigation; Sticky ist keine Voraussetzung.',
 accessibility:'Ein benannter nav-Bereich und genau ein main strukturieren die Seite. Ein Sprunglink führt am Rahmen vorbei zur Hauptaufgabe. Fokus- und Lesereihenfolge bleiben Kopf → Hauptinhalt → Ergänzungen. Eine mobile Überlagerungsnavigation benötigt eigene Öffnen-/Schliessen-Regeln; das statische Schema beweist diese Bedienung nicht.'
 },'layout/columns/','scss/mixins/_grid.scss',[block('seitenlayout','frame','regions',{blockType:'layoutSpecimen',title:'Hauptaufgabe mit hilfreicher Ergänzung',description:'Statisches Rahmenrezept; Kontakte und Unterlagen erklären den Nutzen der Sidebar.',arrangement:'main-sidebar',containerMaxRem:71.25,gapRem:1.5,showNarrow:true,breakpointRem:62,narrowGapRem:1.5,mainMinRem:28,sidebarRem:23.25,regions:[{role:'header',label:'Serviceportal'},{role:'navigation',label:'Übersicht · Anträge · Profil'},{role:'main',label:'Kontaktdaten ändern',content:'Aktuelle Daten prüfen und Änderungen erfassen.',actionLabel:'Änderungen speichern'},{role:'aside',label:'Fragen zum Antrag?',content:'Kontakt: Serviceteam\nUnterlage: Hinweise zur Datenänderung'},{role:'footer',label:'Kontakt · Rechtliches'}],behavior:'Umbruch nach Inhaltsbreite: unter 62 rem folgt die Ergänzung nach der Hauptaufgabe. Die Sidebar misst in der breiten Anordnung 23,25 rem; der Hauptbereich wächst. Keine feste Höhe und keine eigene Scrollfläche.',source:'Bootstrap 5.3.9 Grid; Regionen und Aufteilung: Handbuchrezept.'})]),
 l('dashboard','Dashboard','Kennzahlen mit Kontext und nachvollziehbarem Weg zu Details anordnen.',{
 purpose:'Ordne Kennzahlen so, dass wiederkehrende Entscheidungen möglich werden. Ein Dashboard kombiniert das Bootstrap-Raster mit passenden Inhalten. Für einen einzelnen gesuchten Datensatz ist eine Liste meist direkter.',
 regions:'Beginne mit Zeitraum und aktiven Filtern. Zeige danach wenige Kennzahlen mit Einheit und Bezugszeitraum sowie einen Verlauf oder eine Zusammensetzung. Halte den Weg zu Details sichtbar. In der Probe stehen fiktive Service-Anfragen; eine Textzusammenfassung vertritt das Diagramm.',
 grid:'Kennzahlen sind gleichrangige Bereiche im Bootstrap-Raster. Ihre Anzahl folgt der Aufgabe; drei in der Probe sind keine Systemvorgabe. Der Hauptbereich nutzt die volle Inhaltsbreite, während erläuternder Text begrenzt bleibt. Kartenrahmen sind optional.',
 responsive:'Das lokale Schema stapelt Kennzahlen unter 48 rem verfügbarer Inhaltsbreite. Die Grenze ist keine Bootstrap-Viewport-Stufe; bei längeren Werten muss sie überprüft werden. Diagramme behalten ihre Aussage, nicht zwingend dieselben Details. Tabellen dürfen lokal scrollen oder einen klar beschrifteten Detailweg anbieten. Wesentliche Werte nicht allein wegen kleiner Breite verbergen.',
 accessibility:'Nenne Einheit und Zeitraum an den Kennzahlen. Beschreibe Veränderungen mit Richtung und Wert statt nur Rot oder Grün. Ergänze Diagramme durch eine verständliche Zusammenfassung oder Datentabelle. Lass den Fokus beim Filter und kündige das aktualisierte Ergebnis an; diese Ansage ist im statischen Schema nicht enthalten.'
 },'layout/grid/','scss/_grid.scss',[block('dashboard','sections','regions',{blockType:'layoutSpecimen',title:'Überblick mit erkennbarem Bezugsrahmen',description:'Illustrative Kennzahlen für Service-Anfragen. Anordnung: lokale Empfehlung, keine mitgelieferte Dashboard-Komponente.',arrangement:'grid',containerMaxRem:71.25,gapRem:1.5,showNarrow:true,breakpointRem:48,narrowGapRem:1,columns:3,narrowColumns:1,regions:[{role:'header',label:'Diese Woche · Alle Teams'},{role:'card',label:'Eingegangen',content:'42 Anfragen · diese Woche'},{role:'card',label:'Abgeschlossen',content:'36 Anfragen · diese Woche'},{role:'card',label:'Noch offen',content:'6 Anfragen · aktueller Stand'},{role:'footer',label:'Entwicklung und Details',content:'Die meisten offenen Anfragen stammen von heute. Im echten Produkt ergänzen Verlauf und Datentabelle den Überblick.',actionLabel:'Offene Anfragen ansehen'}],behavior:'Die Reihenfolge bleibt bei weniger Platz erhalten. Konkrete Chartdarstellung und Filterlogik gehören zur Anwendung.',source:'Bootstrap Grid; Inhaltsreihenfolge: Handbuchrezept.'})]),
 l('formular-layout','Formular-Layout','Felder, Hilfen und Aktionen ohne unnötige Spalten oder Hüllen anordnen.',{
 purpose:'Beginne mit einer klaren Feldfolge in einer Spalte. Stelle zwei kurze, eng zusammengehörige Angaben nur dann nebeneinander, wenn ausreichend Platz bleibt.',
 regions:'Stelle Einführung und Hinweise zu Pflichtangaben vor die Felder. Halte Label, Eingabe und Hilfe zusammen; fasse mehrere Einheiten bei Bedarf zu benannten Gruppen zusammen. Fehler stehen am Feld oder in einer Übersicht vor dem Formular. Die Abschlussaktion folgt allen zugehörigen Feldern.',
 grid:'Bootstrap stellt .row, .col-* und Gutter bereit, entscheidet aber nicht über Feldzusammenhänge. Die Probe begrenzt das Formular auf 40 rem und zeigt Feldpaare im Verhältnis 1:2. Diese Lesebreite ist eine Handbuchempfehlung. Postleitzahl und Ort dürfen gemeinsam stehen; eine lange Nachricht erhält die volle Feldbreite.',
 responsive:'Im lokalen Rezept stehen Postleitzahl und Ort ab 30 rem Formularbreite nebeneinander; darunter stapeln sie sich. Das ist eine Containerregel, keine Bootstrap-Viewport-Stufe. Hilfen und Fehlermeldungen wachsen nach unten. Aktionsbeschriftungen dürfen umbrechen; eine Bildschirmtastatur darf den Abschluss nicht dauerhaft verdecken. Keine feste Formularhöhe und keine zusätzlichen inneren Scrollbereiche.',
 accessibility:'Sichtbare Labels gehören zu den Eingaben. Gruppierung mit fieldset/legend nutzen, wenn eine gemeinsame Frage mehrere Optionen umfasst; gewöhnliche Textfelder brauchen nicht für jedes Feld ein eigenes fieldset. Prüfzeitpunkt und Fehlerfokus werden im Pattern Formulare und Validierung festgelegt.'
 },'forms/layout/','scss/forms/_form-control.scss',[block('formular-layout','single','regions',{blockType:'layoutSpecimen',title:'Eine Aufgabe, eine Feldfolge',description:'Statisches Schema. Feldgruppierung und Platz für Rückmeldungen stehen im Vordergrund.',arrangement:'single',containerMaxRem:71.25,gapRem:1.5,showNarrow:true,breakpointRem:48,narrowGapRem:1,singleMaxRem:40,regions:[{role:'main',label:'Kontaktadresse',content:'Name\nStrasse und Hausnummer\nPostleitzahl + Ort\nOptionale Nachricht\nRückmeldung direkt am betroffenen Feld',actionLabel:'Adresse speichern'}],behavior:'Feldpaare stapeln sich bei wenig Platz. Der Formularinhalt wächst, statt in einer festen Cardhöhe zu scrollen.',source:'Bootstrap Form Layout; 40-rem-Begrenzung und Feldfolge: Handbuchrezept.'})]),
 pat('formulare-validierung','Formulare und Validierung','Eingeben, Fehler korrigieren und einen bestätigten Abschluss erkennen.',{
 task:'Erfasse eine Kontaktadresse, lass Fehler gezielt korrigieren und erhalte bereits gültige Angaben. Zeige den Abschluss erst nach bestätigter Speicherung; fehlerfreie Felder allein reichen nicht.',
 usage:'Fasse zusammengehörige Angaben in einem Formular mit gemeinsamer Abschlussaktion zusammen. Erkläre sofort wirksame Einstellungen gesondert. Das Beispiel simuliert den Ablauf ohne Datenübermittlung; Bootstrap liefert die Feldgestaltung, die Anwendung die Speicher- und Geschäftslogik.',
 flow:'Prüfe im Beispiel zuerst beim Absenden. Zeige Fehler am Feld und in einer verlinkten Übersicht. Prüfe ein beanstandetes Feld danach bei weiterer Eingabe erneut und erhalte gültige Werte. Nach der Prüfung lässt sich Erfolg, bestätigtes Scheitern oder ein ungeklärtes Ergebnis simulieren.',
 states:'Leer: Pflichtangabe ist vor der Eingabe erkennbar. Fehler: konkreter Korrekturhinweis. Läuft: keine zweite Übermittlung. Bestätigt fehlgeschlagen: Eingaben bleiben zur Korrektur erhalten. Ergebnis ungeklärt: nicht blind erneut senden; zunächst den fachlichen Status klären. Abbrechen setzt nur nach sichtbarer Bestätigung lokale Änderungen zurück.',
 accessibility:'Fehler werden über aria-describedby dem Feld zugeordnet und mit aria-invalid markiert. Die Fehlerübersicht erhält beim misslungenen Absenden den Fokus; ihr Link führt zur Eingabe. Erfolg wird ruhig angekündigt. Dieselbe Aufgabe muss mit Tastatur und in schmaler Ansicht ohne Verlust der Hilfe lösbar bleiben.'
 },'pattern-form','Simulation: Name und E-Mail-Adresse eingeben, einmal mit Fehler absenden, gezielt korrigieren und einen Ergebnisfall wählen. Werte bleiben bei Fehler und ungeklärtem Ergebnis erhalten. Es wird nichts an einen Server gesendet.'),
 pat('suchen-filtern','Suchen und Filtern','Eine Ergebnismenge eingrenzen und nach einem Detailbesuch unverändert weiterarbeiten.',{
 task:'Hilf beim Finden eines Vorgangs: Suchbegriff und Filter bleiben sichtbar, ebenso ihre Wirkung auf die Ergebnisse. Nach einem Detailbesuch geht die Arbeit mit derselben Auswahl weiter.',
 usage:'Nutze Suche für bekannte Begriffe und Filter für Merkmale wie Status. Zeige wenige leicht überblickbare Einträge direkt. Bootstrap liefert Eingaben und Listen; die Suchlogik ergänzt die Anwendung. Das Beispiel durchsucht eine kleine fiktive Vorgangsliste.',
 flow:'In der Probe startet die Suche bewusst über „Suchen“ oder Enter. Der Statusfilter wirkt mit dem Suchbegriff zusammen. Ergebnisanzahl und aktive Kriterien bleiben sichtbar. Ein Detail lässt sich öffnen und schliessen, ohne Kriterien zu verlieren. „Zurücksetzen“ stellt alle Einträge wieder her.',
 states:'Ohne Suche werden alle Einträge gezeigt. Kein Treffer nennt die aktiven Kriterien und bietet ihr Zurücksetzen an. Die lokale Probe braucht keinen Ladezustand; bei einer echten asynchronen Suche veraltete Antworten verwerfen und Fehler getrennt von null Treffern anzeigen. Ein Fehler darf die letzte gültige Auswahl nicht unbemerkt löschen.',
 accessibility:'Beschrifte das Suchfeld sichtbar und erkläre, welche Inhalte es durchsucht. Kündige Ergebnisänderungen als Status an, ohne den Fokus aus Suche oder Filter zu bewegen. Nach dem Detailbesuch kehrt der Fokus zum zugehörigen Ergebnis zurück. Alle Wege bleiben auch ohne Hover erreichbar.'
 },'pattern-search','Lokale Vorgangsliste: Begriff und Status kombinieren, Detail öffnen, zurückkehren und Filter zurücksetzen. Die Probe erhält die Kriterien im Arbeitsspeicher; sie verspricht keine Wiederherstellung nach Neuladen.'),
 pat('feedback','Feedback und Rückmeldung','Verarbeitung, Erfolg, Fehler und unklaren Ausgang sichtbar auseinanderhalten.',{
 task:'Zeige nach einer Handlung, ob sie noch läuft, bestätigt abgeschlossen ist oder einen Eingriff braucht. Platziere die Rückmeldung nahe der Handlung und benenne das Ergebnis.',
 usage:'Nutze einen Toast für entbehrliche Bestätigungen, eine Meldung im Seitenfluss für bleibende Information und eine Feldmeldung für Eingabefehler. Unterbrich den Ablauf nur für eine tatsächlich nötige Entscheidung mit einem Dialog. Die Probe simuliert die Ergebnisse ohne produktive Daten.',
 flow:'Wähle vor dem Start den Ergebnisfall und löse „Änderung speichern“ aus. Die Probe zeigt Verarbeitung und danach die passende Rückmeldung. Bei Erfolg ändert sich auch der dargestellte Stand; bei Fehler bleibt der Entwurf erhalten. Die Auswahl ist während eines Laufs gesperrt, damit gewählter Fall und Ergebnis zusammenpassen.',
 states:'Erfolg: bestätigten Zielstand nennen. Warnung: Folgen und echte Handlungsoption erklären. Fehler: Ursache und Korrekturweg nennen. Unklarer Ausgang: weder Erfolg noch Scheitern behaupten; keine vermeintlich sichere Wiederholung anbieten. Eine laufende Anzeige oder abgelaufene Animation ist kein Speicherbeleg.',
 accessibility:'Normale Rückmeldungen nutzen einen ruhigen Statusbereich. Dringende Fehler werden nur dann als alert angekündigt, wenn sie aktuelle Aufmerksamkeit verlangen. Nicht jede Fehlermeldung ist automatisch dringend. Fokus bleibt bei der Aufgabe; wichtige Hinweise verschwinden nicht allein durch einen Timer.'
 },'pattern-feedback','Wähle Erfolg, Warnung, Fehler oder ungeklärten Ausgang. Die Simulation hält Fallauswahl, sichtbaren Stand und Meldung konsistent. Ein neuer Lauf beginnt ausdrücklich; alte Meldungen werden nicht gleichzeitig als aktueller Stand dargestellt.'),
 pat('navigation','Navigation','Aktuellen Ort erkennen, Bereiche wechseln und zum eigenen Arbeitsstand zurückfinden.',{
 task:'Zeige den aktuellen Bereich und klare Wege zu anderen Zielen und zur bisherigen Arbeit. Gestalte Navigation und lokale Aktionen so, dass ihre unterschiedliche Wirkung erkennbar ist.',
 usage:'Verbinde Bereiche über die Hauptnavigation, zeige Hierarchie mit Breadcrumbs und wechsle Ansichten innerhalb einer Aufgabe mit Tabs. Vermeide doppelte Ziele auf derselben Ebene. Kurze, stabile Hauptwege sind eine Handbuchempfehlung; Bootstrap schreibt kein Navigationsmodell vor.',
 flow:'Die Probe wechselt zwischen drei lokalen Ansichten. Breite Ansichten zeigen die Wege direkt; schmale öffnen sie über einen benannten Schalter. Nach Auswahl schliesst die mobile Navigation, der neue Seitentitel erhält den Fokus und der aktuelle Link wird markiert. Browser-Zurück stellt die vorherige Ansicht wieder her.',
 states:'Aktueller Ort bleibt markiert, während der Tastaturfokus weiterzieht. Ein temporäres Menü lässt sich ohne Zielwechsel schliessen; Fokus kehrt zum Schalter zurück. Nicht verfügbare Bereiche nennen den Grund. Vor dem Verlassen ungespeicherter Eingaben gehört die Entscheidung zum Formularablauf, nicht pauschal zu jedem Link.',
 accessibility:'Navigationsbereiche erhalten unterscheidbare Namen. aria-current kennzeichnet den aktuellen Ort; aria-expanded den Zustand des mobilen Schalters. Native Links behalten ihre Ziele. Das Beispiel ergänzt Escape und Fokusführung selbst – eine einfache Bootstrap-Collapse-Navigation erledigt das nicht automatisch.'
 },'pattern-navigation','Drei lokale Ansichten mit derselben Navigation. Schmal lässt sie sich öffnen und per Escape schliessen. Bereichswechsel und Zurück erhalten einen nachvollziehbaren Ort; die Probe navigiert nicht in fremde Anwendungen.'),
 hub('uebersicht','Bootstrap','Weboberflächen mit Bootstrap gestalten: Grundlagen wählen, Bausteine kombinieren, Abläufe prüfen.',{
 purpose:'Gestalte responsive Weboberflächen mit Bootstrap 5.3.9. Das Handbuch erklärt die Standardbibliothek und kennzeichnet ergänzende Empfehlungen für ihren Einsatz.',
 start:'Beginne bei deiner Aufgabe: Für eine Eingabe helfen Formular-Layout und Formulare und Validierung; für eine Übersicht Container und Grid sowie Suchen und Filtern. Wähle danach die Komponenten. Die Grundlagen helfen bei Farbe, Schrift und Abständen.',
 examples:'Vergleiche Farben, Schrift und Abstände, probiere die Bausteine aus und durchlaufe Formular, Suche und Navigation. Die Beispiele laden ihre Bibliotheken lokal und speichern keine produktiven Daten.',
 boundaries:'Geltung: Web mit CSS und Bootstrap-JavaScript, breite und schmale Ansichten. Native Apps, Framework-Portierungen, eigene Marken-Themes und Chartbibliotheken sind damit nicht dokumentiert. UI Contracts sind hier nicht angebunden; Verhalten und Herkunft werden direkt beschrieben.',
 sources:'Quellen: Bootstrap 5.3.9 und Bootstrap Icons 1.13.2, jeweils MIT. Die Links führen zur Dokumentation und zum versionierten Quellstand. Ergänzende Handbuchempfehlungen sind gekennzeichnet. Die Vorschauen decken keine vollständige Produkt- oder Zugänglichkeitsprüfung ab.'
 },'getting-started/introduction/'),
 hub('grundlagen','Grundlagen','Visuelle Werte auswählen und ihre Wirkung im Zusammenhang vergleichen.',{
 purpose:'Wähle Farben für Bedeutung, Schrift für Gewichtung und Abstände für Zugehörigkeit. Ergänze erkennbare Interaktionszustände, bevor du die Bausteine zu einer Oberfläche zusammenfügst.',
 start:'Beginne mit Farben und Typografie, dann mit Abständen und Grössen. Form und Ebenen hilft beim Gruppieren von Flächen. Icons, Interaktion und Animation erklären Handlungen und deren Rückmeldung.',
 examples:'Vergleiche dieselbe Aufgabe mit unterschiedlichen Werten: den gleichen Text mit anderem Gewicht, die gleiche Gruppe mit anderem Abstand oder denselben Zustand mit und ohne Bewegung. Die Proben unterscheiden Bootstrap-Werte von Handbuchempfehlungen.',
 boundaries:'Leite aus einem verfügbaren Wert noch keine Einsatzregel ab. Für Bedienung helfen die Komponenten, für vollständige Abläufe die Patterns. Eigene Sass-Themes verändern die hier gezeigten Standardwerte.',
 sources:'Standardwerte: Bootstrap 5.3.9. Icons sind eine getrennte Quelle in Version 1.13.2. Detailquellen stehen an der jeweiligen Seite.'
 },'customize/overview/'),
 hub('komponenten','Komponenten','Den passenden Baustein finden und seine Varianten, Zustände und Bedienung prüfen.',{
 purpose:'Finde unter 30 Bausteinen den passenden für deine Aufgabe: Eingeben, Auswählen, Navigieren, Inhalte ordnen oder Rückmeldung geben.',
 start:'Eine Aktion braucht Button; ein Ziel einen Link, etwa in Navbar oder Breadcrumb. Für Daten beginne bei Eingabefeld, Select oder Checkboxen und Optionsfeldern. Alert und Toast unterscheiden bleibende Information von kurzer Bestätigung. Accordion, Collapse und Modal unterscheiden optionale Details von einer Unterbrechung.',
 examples:'Probiere Varianten und Zustände direkt aus. Die Textalternative erklärt die gezeigte Entscheidung auch ohne laufendes Beispiel. Zusätzliche Anwendungsregeln sind an der jeweiligen Komponente benannt.',
 boundaries:'Wähle Varianten nach ihrem Nutzen; nicht jede mögliche Bootstrap-Kombination braucht einen eigenen Einsatzfall. Für zusammengesetzte Abläufe nutze die Patterns, für die Seitenaufteilung die Layouts. Ungeprüfte Kombinationen müssen gesondert geprüft werden.'
 },'components/buttons/'),
 hub('layouts','Seitenlayouts','Eine Anordnung nach Inhalt und verfügbarem Platz wählen.',{
 purpose:'Entscheide, was nebeneinander gebraucht wird, was zusammengehört und was bei weniger Platz untereinander folgt. Wähle erst danach Raster und Spalten.',
 start:'Container und Grid erklärt Breiten und Spalten. Seitenlayout ordnet Hauptinhalt und Ergänzungen. Formular-Layout konzentriert eine Eingabeaufgabe; Dashboard ordnet Kennzahlen und einen Detailweg. Die beiden letzten Seiten sind lokale Rezepte auf Bootstrap-Basis.',
 examples:'Vergleiche die breite und schmale Anordnung desselben Inhalts. Die beschrifteten Schemata zeigen Reihenfolge und Gewichtung; sie sind weder massstäbliche Screens noch bedienbare Navigation.',
 boundaries:'Für den Ablauf und seine Ergebnisse hilft das passende Pattern. Begrenze lange Textzeilen auch auf grossen Flächen. Füge Cards und feste Höhen nur hinzu, wenn sie eine konkrete Aufgabe erfüllen.'
 },'layout/overview/'),
 hub('patterns','UX-Patterns','Mehrere Komponenten zu einem verständlichen Arbeitsablauf verbinden.',{
 purpose:'Verbinde Komponenten zu einer Aufgabe mit Einstieg, Handlung, Rückmeldung und nächstem Schritt. Lege dabei fest, wie Eingaben und Auswahl bei Korrektur und Rückkehr erhalten bleiben.',
 start:'Formulare und Validierung: Angaben erfassen und korrigieren. Suchen und Filtern: Ergebnisse eingrenzen und wiederfinden. Feedback und Rückmeldung: einen laufenden oder abgeschlossenen Vorgang einordnen. Navigation: Ort und Rückweg erhalten. Laden und Fortschritt: passende Anzeige, stabilen Inhalt und erlaubte Interaktionen festlegen.',
 examples:'Durchlaufe eine Entscheidung oder Korrektur und wiederhole gezielt einen Ergebnisfall. Regeln wie der Suchstart über eine Schaltfläche gelten für das jeweilige Beispiel.',
 boundaries:'Speichern, Suchen und Statusabfragen ergänzt die Anwendung zu den Bootstrap-Bausteinen. Die Simulationen zeigen den Ablauf, verarbeiten aber keine produktiven Daten.'
 },'getting-started/accessibility/'),
 c('button','Button','Handlungen gewichten und von Navigation unterscheiden.',{
 usage:'Nutze einen Button für eine Handlung wie „Änderungen speichern“ und einen Link für ein adressierbares Ziel. Hebe pro Handlungskontext eine führende Aktion hervor; das ist eine Empfehlung dieses Handbuchs.',
 example:'Vergleiche Hauptaktion, unterstützende Aktion, Kontur und Textvariante. Darunter stehen Standardgrösse, kleine und grosse Ausführung sowie ein begründet deaktivierter Button. Alle Vergleichsaktionen bleiben lokal.',
 anatomy:'Beschriftung, optionale Grafik und aktive Fläche bilden eine Einheit. Benenne die Folge im Text. Ein ergänzendes Icon bleibt dekorativ; ein Button nur mit Icon braucht einen zugänglichen Namen.',
 variants:'Gefüllt für die führende Handlung, Kontur oder Text für weniger Gewicht. Secondary bedeutet unterstützend, nicht zwingend gleich wichtig. Danger kennzeichnet eine destruktive Folge; Rot allein erklärt sie nicht. Grösse richtet sich nach Kontext und Eingabeart, nicht nach Wichtigkeit.',
 states:'Hover, Fokus und Gedrückt sind kurzfristig; ein Toggle bleibt ausgewählt und benötigt aria-pressed. Native disabled-Buttons sind nicht bedienbar und fehlen in der Tab-Reihenfolge. Für eine laufende Aktion nennt die Anwendung den Status und verhindert doppelte Auslösung; Bootstrap stellt keine Speicherlogik bereit.',
 labels:'„Adresse speichern“ ist genauer als „OK“. Wichtige Folgen wie „Konto löschen“ ausdrücklich benennen. Den Grund einer nicht verfügbaren Aktion neben dem Button erklären, nicht ausschliesslich im Tooltip.',
 keyboard:'Tab erreicht verfügbare Buttons; Enter und Leertaste aktivieren sie. Für andere Eingaben nicht automatisch ebenfalls eine Button-Rolle verwenden. Sichtbaren Fokus nicht ersatzlos entfernen.',
 semantics:'Native button-Elemente mit type="button" für lokale Aktionen und type="submit" für Formularabschluss. Ein a-Element mit .btn bleibt Navigation. .disabled oder aria-disabled allein verhindert auf Links keine Tastaturaktion.'
 },'components/buttons/','scss/_buttons.scss'),
 c('button-group','Button-Gruppe','Zusammengehörige Aktionen oder Auswahlmöglichkeiten kompakt bündeln.',{
 usage:'Bündle eng verwandte Aktionen wie „Linksbündig“, „Zentriert“ und „Rechtsbündig“. Lass unabhängige Hauptaktionen getrennt. Lege zusätzlich fest, ob die Gruppe Aktionen auslöst oder eine Auswahl speichert.',
 example:'Eine benannte Aktionsgruppe steht neben einer Radiogruppe zur Wahl eines Zeitraums. So wird der Unterschied zwischen mehreren Aktionen und genau einer Auswahl sichtbar.',
 anatomy:'Gemeinsame Aussenkanten halten die Buttons zusammen. Trenne Gruppen einer Werkzeugleiste durch Abstand, damit ihre unterschiedlichen Aufgaben erkennbar bleiben.',
 variants:'Horizontal, vertikal sowie gemeinsame kleine oder grosse Ausführung. Ein Auswahlzustand wird über Checkboxen, Radios oder aria-pressed geführt – nicht durch die Gruppenklasse.',
 states:'Ein Toggle kann gedrückt bleiben, während der Fokus weiterzieht. Native deaktivierte Optionen bleiben nicht fokussierbar. Den Ausfall einer ganzen Gruppe an der Gruppe erklären.',
 labels:'Gruppe benennen, etwa „Textausrichtung“. Einzelaktionen brauchen zusätzlich einen eigenen verständlichen Namen.',
 keyboard:'Normale Buttons bleiben einzeln per Tab erreichbar. Native Radiogruppen verwenden die native Pfeiltastenbedienung. Bootstrap macht aus einer .btn-group keine Toolbar mit eigenem Roving-Tabindex.',
 semantics:'role="group" oder eine native Optionsgruppe nach Inhalt wählen. Gruppierung ersetzt weder Label noch Auswahlrolle.'
 },'components/button-group/','scss/_button-group.scss'),
 c('badge','Badge','Status und Zähler direkt am zugehörigen Inhalt erklären.',{
 usage:'Kennzeichne Status oder Anzahl direkt am zugehörigen Inhalt, etwa „Entwurf“ oder „3 ungelesene Nachrichten“. Für wichtige Rückmeldungen brauchst du eine Meldung, für interaktive Filter einen Button.',
 example:'Vergleiche einen Status an einem Vorgang mit einem Zähler in einer beschrifteten Aktion. Text und Zahl erklären jeweils, was die Marke ergänzt.',
 anatomy:'Platziere den kurzen Text in einer kleinen Fläche unmittelbar am Bezugsobjekt. Der umgebende Inhalt bleibt auch ohne Badge verständlich.',
 variants:'Eckig gerundet oder pillenförmig. Kontextfarben folgen der Bedeutung; die Pillenform macht aus dem Badge keinen auswählbaren Chip.',
 states:'Ein geänderter Zähler ist eine Datenänderung, kein Hover-Zustand. Nur bei relevantem Anlass ruhig ankündigen; nicht jede Hintergrundaktualisierung unterbrechen.',
 labels:'„3 ungelesen“ statt einer losgelösten „3“. Ein Status benötigt verständliche Worte statt nur eine farbige Fläche.',
 keyboard:'Ein statisches Badge erhält keinen eigenen Tab-Stopp. Ist eine Filteraktion vorgesehen, eine echte Schaltfläche mit eigener Regel verwenden.',
 semantics:'Der Status ist Teil der Information. Nur rein dekorative Wiederholungen vor Assistenztechnik ausblenden; nicht den einzigen Status verstecken.'
 },'components/badge/','scss/_badge.scss'),
 c('alert','Hinweis (Alert)','Wichtige Rückmeldung im Inhaltsfluss halten.',{
 usage:'Halte wichtige Information, Warnung, Fehler oder Erfolg zur aktuellen Aufgabe im Seitenfluss. Nutze Toast für entbehrliche kurze Bestätigungen. Zeige Feldfehler zusätzlich am betroffenen Feld.',
 example:'Vier beschriftete Bedeutungen stehen im selben Kontext. Ein optional schliessbarer Hinweis demonstriert, dass Entfernen eine bewusste Aktion ist.',
 anatomy:'Beginne mit der Kernaussage. Ergänze nur nötige Erklärung und eine passende Aktion. Gib dem optionalen Schliessen-Knopf Abstand zum Text und einen zugänglichen Namen.',
 variants:'Bootstrap liefert acht Farbvarianten. Dieses Handbuch zeigt vier semantische Fälle, ohne jede Palette zu einem neuen Meldungstyp zu erklären.',
 states:'Information im Seitenfluss bleibt lesbar. Ein Fehler verschwindet nicht durch einen Timer. Ein geschlossener Hinweis ist nicht automatisch fachlich erledigt. Entfernt Schliessen das fokussierte Element, muss die Anwendung ein sinnvolles Folgeziel setzen.',
 labels:'Problem und Konsequenz benennen: „Die Adresse konnte nicht gespeichert werden. Deine Eingaben bleiben erhalten.“ „Ein Fehler ist aufgetreten“ allein hilft nicht.',
 keyboard:'Interaktive Links und Schliessen sind per Tab erreichbar. Statischer Hinweistext bekommt keinen zusätzlichen Tab-Stopp.',
 semantics:'Eine statisch vorhandene Information muss nicht als alert unterbrechen. Dynamische dringende Fehler können role="alert", normale Rückmeldungen role="status" verwenden. Die CSS-Klasse legt diese Entscheidung nicht fest.'
 },'components/alerts/','js/src/alert.js'),
 c('toast','Toast','Eine entbehrliche Bestätigung zeigen, ohne den Fokus zu verschieben.',{
 usage:'Bestätige kurz eine Handlung, deren Ergebnis auch in der Ansicht erkennbar bleibt. Zeige kritische Fehler, nötige Entscheidungen und die einzige Bestätigung folgenreicher Vorgänge dauerhaft an anderer Stelle.',
 example:'„Notiz gespeichert“ erscheint nach einer lokalen Aktion. Die aktualisierte Ansicht bleibt als Ergebnis erhalten. Die Bestätigung kann geschlossen oder erneut vorgeführt werden.',
 anatomy:'Platziere Meldung und optionalen Schliessen-Knopf an einem wiederkehrenden Ort. Begrenze Stapel so, dass sie keine Aktionen dauerhaft verdecken.',
 variants:'Automatisch ausblendend oder bis zum Schliessen sichtbar. Bootstrap verwendet standardmässig 5000 ms; das ist ein technischer Default, keine allgemeine ausreichende Lesezeit.',
 states:'Nur nach bestätigtem Erfolg anzeigen. Bootstrap pausiert den Timer bei Hover und Fokus im Toast; nach dem Verlassen läuft er weiter. Wesentliche Information zusätzlich im Seitenfluss halten. Bei reduzierter Bewegung entfällt der Übergang, nicht die Meldung.',
 labels:'„Notiz gespeichert“ benennt Objekt und Ergebnis. Ein optionaler Rückgängig-Weg braucht eine tatsächlich unterstützte Wiederherstellung; die Demo verspricht diese Funktion nicht.',
 keyboard:'Fokus bleibt am Auslöser. Den Toast nicht automatisch fokussieren; ein optionaler Schliessen-Knopf bleibt erreichbar.',
 semantics:'Lege den Live-Bereich vor dem Anzeigen der Meldung an. Nutze für normale Bestätigungen status/polite; die Toast-Klasse allein sorgt nicht für eine passende Ansage.'
 },'components/toasts/','js/src/toast.js'),
 c('card','Card','Zusammengehörige Inhalte bündeln, ohne jede Information einzurahmen.',{
 usage:'Fasse eine eigenständige Inhaltsgruppe wie einen Vorgang mit Detailweg zusammen. Verzichte auf eine Card, wenn Überschrift, Abstand und Ausrichtung bereits genügen.',
 example:'Ein Vorgang zeigt Titel, Status, Kurztext und einen echten Detail-Link. Daneben wird dieselbe Inhaltsgruppe ohne zusätzliche Hülle gezeigt.',
 anatomy:'Beginne mit Titel und Inhalt. Ergänze Kopf, Bild, Liste, Aktion oder Fuss nur bei zusätzlichem Nutzen. Wähle die Überschriftenebene passend zum Dokument.',
 variants:'Mit Kontur, ohne Kontur oder mit abgesetztem Kopf. Gleiche Rundung ist keine Aussage über Klickbarkeit. Eine Bildhöhe wird nur für tatsächlich vergleichbare Bilder vereinheitlicht.',
 states:'Laden, leer und Fehler betreffen den Inhalt und brauchen eigene Rückmeldung. Auswahl ist eine zusätzliche Funktion, kein eingebauter Card-Zustand. Sie braucht eine echte Auswahlsemantik.',
 labels:'Aktionen benennen Ziel und Gegenstand. Bei mehreren „Details“-Links den zugänglichen Namen um den Vorgang ergänzen.',
 keyboard:'Interaktive Teile bleiben getrennt erreichbar. Keine ganze Card als Button um weitere Links oder Buttons herum bauen.',
 semantics:'Eine Card ist kein eigenes Landmark. Ein echter Link führt zum Detail; ein stretched-link darf zusätzliche interaktive Elemente nicht verdecken.'
 },'components/card/','scss/_card.scss'),
 c('table','Tabelle','Vergleichbare Datensätze lesbar anordnen.',{
 usage:'Nutze Tabellen, um Datensätze mit gemeinsamen Merkmalen zeilen- oder spaltenweise zu vergleichen. Für einfache Aufzählungen genügt eine Liste. Zeige mobil bei Bedarf wenige wichtige Attribute mit einem Weg zum Detail.',
 example:'Eine beschriftete Vorgangstabelle zeigt Status und rechtsbündige Beträge. Ein langer Titel macht Umbruch sichtbar; die Tabelle scrollt bei Platzmangel innerhalb ihres Bereichs.',
 anatomy:'Benenne den Inhalt mit einer Caption und ordne Werte durch Kopfzellen zu. Richte Zahlen gleicher Einheit an einer gemeinsamen Kante aus. Zeige deutlich, zu welcher Zeile eine Aktion gehört.',
 variants:'Gestreift, mit Zeilen-Hover oder kompakt. Hover ist eine Lesehilfe, kein Beleg für eine klickbare Zeile. .table-responsive stellt horizontalen Scrollraum bereit, keine automatische mobile Inhaltsauswahl.',
 states:'Keine Daten, keine Treffer, Laden und Ladefehler getrennt erklären. Die leere Ansicht nennt den passenden nächsten Schritt. Bootstrap liefert weder Sortierung noch Sticky-Kopf oder Pagination automatisch.',
 labels:'Einheiten in Spaltenüberschriften nennen. Fehlende Werte nicht als Null darstellen; eine verständliche Legende erklärt „Nicht verfügbar“.',
 keyboard:'Links und explizite Zeilenaktionen bleiben per Tab erreichbar. Eine statische Datentabelle braucht keine Pfeiltastennavigation wie ein interaktives Grid. Hinzugefügte Sortierung benötigt eigene Buttons und Tests.',
 semantics:'Erhalte die Beziehungen mit table, th und scope. Kennzeichne Sortierung nur bei vorhandener Funktion mit aria-sort. Prüfe die Ausgabe zusätzlich mit Assistenztechnik; eine sichtbare Tabelle zeigt diese Bedienung nicht.'
 },'content/tables/','scss/_tables.scss'),
 c('list-group','Liste (List Group)','Einträge mit Status oder Detailweg übersichtlich bündeln.',{
 usage:'Ordne zusammengehörige Einträge mit Status oder Detailweg untereinander an. Für den Vergleich vieler Merkmale eignet sich eine Tabelle. Eine schlichte Aufzählung braucht keine List-Group-Gestaltung.',
 example:'Vergleiche eine statische Statusliste mit einer Aktionsliste aus echten Links. Der aktuelle Eintrag bleibt erkennbar, während der Tastaturfokus weitergeht.',
 anatomy:'Gib jedem Eintrag einen Titel und bei Bedarf Zusatzinformation. Platziere Status und Zähler direkt daran. Mache bei bedienbaren Zeilen die Aktionsfläche erkennbar.',
 variants:'Mit Rahmen, bündig in einer Card oder nummeriert. Eine horizontale Variante eignet sich nur für kurze Einträge; bei wenig Platz folgt wieder eine lesbare Liste.',
 states:'Aktuell ist nicht dasselbe wie ausgewählt oder fokussiert. Native deaktivierte Buttons sperren die Aktion; .disabled auf einem Link reicht dafür nicht. Ein leeres Ergebnis braucht eine erklärende Meldung.',
 labels:'Eintragstitel benennen den Gegenstand. Ein Zähler erklärt, was gezählt wird. Keine einzige lange unstrukturierte Linkbeschriftung aus Titel, Hilfe und Status bilden.',
 keyboard:'Links und Buttons sind einzeln erreichbar. Eine List Group ist kein Listbox-Widget und erhält nicht allein wegen ihres Aussehens Pfeiltastennavigation.',
 semantics:'Für Information ul/li, für Ziele echte Links und für Handlungen Buttons verwenden. aria-current kennzeichnet ein aktuelles Navigationsziel; Auswahl benötigt ihre eigene Semantik.'
 },'components/list-group/','scss/_list-group.scss'),
 c('navbar','Hauptnavigation (Navbar)','Stabile Bereiche zeigen und schmal erreichbar halten.',{
 usage:'Zeige die Hauptwege einer Website oder Anwendung. Nutze Tabs oder sekundäre Navigation für lokale Ansichten innerhalb einer Aufgabe. Halte die Wege auch neben dem Branding gut erreichbar.',
 example:'Marke, drei benannte Ziele und ein aktueller Bereich. Bei schmaler Vorschau öffnet der Umschalter die Wege im Seitenfluss; es handelt sich nicht um einen modalen Dialog.',
 anatomy:'Benenne den Navigationsbereich und verwende Links für die Ziele. Ergänze bei Platzmangel einen Collapse-Schalter, der den gesteuerten Bereich und seinen Öffnungszustand beschreibt.',
 variants:'Expand-Varianten legen den Umbruchpunkt fest; Hintergrund und Text müssen zusammenpassen. Ein Offcanvas-Menü ist eine gesonderte Overlay-Variante mit anderen Fokusregeln.',
 states:'Aktueller Link bleibt markiert. Die einfache Collapse-Variante schliesst nicht automatisch per Escape und bindet den Fokus nicht. Die Anwendung muss solche Ergänzungen bei Bedarf ausdrücklich liefern. Lange Zieltexte umbrechen oder führen zu einem früheren Umbruch.',
 labels:'Kurze Bereichsnamen verwenden; der Schalter heisst beispielsweise „Navigation öffnen“. Bei mehreren nav-Bereichen einen unterscheidbaren Namen geben.',
 keyboard:'Native Links bleiben per Tab erreichbar; der Umschalter reagiert auf Enter und Leertaste. Eine eingeblendete Navigation im Seitenfluss erzeugt keine Fokusfalle.',
 semantics:'nav und aria-current am tatsächlichen aktuellen Ziel. aria-expanded und aria-controls am Collapse-Schalter stimmen mit dem gezeigten Bereich überein.'
 },'components/navbar/','js/src/collapse.js'),
 c('navs-tabs','Navigation und Tabs','Ziele verlinken oder gleichrangige Ansichten innerhalb einer Seite umschalten.',{
 usage:'Wähle Links für andere Ziele und Tabs für gleichrangige Ansichten derselben Aufgabe. Stelle mit Tabs weder Fortschritt noch die gesamte Hauptnavigation dar.',
 example:'Drei lokale Tabs wechseln Übersicht, Details und Verlauf. Eine getrennte einfache Nav-Zeile zeigt echte Ziele. Gestaltung und Semantik werden bewusst auseinandergehalten.',
 anatomy:'Verbinde jeden Reiter mit seinem Panel. Zeige die aktive Auswahl unabhängig vom Fokusring, damit sie beim Weiterbewegen des Fokus erkennbar bleibt.',
 variants:'Reiter, Pills oder unterstrichene Darstellung sind visuelle Varianten. Erst das Tab-JavaScript und die zugehörige Semantik machen daraus ein Tab-Widget.',
 states:'Im Beispiel ist genau ein Tab aktiv; Wechsel erhalten den Fokus am Reiter. Ein deaktivierter Tab erklärt seine Nichtverfügbarkeit. Ohne JavaScript sind button-basierte Panels nicht automatisch navigierbare Links; eine No-JS-Alternative muss separat gestaltet werden.',
 labels:'Kurze, unterscheidbare Inhaltstitel statt abstrakter Nummern. Panels erhalten ihre Namen über die zugehörigen Reiter.',
 keyboard:'Bootstrap-Tab-Plugin: Pfeiltasten wechseln Reiter, Home/End wählen die Ränder; Tab führt aus der Reitergruppe. Ein Panel ohne fokussierbaren Inhalt erhält tabindex="0", damit der Inhalt erreichbar bleibt.',
 semantics:'Nur echte Tabs nutzen tablist, tab und tabpanel mit verknüpften IDs. Normale Navigationslinks erhalten diese Rollen nicht.'
 },'components/navs-tabs/','js/src/tab.js'),
 c('breadcrumb','Breadcrumb','Hierarchie und übergeordnete Ziele zeigen.',{
 usage:'Zeige in mehrstufigen Inhalten den strukturellen Ort und die übergeordneten Ziele. Für die Rückkehr zu gefilterten Ergebnissen verwende einen Weg, der Suchbegriff und Filter erhält; der Breadcrumb zeigt keine Besuchshistorie.',
 example:'Übersicht → Dokumente → Jahresbericht. Die ersten Ebenen sind Links, der aktuelle Ort ist Text. Ein längerer Titel zeigt den Umbruch statt abgeschnittene notwendige Information.',
 anatomy:'Fasse die geordnete Folge in einem benannten nav-Bereich zusammen. Halte die Trennzeichen dekorativ, damit sie nicht Teil der Beschriftung werden.',
 variants:'Trennzeichen können der Gestaltung folgen. Kürzung der Hierarchie ist eine Anwendungsentscheidung und muss die übersprungenen Ziele erreichbar halten.',
 states:'Die aktuelle Seite bleibt eindeutig. Schmal darf der Pfad umbrechen; wichtige Titel nicht allein in einem Hover-Tooltip verfügbar machen.',
 labels:'Echte Seitentitel oder verständliche verkürzte Namen verwenden. Der Navigationsbereich erhält einen Namen wie „Pfad“.',
 keyboard:'Nur die verlinkten Ebenen sind Tab-Ziele. Das aktuelle Textelement erhält keinen künstlichen Tab-Stopp.',
 semantics:'aria-current="page" kennzeichnet den aktuellen Eintrag. Trennzeichen sind dekorativ und werden nicht als eigener Inhalt vorgelesen.'
 },'components/breadcrumb/','scss/_breadcrumb.scss'),
 c('pagination','Seitennavigation (Pagination)','Lange Ergebnislisten aufteilen und ihre Kriterien erhalten.',{
 usage:'Teile lange Ergebnislisten in sinnvoll lesbare Seiten. Zeige wenige Einträge vollständig. Halte Suche und Filter zusätzlich bereit; Seitenzahlen allein erklären nicht den Gesamtbestand.',
 example:'Zurück, benannte Seitenzahlen und Weiter; erste und letzte Seite zeigen unterschiedliche nicht verfügbare Wege. Die lokale Auswahl aktualisiert auch den angezeigten Ergebnisbereich.',
 anatomy:'Benenne die Navigation und markiere die aktuelle Seite. Zeige bei vielen Seiten nur eine begrenzte Nachbarschaft mit den nötigen Vor- und Zurückwegen.',
 variants:'Kleine oder grosse Ausführung ändert die Geometrie. Auf schmalen Flächen bleiben aktueller Ort und die wichtigsten Wege erhalten; Kürzung ist keine eingebaute Bootstrap-Logik.',
 states:'Auf der ersten Seite ist Zurück, auf der letzten Weiter nicht verfügbar. Eine Anwendung erhält Filter und Suchbegriff beim Wechsel. Ladefehler behalten den bisherigen Ergebnisstand und nennen einen Wiederholungsweg.',
 labels:'„Seite 2“ ist klarer als nur „2“ für Assistenztechnik. Pfeile ergänzen, ersetzen aber nicht den Namen Zurück oder Weiter.',
 keyboard:'Native Links navigieren zu echten Seiten; die lokale Simulation verwendet Buttons für den lokalen Wechsel. Nicht verfügbare Ziele sind nicht nur farblich abgeschwächt. Nach dem Wechsel einen verständlichen Ergebnisbezug erhalten.',
 semantics:'aria-current="page" kennzeichnet die aktuelle Seite. Bootstrap-CSS berechnet weder Seitenzahl noch Ergebnisabruf; diese Funktionen gehören zur Anwendung.'
 },'components/pagination/','scss/_pagination.scss'),
 c('accordion','Aufklappbare Abschnitte (Accordion)','Gleichrangige optionale Inhalte selektiv öffnen.',{
 usage:'Lass optionale, gleichrangige Inhalte wie FAQ-Antworten einzeln öffnen. Halte entscheidungsrelevante Angaben sichtbar. Für einen einzigen Zusatzbereich genügt Collapse.',
 example:'Zwei verständlich benannte Fragen. Ein Vergleich erlaubt mehrere offene Antworten; der andere schliesst beim Öffnen einer Antwort die vorherige.',
 anatomy:'Setze einen Button in die passende Überschrift und verbinde ihn mit dem Antwortbereich. Die gesamte Überschrift-Schaltfläche ist bedienbar; das Pfeilsymbol erhält kein eigenes Ziel.',
 variants:'Rahmenlos für die Einbettung in eine vorhandene Fläche. Mit data-bs-parent bleibt höchstens ein Bereich offen; ohne diese Bindung können mehrere offen sein.',
 states:'Offen und geschlossen bleiben am Button erkennbar. Fokus bleibt beim Öffnen auf dem Auslöser; Inhalt wächst im Seitenfluss. Ausgeblendeter Inhalt ist ohne JavaScript nicht automatisch erreichbar; bei entsprechendem Bedarf eine sichtbare Alternative liefern.',
 labels:'Die Überschrift sagt, welche Information sich öffnet. Ein zusätzliches „Mehr“ ist bei einer eindeutigen Frage unnötig.',
 keyboard:'Tab erreicht die Überschrift-Buttons; Enter und Leertaste schalten. Bootstrap ergänzt hier keine allgemeine Pfeiltastensteuerung wie bei Tabs.',
 semantics:'Passende Überschriftenebene, aria-expanded und aria-controls am Button. Der Bereich ist kein Dialog und benötigt keine Fokusfalle.'
 },'components/accordion/','js/src/collapse.js'),
 c('collapse','Ein-/Ausblenden (Collapse)','Einen optionalen Inhaltsbereich im Seitenfluss öffnen.',{
 usage:'Blende einen optionalen Zusatz im Seitenfluss ein. Lass notwendige Anleitungen und Fehlermeldungen sichtbar. Für mehrere gleichrangige Abschnitte eignet sich ein Accordion.',
 example:'„Lieferdetails anzeigen“ öffnet Zusatzinformation direkt unter dem Auslöser. Die Beschriftung bleibt auf den Gegenstand bezogen, der Zustand wird zusätzlich sichtbar.',
 anatomy:'Verbinde Auslöser und Panel über ihre IDs. Lass den Inhalt nach unten wachsen, statt die Höhe auf den kurzen Beispieltext zu begrenzen.',
 variants:'Vertikales oder ausdrücklich gestaltetes horizontales Aufklappen. Ein Auslöser kann mehrere Bereiche steuern, wenn deren Zusammenhang verständlich bleibt; nicht zur unbemerkten Massenänderung nutzen.',
 states:'Beim Öffnen bleibt der Fokus am Auslöser. Während der Transition verwirft Bootstrap weitere Methodenaufrufe; die Anwendung darf nicht bei jedem Klick neue widersprechende Zustände stapeln. Reduzierte Bewegung entfernt den Übergang, nicht den Inhalt.',
 labels:'Der Name benennt den Inhalt statt nur „Öffnen“. Ein Zustandswechsel muss nicht durch eine vollständig wechselnde Beschriftung erklärt werden.',
 keyboard:'Ein nativer Button reagiert auf Enter und Leertaste. Normales Collapse schliesst nicht global auf Escape; Fokus darf beim Schliessen nicht in einem verborgenen Bereich verbleiben.',
 semantics:'aria-expanded am Auslöser und aria-controls mit korrektem Ziel. Verborgener Inhalt ist nicht fokussierbar. Keine Dialogrolle für einen Bereich im Seitenfluss.'
 },'components/collapse/','js/src/collapse.js'),
 c('dropdowns','Aktionsmenü (Dropdown)','Weniger häufige Aktionen hinter einem klar benannten Auslöser bündeln.',{
 usage:'Bündle selten benötigte, verwandte Aktionen unter einem Namen wie „Weitere Aktionen“. Halte die Hauptaktion direkt sichtbar. Wähle die Semantik nach dem Inhalt; die Dropdown-Klasse erzeugt kein ARIA-Menü.',
 example:'Ein Auslöser öffnet drei lokale Aktionen; ein nicht verfügbarer Eintrag erklärt seinen Grund. Die ausgewählte Aktion erzeugt eine sichtbare Rückmeldung statt ins Leere zu führen.',
 anatomy:'Verbinde den Auslöser mit einer Fläche aus echten Links oder Buttons. Setze Trenner zwischen inhaltlichen Gruppen statt nach einer beliebigen Anzahl von Einträgen.',
 variants:'Ausrichtung und Öffnungsrichtung folgen dem verfügbaren Platz. Eine geteilte Schaltfläche trennt Hauptaktion und zusätzliche Auswahl; beide benötigen eigene klare Namen.',
 states:'Klick oder Tastatur öffnet, Escape schliesst und fokussiert den Auslöser. Das Standard-AutoClose schliesst bei Auswahl beziehungsweise Klick ausserhalb; abweichende Optionen ausdrücklich dokumentieren. Normale Navigation nach Linkwahl führt zum neuen Ziel statt blind zum alten Auslöser zurück.',
 labels:'Aktionen als konkrete Verben formulieren. Ein reiner Dreipunkt-Auslöser braucht einen zugänglichen Namen.',
 keyboard:'Das Plugin unterstützt Pfeil hoch/runter sowie Escape. Enter oder Leertaste aktivieren einen Button. Verfügbare Inhalte bleiben nativ erreichbar; keine fremde Menüsemantik auf ein eingebettetes Formular übertragen.',
 semantics:'Bei einem echten menu-Widget dessen vollständige Rolle und Bedienung umsetzen. Ein Standard-Dropdown ist nicht automatisch ein vollständiges ARIA-Menü.'
 },'components/dropdowns/','js/src/dropdown.js'),
 c('modal','Dialog (Modal)','Eine begrenzte Entscheidung vorübergehend in den Vordergrund holen.',{
 usage:'Nutze einen Dialog für eine kurze Entscheidung, die den Ablauf unterbrechen muss. Verlege längere Bearbeitung auf eine eigene Seite und zusätzliche Erläuterungen in den Seitenfluss.',
 example:'„Entwurf veröffentlichen?“ zeigt Folge, Abbrechen und eine eindeutig benannte Abschlussaktion. Alle Aktionen sind lokal; das Beispiel veröffentlicht nichts.',
 anatomy:'Zeige einen sichtbaren Titel, knappen Inhalt und die nötigen Aktionen. Ergänze bei Bedarf einen Schliessen-Knopf. Die Aktionsreihenfolge im Beispiel ist eine Handbuchempfehlung; CSS legt sie nicht fest.',
 variants:'Grössen, scrollbarer Dialogkörper und responsive Vollbildvarianten. Für lange Inhalte bleibt die Überschrift beziehungsweise der Abschluss erreichbar; nicht jede mobile Ansicht muss Vollbild werden.',
 states:'Beim Öffnen aktiviert Bootstrap die Fokusfalle. Ein sinnvoller Anfangsfokus innerhalb des Inhalts ist Aufgabe der Anwendung; autofocus im versteckten Modal genügt nicht. Escape und Backdrop-Schliessen sind Standardoptionen, können aber geändert werden. Ein statischer Backdrop braucht einen verständlichen verbleibenden Weg.',
 labels:'Titel nennt die Entscheidung, Aktion ihre Folge. „Veröffentlichen“ statt „Ja“. Abbrechen darf keine verdeckten Änderungen übernehmen.',
 keyboard:'Tab bleibt im geöffneten Modal. Escape schliesst im dokumentierten Standardfall. Nach dem Schliessen über den Data-API-Auslöser kehrt der Fokus zurück; programmatisches Öffnen braucht eine eigene Rückkehrregel.',
 semantics:'aria-labelledby verbindet Titel und Dialog. aria-modal kennzeichnet den modalen Zustand, ersetzt aber keine vollständige Prüfung des Hintergrundzugangs. Kritische Information nicht ausschliesslich in aria-describedby verstecken.'
 },'components/modal/','js/src/modal.js'),
 c('offcanvas','Seitenleiste (Offcanvas)','Navigation oder Filter zeitweise über dem Seiteninhalt öffnen.',{
 usage:'Öffne Navigation oder Filter vorübergehend, wenn sie nicht ständig Platz benötigen. Für eine verpflichtende Entscheidung eignet sich ein Dialog. Responsive Offcanvas-Varianten können bei mehr Platz zum normalen Seitenbereich werden.',
 example:'Eine links einblendende Navigation mit Titel, Schliessen und drei echten lokalen Zielen. Der Auslöser bleibt als Rückkehrpunkt erhalten.',
 anatomy:'Benenne die Fläche mit einem Titel und halte im Overlay den Schliessen-Knopf sichtbar. Trenne den vorübergehend modalen Zustand durch einen Backdrop vom Hintergrund.',
 variants:'Start, Ende, oben oder unten. scroll- und backdrop-Optionen ändern das Verhalten; Aussagen zum Fokus gelten daher nicht pauschal für jede Kombination.',
 states:'Das Beispiel nutzt den Bootstrap-Standard mit Backdrop und gesperrtem Body-Scroll. Das Plugin hält dabei den Fokus in der Fläche; Escape schliesst. Beim Wechsel zu einer nicht modalen, dauerhaft sichtbaren Variante gelten normale Seitenflussregeln.',
 labels:'Titel und Schalter benennen den Bereich, etwa „Navigation“. Ziele behalten dieselben Namen wie im breiten Rahmen.',
 keyboard:'Im modalen Beispiel bleibt Tab in der geöffneten Fläche. Schliessen kehrt zum erreichbaren Auslöser zurück. Bei programmatischer Steuerung muss die Anwendung diesen Bezug erhalten.',
 semantics:'Das temporäre Overlay erhält Dialogsemantik; eine dauerhaft sichtbare Navigation dagegen nav. Ein hoher z-index ersetzt keine semantische Zustandsänderung.'
 },'components/offcanvas/','js/src/offcanvas.js'),
 c('popovers','Zusatzinformation (Popover)','Kurze ergänzende Information am Auslöser zeigen.',{
 usage:'Zeige kurze, entbehrliche Erläuterungen am Auslöser. Halte Pflichtinformation im Seitenfluss. Für Formulare oder interaktive Auswahl nutze ein Disclosure oder einen Dialog mit passender Fokusführung; Bootstrap-Popover bietet diese nicht.',
 example:'Ein fokussierbarer Button öffnet Titel und kurzen Text. Die lokale Demo ergänzt Escape ausdrücklich; bei Fokusverlust wird der Hinweis geschlossen.',
 anatomy:'Benenne den Auslöser verständlich und ordne ihm eine kurze Textfläche zu. Beschränke den Text so, dass er als ergänzende Beschreibung nutzbar bleibt.',
 variants:'Positionen richten sich nach verfügbarem Raum. Trigger click, hover oder focus sind Konfigurationen, keine austauschbaren Bedienmodelle. Reines Hover ohne Alternative ist ungeeignet.',
 states:'Escape-Schliessen ergänzt die Demo selbst und lässt den Fokus am Auslöser. Ein Klick ausserhalb schliesst hier durch Fokusverlust. Für andere Konfigurationen musst du diesen Schliessweg gesondert vorsehen.',
 labels:'Der Button erklärt auch ohne eingeblendeten Text seine Handlung. Titel und Inhalt sollen sich nicht wortgleich wiederholen.',
 keyboard:'Der Auslöser muss nativ fokussierbar sein. Escape ist eine Anwendungsergänzung dieser Demo. Keine interaktiven Elemente in eine Beschreibung packen, die im DOM an anderer Stelle erscheinen kann.',
 semantics:'Bootstrap verbindet die Hinweisfläche über aria-describedby mit dem Auslöser. Das ist keine Dialogsemantik und keine automatische Tastaturführung durch weitere Controls.'
 },'components/popovers/','js/src/popover.js'),
 c('tooltips','Tooltip','Eine kurze zusätzliche Beschreibung ohne notwendige Information anbieten.',{
 usage:'Ergänze einen bereits verständlichen Auslöser durch eine kurze Erläuterung. Zeige Label, Fehler und notwendige Hilfe dauerhaft. Wesentliche Inhalte müssen auf Touchgeräten ohne Hover erreichbar sein.',
 example:'Zwei benannte Buttons zeigen eine kurze Ergänzung bei Fokus und Hover. Die Demo ergänzt Escape-Schliessen und behandelt den schwebenden Text als ruhige Zusatzinformation.',
 anatomy:'Ordne dem Auslöser eine kurze Textbeschreibung zu. Halte weitere Bedienelemente ausserhalb des Tooltips.',
 variants:'Position richtet sich nach dem verfügbaren Raum. Keine Varianten nach Meldungsdringlichkeit; Warnung oder Fehler benötigt eine eigene passende Rückmeldung.',
 states:'Bootstrap öffnet standardmässig bei hover/focus, implementiert aber nicht allein die vollständige hier empfohlene Escape-Bedienung. Die Demo ergänzt Escape und hält einen per Zeiger erreichten Tooltip bis zum Verlassen offen. Reduzierte Bewegung entfernt den Übergang.',
 labels:'Kurz und zusätzlich zum vorhandenen Namen. Einen Button „Hilfe“ nicht nur mit demselben Wort im Tooltip wiederholen.',
 keyboard:'Fokus am Auslöser zeigt den Text. Escape schliesst ohne Aktivierung oder Fokuswechsel. Der Tooltip selbst erhält keinen Tab-Stopp.',
 semantics:'Die Beschreibung gehört zum Auslöser, dessen zugänglicher Name auch ohne Tooltip bestehen bleibt. Doppelte Ansagen vermeiden; Bedeutung nicht ausschliesslich über title oder einen versteckten Hinweis vermitteln.'
 },'components/tooltips/','js/src/tooltip.js'),
 c('carousel','Carousel','Optionale Folien kontrollierbar durchsehen.',{
 usage:'Zeige optionale, gleichrangige Inhalte nacheinander. Halte kritische Angaben und die Hauptaktion ausserhalb verdeckter Folien. Wähle eine statische Liste, wenn sie leichter zu überblicken ist.',
 example:'Drei Folien mit Zurück, Weiter, benannten Direktzielen und Start/Pause. Die Demo startet manuell; Automatik wird nur bewusst aktiviert.',
 anatomy:'Zeige die aktuelle Position und halte alle Steuerungen erreichbar. Reserviere beim Wechsel genügend Raum für Inhalt und Bedienung, damit nichts unerwartet springt.',
 variants:'Manueller Wechsel ist die Handbuchempfehlung. Optionaler automatischer Wechsel braucht eine echte Pause. slide und fade sind Darstellungsvarianten, keine unterschiedliche Informationshierarchie.',
 states:'Bootstrap reduziert den Übergang bei prefers-reduced-motion, stoppt dadurch aber nicht automatisch das Weiterblättern. Die Demo ergänzt ruhigen Betrieb ohne Automatik bei dieser Präferenz sowie Pause bei Fokus. Eine bewusste Pause bleibt bis zum erneuten Start erhalten.',
 labels:'Direktziele nennen „Folie 1: Übersicht“ statt nur einen Punkt. Start/Pause zeigt den tatsächlichen Automatikzustand; die aktuelle Position bleibt lesbar.',
 keyboard:'Steuerbuttons sind per Tab erreichbar. Das Carousel unterstützt links/rechts im passenden Kontext; Texteingaben dürfen diese Tasten weiter selbst verwenden. Ein automatischer Lauf pausiert bei Fokus innerhalb der Demo.',
 semantics:'Benenne den Bereich, markiere das aktive Direktziel und halte verborgene Folien aus der Fokusreihenfolge. Ob ein Carousel zur Aufgabe passt, muss unabhängig von der Probe entschieden werden.'
 },'components/carousel/','js/src/carousel.js'),
 c('scrollspy','Abschnittsmarkierung (Scrollspy)','Den aktuellen Abschnitt in einem längeren Dokument erkennbar halten.',{
 usage:'Markiere in langen Dokumenten den aktuell sichtbaren Abschnitt neben echten Sprunglinks. Verzichte auf die Zusatznavigation bei kurzen Seiten. Die Markierung zeigt den Ort, weder Lesefortschritt noch Tastaturfokus.',
 example:'Drei benannte Sprungziele stehen neben einem begrenzten Dokumentausschnitt. Beim Scrollen wechselt die aktuelle Markierung; die Links funktionieren unabhängig davon.',
 anatomy:'Verbinde Navigation und beobachteten Inhaltsbereich eindeutig. Gib Sprungzielen genügend oberen Abstand, wenn ein fester Kopf sie sonst verdeckt.',
 variants:'Navigation kann oben oder seitlich stehen. Ein eigener Scrollbereich wird hier nur zur Demonstration verwendet; produktive Seiten benötigen dafür eine Aufgabenbegründung.',
 states:'Aktiver Abschnitt verändert nur die Ortsmarkierung. Das Plugin verschiebt nicht fortlaufend den Fokus. Bei dynamisch ergänzten Inhalten muss die Anwendung die Beobachtung aktualisieren.',
 labels:'Sprunglinks entsprechen den Abschnittstiteln. Lange Titel bleiben lesbar und werden nicht durch knappe technische Kennungen ersetzt.',
 keyboard:'Sprunglinks sind per Tab erreichbar; der scrollbare Demonstrationsbereich erhält einen Namen und Tastaturzugang. Scrollposition und Fokus sind unterschiedliche Dinge.',
 semantics:'nav benennt die Inhaltsnavigation. Der aktuelle Abschnitt muss für Assistenztechnik erkennbar werden; die Demo ergänzt aria-current zur aktiven Klasse. Ohne JavaScript bleiben native Ankerziele erhalten.'
 },'components/scrollspy/','js/src/scrollspy.js'),
 c('progress','Fortschrittsanzeige','Bekannten Umfang darstellen, ohne Erfolg vorwegzunehmen.',{
 usage:'Zeige Fortschritt, wenn der Gesamtumfang bekannt ist, etwa die Zahl zu prüfender Dateien. Nutze bei unbekanntem Umfang einen lesbaren Verarbeitungsstatus. Erfinde keine Prozentwerte zur Beruhigung.',
 example:'Eine lokale Schrittfolge aktualisiert Zähler und Balken gemeinsam. Eine statisch beschriftete gestapelte Variante erklärt eine Zusammensetzung, nicht mehrere konkurrierende Verarbeitungen.',
 anatomy:'Nenne Vorgang, aktuellen Wert sowie Minimum und Maximum. Platziere den lesbaren Wert ausserhalb des Balkens, damit er auch bei kleinem Fortschritt Platz hat.',
 variants:'Einfach, gestapelt oder mit Streifen. Animation ist keine zusätzliche Fortschrittsinformation. Farben eines Stapels brauchen eine eindeutige Textzuordnung.',
 states:'Läuft: echter bekannter Wert. Unterbrochen oder fehlgeschlagen: Ursache und nächster Schritt. 100 % bedeutet zunächst den erreichten Umfang; Erfolg erst nach fachlich bestätigtem Abschluss. Die lokale Demo verändert keine Dateien.',
 labels:'„3 von 5 Dateien geprüft“ ist konkreter als „60 %“. Einheit und Zweck am Bereich nennen.',
 keyboard:'Der Balken selbst ist keine Eingabe und kein Tab-Ziel. Die Demo steuert ihren Verlauf über getrennte benannte Buttons.',
 semantics:'role="progressbar" mit Name und konsistenten aria-valuenow/min/max. Einen unbestimmten Vorgang nicht mit einem erfundenen aria-valuenow versehen. Nicht jeden Prozentpunkt als neue dringende Ansage ausgeben.'
 },'components/progress/','scss/_progress.scss'),
 c('spinners','Ladeindikator (Spinner)','Unbestimmte Verarbeitung mit verständlichem Status begleiten.',{
 usage:'Begleite eine laufende Verarbeitung ohne bekannten Umfang mit einem Spinner und Text. Erkläre längere Wartezeiten und biete bei Bedarf einen Abbruch an. Bei messbarem Umfang passt eine Fortschrittsanzeige.',
 example:'Spinner mit „Wird geladen“ und eine lokale Aktionsschaltfläche. Eine ruhige Alternative zeigt denselben Verarbeitungsstatus ohne Drehung.',
 anatomy:'Kombiniere das visuelle Zeichen mit einem lesbaren Status. Gib dadurch weder einen Prozentwert noch eine feste Restdauer vor.',
 variants:'Drehend oder wachsend, jeweils in normaler und kleiner Ausführung. Die Wahl folgt dem Kontext; kleiner bedeutet nicht weniger wichtig.',
 states:'Start nur bei echter Verarbeitung; nach Erfolg oder Fehler endet die Anzeige. Bootstrap verlangsamt Spinner bei reduzierter Bewegung, stoppt sie aber nicht vollständig. Die Demo zeigt deshalb zusätzlich eine ausdrücklich lokale statische Alternative.',
 labels:'Den Vorgang benennen, etwa „Dokument wird geladen“. Einen bereits sichtbaren Status nicht zusätzlich doppelt im versteckten Text wiederholen.',
 keyboard:'Der Spinner erhält keinen Fokus. Ein vorhandener Abbruch ist eine eigene Aktion und bleibt erreichbar; die Demo behauptet keinen produktiven Abbruch.',
 semantics:'Ein status-Bereich trägt den Text. Dekoratives Spinner-Markup wird ausgeblendet, wenn der Status bereits zugänglich benannt ist.'
 },'components/spinners/','scss/_spinners.scss'),
 c('placeholders','Ladeplatzhalter','Die erwartete Inhaltsstruktur während kurzer Ladezeit erkennbar halten.',{
 usage:'Reserviere während des Ladens Raum für eine bekannte Inhaltsform, etwa Titel und Text einer Card. Nutze für Fehler eine Meldung und für Fortschritt eine passende Anzeige. Ein Platzhalter sagt nicht, ob Daten verfügbar sind.',
 example:'Eine lokale Card wechselt ausdrücklich zwischen Laden, geladener Information und Fehler. Der spätere Titel und Text behalten einen vergleichbaren Raum.',
 anatomy:'Bilde die grobe Struktur mit dekorativen Flächen ab. Sage nicht jede spätere Zeile exakt voraus und vermeide unnötiges Flackern.',
 variants:'Statisch, glow oder wave. Bewegung ist optional. Auswahl und reale Links entstehen erst mit dem tatsächlichen Inhalt.',
 states:'Geladen ersetzt den Platzhalter durch Inhalt; Fehler bietet Erklärung und Wiederholung. Im Beispiel sind diese Fälle bewusst simuliert. Bei reduzierter Bewegung werden die Bootstrap-Platzhalteranimationen abgeschaltet.',
 labels:'Ein gemeinsamer Status wie „Vorgang wird geladen“ genügt. Keine künstliche Liste sprechender „Platzhalter“-Elemente erzeugen.',
 keyboard:'Dekorative Platzhalter bekommen keine Tab-Stopps und keine leeren Links. Fokus bleibt beim auslösenden Element und wird nicht beim Austausch der Card verschluckt.',
 semantics:'Die Platzhalterflächen sind aria-hidden. Ein separater Status erklärt den Vorgang; aria-busy kann den betroffenen Inhaltsbereich kennzeichnen.'
 },'components/placeholders/','scss/_placeholders.scss'),
 c('form-control','Eingabefeld','Wert, Hilfe und Korrektur dauerhaft miteinander verbinden.',{
 usage:'Erfasse Text, E-Mail, Passwort oder geeignete native Zahlen- und Datumswerte. Für feste Optionen nutze Radios oder Select. Halte das sichtbare Label auch dann bereit, wenn ein Platzhalter das Format zeigt.',
 example:'Ein normales Feld mit Hilfe steht neben Fehler, nur lesbarem und deaktiviertem Zustand. Eine längere Notiz zeigt, dass Text und Hilfe wachsen dürfen.',
 anatomy:'Halte Label, Eingabe und nötige Hilfe oder Fehler zusammen. Richte die Breite am erwarteten Inhalt aus. Lass eine Textarea über ihr Ausgangsmass hinaus wachsen; die Zeilenzahl ist kein Inhaltslimit.',
 variants:'Klein und gross verändern Geometrie und Schrift. Einzeilig und mehrzeilig sind unterschiedliche Eingabeaufgaben. Valid/invalid sind Rückmeldungszustände, keine dekorativen Farbvarianten.',
 states:'Readonly lässt den Text weiterhin auswählen und kopieren; disabled verhindert Eingabe und entfernt das Feld aus der Tab-Reihenfolge. Die .is-invalid-Klasse färbt nur die Darstellung: aria-invalid und zugeordnete Fehlermeldung müssen ergänzt werden. Prüfzeitpunkte stehen im Formularpattern.',
 labels:'Kurzes eindeutiges Label, Formatregel nur bei Bedarf. Geeignete autocomplete- und inputmode-Werte unterstützen Eingabe; inputmode ist keine Validierung. Fehler nennt Ursache und Korrektur statt nur „Ungültig“.',
 keyboard:'Native Eingabebedienung erhalten. Escape ist kein globales Zurücksetzen; Enter in einer Textarea erzeugt einen Zeilenumbruch. Einfügemarke bleibt unabhängig vom Fokusrahmen sichtbar.',
 semantics:'Label-for und ID verbinden die Eingabe; Hilfe und Fehler über aria-describedby. Pflichtangaben werden sichtbar erklärt und passend ausgezeichnet. Readonly und disabled nicht nur durch Farbe imitieren.'
 },'forms/form-control/','scss/forms/_form-control.scss'),
 c('select','Auswahlliste (Select)','Eine feste Optionsmenge mit nativer Bedienung anbieten.',{
 usage:'Biete eine feste Optionsliste zur Auswahl an. Zeige wenige gleichrangige Möglichkeiten als Radios, wenn der direkte Überblick hilft. Für grosse durchsuchbare Sammlungen brauchst du eine Combobox; Bootstrap-Select enthält keine Suche.',
 example:'Standardauswahl, grössere Ausführung, Fehler und deaktivierte Auswahl. Ein erklärter Anfangszustand verhindert eine versehentlich bereits getroffene Fachentscheidung.',
 anatomy:'Beschrifte die native Auswahl sichtbar und ergänze bei Bedarf Hilfe. Plane Platz für Pfeil und Wert. Prüfe lange Optionen im Zielbrowser; den geöffneten Picker gestaltet das Betriebssystem.',
 variants:'Klein, Standard, gross sowie size/multiple bei begründetem Bedarf. Native Mehrfachauswahl ist auf Desktop und Mobile unterschiedlich und benötigt eine ausdrücklich erklärte Aufgabe.',
 states:'Eine Aufforderung wie „Bitte wählen“ hat einen leeren Wert und ist keine echte Kategorie. Disabled und ungültig sind getrennte Zustände. Einzelne Optionen können nicht verfügbar sein; den Grund nach Möglichkeit verständlich nennen.',
 labels:'Label benennt das Merkmal, etwa „Land“. Die Aufforderung ersetzt das Label nicht. Erforderliche Auswahl vor dem Absenden erkennbar machen.',
 keyboard:'Native Tastaturbedienung nicht durch eigene Keydown-Logik überschreiben. Auswahl und Öffnen unterscheiden sich je Browser und Plattform; keine universelle einzelne Taste versprechen.',
 semantics:'Native select/option erhalten die Rolle. aria-describedby verknüpft Hilfe oder Fehler; aria-invalid ergänzt den tatsächlichen Fehlerzustand. Der dekorative CSS-Pfeil braucht keinen eigenen Namen.'
 },'forms/select/','scss/forms/_form-select.scss'),
 c('checks-radios','Checkboxen und Optionsfelder','Mehrfachauswahl, Einfachauswahl und direkte Einstellung unterscheiden.',{
 usage:'Nutze Checkboxen für unabhängige Optionen, Radios für genau eine Wahl in einer Gruppe und Switches für Ein/Aus-Einstellungen. Erkläre, ob die Änderung sofort oder erst beim Speichern wirkt.',
 example:'Mehrere Interessen, eine Zahlungsart und eine benannte Benachrichtigungseinstellung. Ein deaktivierter Fall nennt seinen Grund. Ein unbestimmtes Kontrollkästchen erklärt eine teilweise Auswahl.',
 anatomy:'Verbinde die native Eingabe mit einem anklickbaren Label. Fasse eine gemeinsame Frage mit fieldset und legend zusammen. Mache aus unabhängigen Optionen keine künstliche Pflichtwahl.',
 variants:'Checkbox, Radio und Switch sind unterschiedliche Aufgaben. Inline-Anordnung nur für kurze Labels mit ausreichendem Abstand. Der unbestimmte Zustand einer Checkbox wird über die DOM-Eigenschaft gesetzt, nicht als dritter normaler Wert gespeichert.',
 states:'Ausgewählt, nicht ausgewählt, teilweise ausgewählt und nicht verfügbar klar unterscheiden. Eine ausgegraute Option ist nicht automatisch schreibgeschützt. Auswahl bleibt sichtbar, wenn der Fokus weiterzieht.',
 labels:'Label benennt eine positive, verständliche Option. Ein Switch trägt etwa „E-Mail-Benachrichtigungen“ statt einer wechselnden Frage. Fehler einer Gruppe steht bei der gemeinsamen Frage.',
 keyboard:'Leertaste schaltet eine Checkbox. In nativen Radiogruppen bewegen Pfeiltasten die Auswahl; Tab wechselt zur Gruppe beziehungsweise weiter. Ein Switch auf Checkbox-Basis behält native Eingabebedienung.',
 semantics:'Native input-Typen erhalten Auswahl und Gruppenzugehörigkeit. Für Switch role="switch" verwenden; keine widersprüchlichen separaten aria-checked-Werte neben checked pflegen.'
 },'forms/checks-radios/','scss/forms/_form-check.scss'),
 c('input-group','Feld mit Zusatz (Input Group)','Eingabe und feste Einheit oder unmittelbar zugehörige Aktion verbinden.',{
 usage:'Verbinde eine Eingabe mit ihrer festen Einheit, etwa einen Betrag mit CHF, oder einer unmittelbar zugehörigen Aktion. Platziere ausführliche Hilfe unter dem Feld. Eine wählbare Währung braucht eine eigene Eingabe.',
 example:'Ein beschrifteter Betrag mit CHF-Zusatz und eine Suche mit zugehörigem Button. Der Zusatz wird gezielt in die Beschreibung einbezogen.',
 anatomy:'Fasse Feld und Zusatz mit einer Kontur zusammen, ohne ihre Aufgaben zu vermischen. Setze das sichtbare Label ausserhalb der Gruppe. Benenne mehrere Eingaben jeweils einzeln.',
 variants:'Vor- oder nachgestellte Einheit, Text oder echte Aktion. Verbundene Radien sind Geometrie; ein angehängter Button bleibt eine separate Aktion.',
 states:'Fehler bezieht sich auf den Wert und wird ausserhalb der engen Zusatzfläche erklärt. Bei wenig Platz darf eine Aktion in eine neue Zeile wechseln, statt Eingabe und Text unlesbar zu machen. Floating Labels benötigen ihre eigene vorgeschriebene Struktur.',
 labels:'Einheit und Hilfe ergänzen das Label, ersetzen es nicht. Eine Bedeutung wie „CHF“ nicht ausblenden, wenn sie ohne Zusatz verloren ginge.',
 keyboard:'Tab erreicht Feld und zugehörigen Button in Lesereihenfolge. Ein reiner Textzusatz erhält keinen Tab-Stopp.',
 semantics:'Label eindeutig zuordnen. aria-describedby kann die feste Einheit und zusätzliche Hilfe verbinden; die Einheit nicht unbemerkt als Teil des gespeicherten Rohwerts ausgeben.'
 },'forms/input-group/','scss/forms/_input-group.scss'),
 c('range','Schieberegler (Range)','Einen Wert innerhalb eines verständlichen Bereichs einstellen.',{
 usage:'Lass Werte wie Lautstärke über ihre Lage im Bereich einstellen. Für exakte Beträge ergänze ein Zahlenfeld oder verwende es allein. Für wenige diskrete Optionen eignen sich oft Radios.',
 example:'Ein Regler von 0 bis 100 zeigt Wert und Einheit unmittelbar an. Eine zweite Ausführung ist begründet deaktiviert. Die Werte sind lokale Beispieldaten.',
 anatomy:'Zeige Label, aktuellen Wert und einen Regler mit min/max/step. Prüfe die tatsächlich aktive Fläche getrennt von der sichtbaren Grösse des Griffs.',
 variants:'Kontinuierlich wirkende oder explizit gestufte Auswahl. Bootstrap gestaltet den nativen range-Input, liefert aber keine beschrifteten Skalenpunkte oder gekoppelte Zahleneingabe automatisch.',
 states:'Ziehen und Tastatur aktualisieren denselben Wert. Ein deaktivierter Regler bleibt mit aktuellem Wert erklärbar. Ein unpassender Bereich ist eine Produktregel, keine eingebaute Bootstrap-Fehlermeldung.',
 labels:'Zweck und Einheit nennen, etwa „Lautstärke in Prozent“. Den aktuellen Wert nicht nur als frei schwebendes Tooltip zeigen.',
 keyboard:'Native Pfeiltasten ändern den Wert; Home und End wählen die Grenzen nach Browserkonvention. Sichtbaren Fokus beibehalten und bei Zusatzlogik nicht die native Bedienung verschlucken.',
 semantics:'Native input-range mit Label und korrekten Grenzen. Bei nicht numerischer Bedeutung aria-valuetext ergänzen; Doppelansagen des gleichen Werts vermeiden.'
 },'forms/range/','scss/forms/_form-range.scss'),
 c('floating-labels','Schwebende Beschriftung (Floating Label)','Ein kurzes Label innerhalb der Feldfläche erhalten.',{
 usage:'Nutze kurze, eindeutige Labels innerhalb kompakter Felder. Setze lange Beschriftungen, ausführliche Hilfe und komplexe Gruppen oberhalb oder neben die Eingabe. Kürze keine nötigen Angaben nur für mehr Platz.',
 example:'Leeres und gefülltes Feld sowie eine Textarea zeigen die Labelposition. Ein Fehler bleibt darunter lesbar; automatische Befüllung darf den Labelbezug nicht verdecken.',
 anatomy:'Input und anschliessendes Label liegen in .form-floating. Textinputs benötigen einen nichtleeren placeholder für die CSS-Erkennung; er ist keine zusätzliche Anleitung. Selects haben eine abweichende, immer schwebende Beschriftung.',
 variants:'Textfeld, Textarea und geeigneter Select. input-group-Kombinationen brauchen die dokumentierte Verschachtelung. Nicht jede native Eingabeart erhält automatisch dieselbe Unterstützung.',
 states:'Leer, fokussiert und gefüllt dürfen Label und Wert nicht überlagern. Validationstext steht ausserhalb des engen Feldinneren. Readonly und disabled bleiben echte Attribute, keine rein optische Position.',
 labels:'Benenne im sichtbaren Label die Eingabe. Ergänze Hilfe, Format und Pflichtkennzeichnung nur dort, wo die Person diese Information braucht.',
 keyboard:'Native Eingabebedienung bleibt erhalten. Bei Zoom und Tastaturfokus muss der Wert trotz bewegter Beschriftung lesbar bleiben.',
 semantics:'Echte label-for-Verknüpfung bleibt erforderlich. Ein kleiner werdendes Label ist kein Ersatz für einen Namen; Placeholder allein genügt nicht.'
 },'forms/floating-labels/','scss/forms/_floating-labels.scss'),
]

bootstrapEditorialPages.push(loadingEditorial('bootstrap'))

function c(id:string,title:string,summary:string,fields:Record<string,string>,source:string,path:string):EditorialPage{
 const slug=`bootstrap-${id}`
 return page(id,title,'component',summary,{...fields,sources:`Bootstrap 5.3.9 · ${path}. Ergänzende Handbuchempfehlungen und Demo-Funktionen sind im Text benannt; das Beispiel verarbeitet nur lokale Daten.`},source,path,'arve-component-handbook',[example(slug,id,'example',title,`${fields.example} ${fields.keyboard}`)])
}

const typographyPage=bootstrapEditorialPages.find(p=>p.slug==='bootstrap-typografie')!
typographyPage.content.push(example(typographyPage.slug,'typography-responsive','roles','Responsive Überschrift statt fester Endgrösse','Derselbe Textaufbau wird einmal mit Bootstraps tatsächlicher RFS-Überschrift und einmal mit der festen Endgrösse gezeigt. Beide behalten ihre Textrollen. Auf schmaler Fläche schrumpft nur das RFS-Rezept; lange deutsche Wörter dürfen sinnvoll getrennt werden.'))
bootstrapEditorialPages.find(p=>p.slug==='bootstrap-formular-layout')!.content=[example('bootstrap-formular-layout','form-layout','regions','Feldpaar breit, Feldfolge schmal','Zwei statische Feldskizzen zeigen dieselbe Kontaktadresse. Breit teilen sich Postleitzahl und Ort eine Zeile im Verhältnis 1:2; schmal stehen sie untereinander. Name, Strasse und Nachricht nutzen die ganze Breite. Die Hilfe steht unter der Strasse, eine beispielhafte Fehlermeldung unter der Postleitzahl und die Abschlussaktion nach allen Feldern. Es gibt keine echte Dateneingabe oder Speicherung.')]

const iconPage=bootstrapEditorialPages.find(p=>p.slug==='bootstrap-icons')!
iconPage.externalLinks.push({type:'other',label:'Bootstrap Icons · Katalog',url:'https://icons.getbootstrap.com/'},{type:'other',label:'Icons · v1.13.2',url:'https://github.com/twbs/icons/tree/v1.13.2/icons'})
iconPage.evidence.push('twbs/icons@v1.13.2/icons/{download,x-lg,check-circle,heart,heart-fill}.svg')

bootstrapEditorialPages.find(p=>p.slug==='bootstrap-uebersicht')!.homeTemplate={
 eyebrow:'Bootstrap 5.3.9 · Web',heading:'Bootstrap Handbuch',
 intro:'Wähle Farbe, Schrift und Bausteine für deine Weboberfläche. Probiere Eingabe, Suche und Navigation an konkreten Aufgaben aus.',
 startTitle:'Womit möchtest du beginnen?',referenceTitle:'Werte und Bedienregeln nachschlagen',
 page:{title:'Eine Seite anordnen',description:'Raster und Seitenrahmen nach Inhalt und verfügbarem Platz wählen.',primary:'bootstrap-container-und-grid',secondary:'bootstrap-seitenlayout'},
 flow:{title:'Einen Ablauf gestalten',description:'Eingeben, Korrigieren und Zurückkehren am lokalen Beispiel nachvollziehen.',primary:'bootstrap-patterns',secondary:'bootstrap-formulare-validierung'},
 components:{title:'Einen Baustein auswählen',description:'Einsatz, Varianten und tatsächliche Bedienung vergleichen.',primary:'bootstrap-komponenten'},
 foundations:{primary:'bootstrap-grundlagen',secondary:'bootstrap-typografie'},
 collaboration:{primary:'bootstrap-interaktion',secondary:'bootstrap-feedback'},
 example:{title:'Mit einer Aufgabe einsteigen',description:'Das Formularbeispiel verbindet Felder, Validierung, Werterhalt und Rückmeldung.',primary:'bootstrap-formulare-validierung'},
}
