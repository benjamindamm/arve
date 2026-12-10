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
 card:{name:'Card erstmals laden',why:'Die Struktur ist bekannt: eine Person mit Porträt und zwei Textzeilen.',allowed:'Die benachbarte Notiz bleibt bedienbar.',locked:'„Kontakt ansehen“ benötigt die geladenen Daten.'},
 text:{name:'Kurze Passage',why:'Für eine kurze Antwort genügen zwei passende Textflächen statt eines grossen Kartenplatzhalters.',allowed:'Die benachbarte Notiz bleibt bedienbar.',locked:'Nur die angeforderte Passage fehlt.'},
 image:{name:'Bild mit festem Format',why:'Der Bildrahmen reserviert 16:9. Ein lokaler Spinner benennt das Laden, nicht den Bildinhalt.',allowed:'Die benachbarte Notiz bleibt bedienbar.',locked:'Nur das angeforderte Bild fehlt.'},
 chart:{name:'Grafik mit festem Rahmen',why:'Titel und Diagrammraum bleiben stehen. Solange Daten fehlen, erscheinen keine erfundenen Balken.',allowed:'Die benachbarte Notiz bleibt bedienbar.',locked:'Die Grafik wird erst mit den geladenen Werten verfügbar.'},
 button:{name:'Aktion im Button',why:'Der Spinner steht am Auslöser. Die reservierte Buttonbreite bleibt bei verändertem Text erhalten.',allowed:'Die Notiz kann weiterhin bearbeitet werden.',locked:'Erneutes Speichern ist während derselben Übermittlung gesperrt.'},
 refresh:{name:'Vorhandene Daten aktualisieren',why:'Der letzte Stand bleibt lesbar. Die Rückmeldung bezeichnet die Aktualisierung statt die ganze Card zu ersetzen.',allowed:'Lesen und die benachbarte Notiz bleiben möglich.',locked:'Der Export wartet auf den aktuellen Stand.'},
 more:{name:'Weitere Einträge nachladen',why:'Vorhandene Zeilen bleiben stehen. Zwei neue Zeilen erhalten hier bereits ihren Platz.',allowed:'Vorhandene Einträge und die Notiz bleiben nutzbar.',locked:'Ein zweiter Abruf desselben Pakets ist gesperrt.'},
 global:{name:'Gesamte Ansicht vorübergehend sperren',why:'Beispielannahme: Der Arbeitsbereich wird gewechselt; alle darin sichtbaren Aktionen hängen vom neuen Kontext ab.',allowed:'Nur die Simulationssteuerung ausserhalb der Beispielansicht bleibt aktiv.',locked:'Navigation, Bearbeitung und Aktionen innerhalb der gesamten Beispielansicht sind gesperrt.'},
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
 const status=problem?(kind==='button'?'Lokale Probe: Die Speicherung wurde abgelehnt. Der Entwurf bleibt erhalten.':'Lokaler Fehlerfall: Die Anfrage ist fehlgeschlagen. Eingaben und bisherige Inhalte bleiben erhalten.'):busy?kind==='refresh'?'Stand wird aktualisiert.':kind==='button'?'Notiz wird lokal verarbeitet.':kind==='global'?'Arbeitsbereich wird gewechselt.':'Inhalt wird geladen.':ready?'Lokaler Ergebnisfall angezeigt. Es wurden keine produktiven Daten geladen oder gespeichert.':'Bereit für eine lokale Simulation.'
 const scope=<p className="lab-scope"><strong>Weiter möglich:</strong> {item.allowed}<br/><strong>Während des Ladens:</strong> {item.locked}</p>
 return <section className={'loading-lab theme-'+theme}>
  <header className="lab-controls"><label htmlFor="load-case">Welcher Bereich lädt?</label><select id="load-case" value={kind} onChange={e=>{setKind(e.target.value as Case);show('idle')}}>{Object.entries(cases).map(([value,c])=><option key={value} value={value}>{c.name}</option>)}</select>
   <div className="lab-actions"><Action disabled={busy} onClick={()=>show('busy')}>{problem?'Erneut versuchen':'Laden starten'}</Action><Action secondary disabled={!busy} onClick={()=>show('ready')}>Inhalt zeigen</Action><Action secondary disabled={!busy} onClick={()=>show('error')}>Fehler zeigen</Action><Action secondary onClick={()=>show('idle')}>Zurücksetzen</Action></div>
   <small>Steuerbare Simulation. Abschluss und Fehler werden hier bewusst ausgelöst; keine Verbindung zu einem Dienst.</small>
  </header>
  <p className="lab-decision">{item.why}</p>
  <p className="lab-status" role="status" aria-live="polite">{status}</p>
  <div className="lab-scene">
   <div className="lab-target" aria-busy={busy}>
    {kind==='card'&&<div className="lab-card"><h3>Deine Ansprechperson</h3><div className="lab-contact">{content?<><span className="lab-avatar" aria-hidden="true">AB</span><div><strong>Alex Beispiel</strong><p>Serviceberatung</p></div></>:busy?<><Ghost className="lab-avatar"/><div className="lab-contact-lines"><Ghost className="lab-line lab-line-name"/><Ghost className="lab-line lab-line-role"/></div></>:<span className="lab-caption">Noch keine Kontaktdaten geladen.</span>}</div><Action secondary disabled={!content} onClick={()=>setActionMessage('Kontaktansicht lokal geöffnet.')}>Kontakt ansehen</Action></div>}
    {kind==='text'&&<div className="lab-card"><h3>Bearbeitungszeit</h3><div className="lab-passage">{content?<p>Deine Anfrage wird innerhalb von zwei Arbeitstagen bearbeitet.</p>:busy?<div className="lab-text-lines"><Ghost className="lab-line"/><Ghost className="lab-line lab-line-short"/></div>:<p className="lab-caption">Antwort noch nicht geladen.</p>}</div></div>}
    {(kind==='image'||kind==='chart')&&<div className="lab-card"><h3>{kind==='image'?'Standort im Überblick':'Anfragen nach Team'}</h3><div className="lab-media">{content?kind==='image'?<svg viewBox="0 0 320 180" role="img" aria-label="Illustrative Landschaft mit Hügeln und Sonne"><rect width="320" height="180" fill="#e2e8f0"/><circle cx="244" cy="45" r="19" fill="#64748b"/><path d="M0 140 90 55 190 150 250 100 320 155V180H0Z" fill="#94a3b8"/><path d="M0 170 130 115 240 180H0Z" fill="#475569"/></svg>:<svg viewBox="0 0 320 180" role="img" aria-label="Fiktive Anfragen: Team A 12, Team B 18, Team C 9"><path d="M35 20v130h255" fill="none" stroke="currentColor"/><g fill="currentColor"><rect x="60" y="70" width="40" height="80"/><rect x="140" y="30" width="40" height="120"/><rect x="220" y="90" width="40" height="60"/></g><g textAnchor="middle" fontSize="12"><text x="80" y="170">A · 12</text><text x="160" y="170">B · 18</text><text x="240" y="170">C · 9</text></g></svg>:<span className="lab-media-placeholder">{busy?<Busy/>:<span>{problem?'Nicht geladen':'Platz für '+(kind==='image'?'das Bild':'die Grafik')}</span>}</span>}</div><p className="lab-caption">{kind==='image'?'Illustration im bekannten Bildformat.':'Fiktive Beispieldaten; die Grafik ist kein Ladefortschritt.'}</p></div>}
    {kind==='button'&&<div className="lab-card"><h3>Notiz speichern</h3><p>Der lokale Entwurf bleibt erhalten.</p><Action className="lab-save" disabled={busy} onClick={()=>show('busy')}>{busy&&<Busy/>}{busy?'Wird gespeichert':'Notiz speichern'}</Action></div>}
    {kind==='refresh'&&<div className="lab-card"><div className="lab-card-head"><h3>Offene Anfragen</h3>{busy&&<Busy/>}</div><p className="lab-number">{ready?'24':'21'}</p><p className="lab-caption">{ready?'Aktualisierter Beispielstand':'Bisheriger Beispielstand'}</p><Action secondary disabled={!ready} onClick={()=>setActionMessage('Export des aktuellen Beispielstands lokal vorgemerkt.')}>Aktuellen Stand exportieren</Action></div>}
    {kind==='more'&&<div className="lab-card"><div className="lab-card-head"><h3>Anfragen</h3><Action secondary disabled={busy||ready} onClick={()=>show('busy')}>{busy&&<Busy/>}{ready?'Alle angezeigt':'Mehr laden'}</Action></div><ul className="lab-list">{['Adressänderung','Neue Kontaktperson'].map(label=><li key={label}><button type="button" onClick={()=>setActionMessage(label+' lokal geöffnet.')}>{label}</button></li>)}</ul><div className="lab-more-space">{ready?<ul className="lab-list"><li>Dokument prüfen</li><li>Zustellung ändern</li></ul>:busy?<div className="lab-more-skeletons"><Ghost className="lab-line"/><Ghost className="lab-line"/></div>:<p className="lab-caption">Hier erscheinen zwei zusätzliche Einträge.</p>}</div></div>}
    {kind==='global'&&<div className="lab-app"><div inert={busy} className="lab-app-content"><header>Serviceportal</header><nav aria-label="Beispielnavigation"><button type="button" onClick={()=>setActionMessage('Übersicht lokal gewählt.')}>Übersicht</button><button type="button" onClick={()=>setActionMessage('Anfragen lokal gewählt.')}>Anfragen</button></nav><div className="lab-card"><h3>Arbeitsbereich {ready?'Süd':'Nord'}</h3><label><input type="checkbox"/> Hinweise anzeigen</label><Action secondary onClick={()=>setActionMessage('Anfrage lokal geöffnet.')}>Anfrage öffnen</Action></div></div>{busy&&<div className="lab-backdrop"><Busy/><strong>Arbeitsbereich wird gewechselt</strong></div>}</div>}
   </div>
   {kind!=='global'&&<aside className="lab-neighbor"><label><input type="checkbox" checked={note} onChange={e=>setNote(e.target.checked)}/> Notiz für später merken</label><small>Unabhängige Aktion. Bleibt auch beim lokalen Laden nutzbar.</small></aside>}
  </div>
  {problem&&<p className="lab-error">{kind==='button'?'Die Speicherung wurde in der Probe nachweislich abgelehnt. Der Entwurf bleibt erhalten.':'Der Abruf ist in der Probe nachweislich fehlgeschlagen. Bisherige Inhalte bleiben erhalten.'} Ein unbestätigtes Speicherergebnis wäre ein anderer Zustand: nicht ungeprüft erneut senden.</p>}
  <p className="lab-action-result" role="status">{actionMessage||'Aktionen innerhalb des Beispiels bleiben lokal.'}</p>
  {scope}
  <details className="lab-progress"><summary>Wann ein Fortschrittsbalken passt</summary><p>Hier ist der Umfang bekannt: fünf Dateien. Jeder Schritt zählt eine Datei; 100 % bedeutet in dieser Probe fünf geprüfte Dateien.</p><div className="lab-progress-track" role="progressbar" aria-label="Dateien prüfen" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={5}><span style={{width:progress*20+'%'}}/></div><p>{progress} von 5 Dateien</p><Action secondary disabled={progress===5} onClick={()=>setProgress(p=>p+1)}>Eine Datei prüfen</Action> <Action secondary onClick={()=>setProgress(0)}>Zähler zurücksetzen</Action></details>
 </section>
}
createRoot(document.getElementById('root')!).render(<App/> )
