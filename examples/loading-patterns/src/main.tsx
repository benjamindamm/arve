import {useState,type ButtonHTMLAttributes} from 'react'
import {createRoot} from 'react-dom/client'
import {Button} from './components/ui/button'
import {Spinner} from './components/ui/spinner'
import {Skeleton} from './components/ui/skeleton'
import {useArveExtension} from './protocol'
import './style.css'

const theme=new URLSearchParams(location.search).get('entry')
if(theme==='bootstrap')await import('bootstrap/dist/css/bootstrap.min.css')
else await import('./shadcn.css')
type Phase='idle'|'busy'|'ready'|'error'
const cases={
 card:{name:'Kontaktkarte laden',why:'Der Platzhalter zeigt schon Porträt und Textzeilen. Der geladene Kontakt braucht denselben Platz.',allowed:'Notiz bearbeiten.',locked:'Der Kontakt lässt sich erst nach dem Laden öffnen.',loading:'Kontakt wird geladen.',done:'Kontakt geladen.'},
 text:{name:'Kurzen Text laden',why:'Für zwei Zeilen Text reichen zwei schmale Platzhalter. Eine grosse Ladefläche wäre hier unnötig.',allowed:'Notiz bearbeiten.',locked:'Nur der Text fehlt. Es wird keine Aktion gesperrt.',loading:'Antwort wird geladen.',done:'Antwort geladen.'},
 image:{name:'Bild laden',why:'Der Bildrahmen bleibt gleich gross. So verschiebt das geladene Bild keine anderen Inhalte.',allowed:'Notiz bearbeiten.',locked:'Das Bild erscheint, sobald es geladen ist.',loading:'Bild wird geladen.',done:'Bild geladen.'},
 chart:{name:'Grafik laden',why:'Titel und Platz für die Grafik bleiben stehen. Die Balken erscheinen erst mit den Daten.',allowed:'Notiz bearbeiten.',locked:'Die Grafik ist noch nicht verfügbar.',loading:'Anfragen werden geladen.',done:'Anfragen geladen.'},
 button:{name:'Speichern',why:'Der Spinner steht im Speichern-Button. Der Button bleibt gleich breit und verhindert einen zweiten Klick.',allowed:'Notiz bearbeiten.',locked:'Erneutes Speichern ist gesperrt, bis eine Antwort vorliegt.',loading:'Notiz wird gespeichert.',done:'Notiz gespeichert.'},
 refresh:{name:'Daten aktualisieren',why:'Die bisherige Zahl bleibt sichtbar. Ein kleiner Spinner zeigt, dass ein neuer Stand abgefragt wird.',allowed:'Bisherige Zahl lesen und Notiz bearbeiten.',locked:'Der Export wartet auf den aktuellen Stand.',loading:'Stand wird aktualisiert.',done:'Stand aktualisiert.'},
 more:{name:'Weitere Einträge laden',why:'Die ersten Einträge bleiben stehen. Darunter erscheinen die zusätzlichen Einträge.',allowed:'Vorhandene Einträge öffnen und Notiz bearbeiten.',locked:'„Mehr laden“ ist gesperrt, solange derselbe Abruf läuft.',loading:'Weitere Anfragen werden geladen.',done:'Alle Anfragen geladen.'},
 global:{name:'Arbeitsbereich wechseln',why:'Alle Daten und Aktionen gehören zum Arbeitsbereich. Beim Wechsel wird deshalb die ganze Beispielansicht gesperrt.',allowed:'Die Steuerung oberhalb des Beispiels benutzen.',locked:'Navigation, Felder und Aktionen in der Beispielansicht sind gesperrt.',loading:'Arbeitsbereich wird gewechselt.',done:'Arbeitsbereich gewechselt.'},
} as const
type Case=keyof typeof cases
function Action({secondary=false,children,className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&{secondary?:boolean}){
 return theme==='bootstrap'?<button type="button" className={'btn '+(secondary?'btn-outline-secondary':'btn-primary')+' '+className} {...props}>{children}</button>:<Button type="button" className={className} variant={secondary?'outline':'default'} {...props}>{children}</Button>
}
function Busy(){return theme==='bootstrap'?<span className="spinner-border spinner-border-sm" aria-hidden="true"/>:<Spinner aria-hidden="true" role="presentation" aria-label={undefined}/>}
function Ghost({className=''}:{className?:string}){return theme==='bootstrap'?<span aria-hidden="true" className={'placeholder '+className}/>:<Skeleton aria-hidden="true" className={className}/>}
function App(){
 useArveExtension()
 const [kind,setKind]=useState<Case>('card'),[phase,setPhase]=useState<Phase>('idle'),[note,setNote]=useState(false),[actionMessage,setActionMessage]=useState(''),[progress,setProgress]=useState(0)
 const busy=phase==='busy',ready=phase==='ready',problem=phase==='error',content=ready||kind==='refresh',item=cases[kind]
 const show=(next:Phase)=>{setPhase(next);setActionMessage('');setProgress(0)}
 const status=problem?(kind==='button'?'Speichern fehlgeschlagen. Deine Notiz bleibt erhalten.':'Laden fehlgeschlagen. Versuche es erneut.'):busy?item.loading:ready?item.done:'Bereit.'
 const scope=<p className="lab-scope"><strong>Weiter möglich:</strong> {item.allowed}<br/><strong>Während des Ladens:</strong> {item.locked}</p>
 return <section className={'loading-lab theme-'+theme}>
  <header className="lab-controls"><label htmlFor="load-case">Welcher Bereich lädt?</label><select id="load-case" value={kind} onChange={e=>{setKind(e.target.value as Case);show('idle')}}>{Object.entries(cases).map(([value,c])=><option key={value} value={value}>{c.name}</option>)}</select>
   <div className="lab-actions"><Action disabled={busy} onClick={()=>show('busy')}>{problem?'Erneut versuchen':'Laden starten'}</Action><Action secondary disabled={!busy} onClick={()=>show('ready')}>Inhalt zeigen</Action><Action secondary disabled={!busy} onClick={()=>show('error')}>Fehler zeigen</Action><Action secondary onClick={()=>show('idle')}>Zurücksetzen</Action></div>
   <small>Beispiel ohne Datenverbindung. Du bestimmst, wann das Laden endet.</small>
  </header>
  <p className="lab-decision">{item.why}</p>
  <p className="lab-status" role="status" aria-live="polite">{status}</p>
  <div className="lab-scene">
   <div className="lab-target" aria-busy={busy}>
    {kind==='card'&&<div className="lab-card"><h3>Deine Ansprechperson</h3><div className="lab-contact">{content?<><span className="lab-avatar" aria-hidden="true">AB</span><div><strong>Alex Beispiel</strong><p>Serviceberatung</p></div></>:busy?<><Ghost className="lab-avatar"/><div className="lab-contact-lines"><Ghost className="lab-line lab-line-name"/><Ghost className="lab-line lab-line-role"/></div></>:<span className="lab-caption">Noch keine Kontaktdaten geladen.</span>}</div><Action secondary disabled={!content} onClick={()=>setActionMessage('Kontakt geöffnet.')}>Kontakt ansehen</Action></div>}
    {kind==='text'&&<div className="lab-card"><h3>Bearbeitungszeit</h3><div className="lab-passage">{content?<p>Deine Anfrage wird innerhalb von zwei Arbeitstagen bearbeitet.</p>:busy?<div className="lab-text-lines"><Ghost className="lab-line"/><Ghost className="lab-line lab-line-short"/></div>:<p className="lab-caption">Antwort noch nicht geladen.</p>}</div></div>}
    {(kind==='image'||kind==='chart')&&<div className="lab-card"><h3>{kind==='image'?'Standort im Überblick':'Anfragen nach Team'}</h3><div className="lab-media">{content?kind==='image'?<svg viewBox="0 0 320 180" role="img" aria-label="Illustrative Landschaft mit Hügeln und Sonne"><rect width="320" height="180" fill="#e2e8f0"/><circle cx="244" cy="45" r="19" fill="#64748b"/><path d="M0 140 90 55 190 150 250 100 320 155V180H0Z" fill="#94a3b8"/><path d="M0 170 130 115 240 180H0Z" fill="#475569"/></svg>:<svg viewBox="0 0 320 180" role="img" aria-label="Fiktive Anfragen: Team A 12, Team B 18, Team C 9"><path d="M35 20v130h255" fill="none" stroke="currentColor"/><g fill="currentColor"><rect x="60" y="70" width="40" height="80"/><rect x="140" y="30" width="40" height="120"/><rect x="220" y="90" width="40" height="60"/></g><g textAnchor="middle" fontSize="12"><text x="80" y="170">A · 12</text><text x="160" y="170">B · 18</text><text x="240" y="170">C · 9</text></g></svg>:<span className="lab-media-placeholder">{busy?<Busy/>:<span>{problem?'Nicht geladen':'Platz für '+(kind==='image'?'das Bild':'die Grafik')}</span>}</span>}</div><p className="lab-caption">{kind==='image'?'Bildformat 16:9.':'Beispieldaten: Anfragen je Team.'}</p></div>}
    {kind==='button'&&<div className="lab-card"><h3>Notiz speichern</h3><p>Deine Eingabe bleibt erhalten.</p><Action className="lab-save" disabled={busy} onClick={()=>show('busy')}>{busy&&<Busy/>}{busy?'Wird gespeichert':'Notiz speichern'}</Action></div>}
    {kind==='refresh'&&<div className="lab-card"><div className="lab-card-head"><h3>Offene Anfragen</h3>{busy&&<Busy/>}</div><p className="lab-number">{ready?'24':'21'}</p><p className="lab-caption">{ready?'Aktueller Stand':'Bisheriger Stand'}</p><Action secondary disabled={!ready} onClick={()=>setActionMessage('Export vorbereitet.')}>Aktuellen Stand exportieren</Action></div>}
    {kind==='more'&&<div className="lab-card"><div className="lab-card-head"><h3>Anfragen</h3><Action secondary disabled={busy||ready} onClick={()=>show('busy')}>{busy&&<Busy/>}{ready?'Alle angezeigt':'Mehr laden'}</Action></div><ul className="lab-list">{['Adressänderung','Neue Kontaktperson'].map(label=><li key={label}><button type="button" onClick={()=>setActionMessage(label+' geöffnet.')}>{label}</button></li>)}</ul><div className="lab-more-space">{ready?<ul className="lab-list"><li>Dokument prüfen</li><li>Zustellung ändern</li></ul>:busy?<div className="lab-more-skeletons"><Ghost className="lab-line"/><Ghost className="lab-line"/></div>:<p className="lab-caption">Platz für zwei weitere Einträge.</p>}</div></div>}
    {kind==='global'&&<div className="lab-app"><div inert={busy} className="lab-app-content"><header>Serviceportal</header><nav aria-label="Beispielnavigation"><button type="button" onClick={()=>setActionMessage('Übersicht lokal gewählt.')}>Übersicht</button><button type="button" onClick={()=>setActionMessage('Anfragen lokal gewählt.')}>Anfragen</button></nav><div className="lab-card"><h3>Arbeitsbereich {ready?'Süd':'Nord'}</h3><label><input type="checkbox"/> Hinweise anzeigen</label><Action secondary onClick={()=>setActionMessage('Anfrage lokal geöffnet.')}>Anfrage öffnen</Action></div></div>{busy&&<div className="lab-backdrop"><Busy/><strong>Arbeitsbereich wird gewechselt</strong></div>}</div>}
   </div>
   {kind!=='global'&&<aside className="lab-neighbor"><label><input type="checkbox" checked={note} onChange={e=>setNote(e.target.checked)}/> Notiz für später merken</label><small>Unabhängige Aktion. Bleibt auch beim lokalen Laden nutzbar.</small></aside>}
  </div>
  {problem&&<p className="lab-error">{kind==='button'?'Die Notiz wurde nicht gespeichert. Deine Eingabe bleibt erhalten.':'Die Daten konnten nicht geladen werden.'} Versuche es erneut.</p>}
  <p className="lab-action-result" role="status">{actionMessage||''}</p>
  {scope}
  <details className="lab-progress"><summary>Wann ein Fortschrittsbalken passt</summary><p>Fünf Dateien werden geprüft. Der Balken zeigt, wie viele bereits fertig sind.</p><div className="lab-progress-track" role="progressbar" aria-label="Dateien prüfen" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={5}><span style={{width:progress*20+'%'}}/></div><p>{progress} von 5 Dateien</p><Action secondary disabled={progress===5} onClick={()=>setProgress(p=>p+1)}>Eine Datei prüfen</Action> <Action secondary onClick={()=>setProgress(0)}>Zähler zurücksetzen</Action></details>
 </section>
}
createRoot(document.getElementById('root')!).render(<App/> )
