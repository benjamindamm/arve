'use client'

import { useEffect, useId, useRef, useState } from 'react'
import type { Page } from '../../payload-types'
import { Content } from '../content'
import { RichText } from '../rich-text'
import { blockAnchor } from '../content-outline'
import './interaktion.css'
// REFERENZINHALT: feste redaktionelle Texte; nicht aus der Datenbank.

function StateComparison() {
  const [kind, setKind] = useState('button')
  const id = useId()
  return <div className="ix-state-comparison">
    <fieldset className="ix-demo-controls"><legend>Darstellung vergleichen</legend>{[['button','Button'],['link','Textlink']].map(([value,label])=><label key={value}><input type="radio" name={`${id}-kind`} checked={kind===value} onChange={()=>setKind(value)}/>{label}</label>)}</fieldset>
    <p className="ix-caption">Gestaltungsmuster · die vier Zustände sind hier fest dargestellt.</p>
    <div className="ix-state-grid">{[
      ['rest','Bereit',kind==='link'?'Dauerhaft unterstrichen':'Gefüllte, klar begrenzte Fläche'],
      ['hover','Hover',kind==='link'?'Kräftigere Unterstreichung':'Fläche wird heller'],
      ['focus','Tastaturfokus','Abgesetzter Ring um das Ziel'],
      ['pressed','Gedrückt',kind==='link'?'Hinterlegung bei Betätigung':'Fläche wechselt bei Betätigung'],
    ].map(([state,title,caption])=><figure key={state}><figcaption>{title}</figcaption><div className="ix-state-stage"><span aria-hidden="true" data-state={state} className={`ix-state-sample ix-state-${kind}`}>{kind==='link'?'Bericht öffnen':'Änderung speichern'}</span></div><p>{caption}</p></figure>)}</div>
  </div>
}

function FocusMovement() {
  const [flying, setFlying] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [density, setDensity] = useState('Standard')
  const [ring, setRing] = useState<{left:number;top:number;width:number;height:number}|null>(null)
  const track = useRef<HTMLDivElement>(null)
  const focused = useRef<HTMLElement|null>(null)
  function measure() {
    if (!track.current || !focused.current) return
    const parent=track.current.getBoundingClientRect(), target=focused.current.getBoundingClientRect()
    setRing({left:target.left-parent.left-5,top:target.top-parent.top-5,width:target.width+10,height:target.height+10})
  }
  useEffect(()=>{const observer=new ResizeObserver(measure);if(track.current)observer.observe(track.current);return()=>observer.disconnect()},[])
  return <div className="ix-example">
    <fieldset className="ix-demo-controls"><legend>Fokusdarstellung</legend><label><input type="checkbox" checked={flying} onChange={e=>setFlying(e.target.checked)}/>Flying Focus ergänzen</label><label><input type="checkbox" checked={reduced} onChange={e=>setReduced(e.target.checked)}/>Ohne Bewegung vergleichen</label></fieldset>
    <p className="ix-caption">Tastatur: mit Tab zwischen den drei Buttons wechseln. Enter oder Leertaste wählt die Dichte.</p>
    <div className="ix-focus-track" ref={track} data-reduced={reduced} onFocusCapture={e=>{focused.current=e.target;measure()}} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget)){focused.current=null;setRing(null)}}}>
      {['Kompakt','Standard','Grosszügig'].map(value=><button key={value} type="button" className="ix-density-button ix-outline" aria-pressed={density===value} onClick={()=>setDensity(value)}><span aria-hidden="true">{density===value?'●':'○'}</span>{value}</button>)}
      {flying&&ring&&<span className="ix-flying-ring" style={ring} aria-hidden="true"/>}
    </div>
    <div className="ix-density-preview" data-density={density}><div><span>Kontaktdaten</span><span>Vollständig</span></div><div><span>Benachrichtigungen</span><span>Aktiv</span></div></div>
    <p className="ix-caption">Ausgewählt: {density}. Der Punkt bleibt; der Ring folgt dem Tastaturfokus.</p>
  </div>
}

export default function InteractionPage({ content }: { content: Page['content'] }) {
  const id = useId()
  const [period, setPeriod] = useState('Monat')
  const [name, setName] = useState('Meine Übersicht')
  const [draft, setDraft] = useState(name)
  const [message, setMessage] = useState('')
  const [filterMessage, setFilterMessage] = useState('')
  const [ready, setReady] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [saved, setSaved] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const blocks = content ?? []
  if (!blocks.some(b => b.blockName === 'interaction-choice')) return <Content blocks={blocks}/>
  function copy(key: string, rest = false) {
    const block = blocks.find(b => b.blockName === key)
    if (block?.blockType !== 'text') return null
    const children = rest ? block.body.root.children.slice(2) : block.body.root.children.slice(0, 2)
    return <RichText data={{ ...block.body, root: { ...block.body.root, children } }}/>
  }
  const anchor = (key: string) => { const b = blocks.find(b => b.blockName === key); return b ? blockAnchor(b) : undefined }
  function close(save: boolean) {
    if (save && !draft.trim()) return
    if (save) setName(draft.trim())
    setMessage(save ? 'Name übernommen.' : 'Abgebrochen. Der bisherige Name bleibt erhalten.')
    dialog.current?.close()
  }
  return <div className="interaction-page">
    <section id={anchor('interaction-recognition')}>
      {copy('interaction-recognition')}
      <div className="ix-recognition">
        <div><span className="ix-caption">Im Lesetext</span><p>Lies die <a className="ix-text-link" href="#interaktion-uebersicht">Zusammenfassung</a>, bevor du fortfährst.</p><small>Unterstreichung trennt Link und Lesetext.</small></div>
        <div><span className="ix-caption">Als Aktion</span><button type="button" className="ix-primary" onClick={()=>setSaved(true)}>Änderung speichern</button><small role="status">{saved?'Beispieländerung gespeichert.':'Fläche und Tätigkeitswort machen die Aktion erkennbar.'}</small></div>
        <div><label htmlFor={`${id}-subject`}>Betreff</label><input id={`${id}-subject`} className="ix-text-input" placeholder="Zum Beispiel: Rückfrage"/><small>Kontur zeigt den bearbeitbaren Bereich.</small></div>
      </div>
      {copy('interaction-recognition',true)}
    </section>
    <section id={anchor('interaction-states')}>{copy('interaction-states')}<StateComparison/><details className="ix-details"><summary>Zusammenspiel der Zustände</summary>{copy('interaction-states',true)}</details></section>
    <section id={anchor('interaction-ring')}>
      {copy('interaction-ring')}
      <div className="ix-ring-comparison" aria-label="Fest dargestellte Fokusringe">
        <figure><div><span className="ix-ring-probe">Weiter</span></div><figcaption>Abstand zur Kontur · helle Fläche</figcaption></figure>
        <figure><div><span className="ix-ring-probe">Weiter</span></div><figcaption>Zwei Farben · dunkle Fläche</figcaption></figure>
      </div>
      <p className="ix-caption">Statische Detailansichten. Den tatsächlichen Fokus kannst du direkt darunter mit Tab ausprobieren.</p>
      {copy('interaction-ring',true)}
    </section>
    <section id={anchor('interaction-flying')}>{copy('interaction-flying')}<FocusMovement/>{copy('interaction-flying',true)}</section>
    <details className="ix-details ix-behavior"><summary>Verhalten vertiefen: Link, Auswahl und Schliessen</summary>
    <section id={anchor('interaction-choice')}>
      {copy('interaction-choice')}
      <div className="ix-comparison">
        <figure><figcaption><strong>Ziel öffnen</strong><span>Gleiche Adresse, andere Gewichtung</span></figcaption>
          <a href="#interaktion-uebersicht">Zur Übersicht</a>
          <a className="ix-primary" href="#interaktion-uebersicht">Zur Übersicht <span aria-hidden="true">→</span></a>
          <small>Link · auch in einem neuen Tab erreichbar</small>
        </figure>
        <figure><figcaption><strong>Aktion auslösen</strong><span>Die aktuelle Auswahl ändern</span></figcaption>
          <button type="button" className="ix-outline" onClick={() => { setPeriod('Monat'); setFilterMessage('Zurückgesetzt: Monat ausgewählt.') }}>Filter zurücksetzen</button>
          <small>Button · setzt den Zeitraum unten zurück</small>
          <small role="status">{filterMessage}</small>
        </figure>
      </div>
      <details className="ix-details"><summary>Grenzfälle bei der Auswahl</summary>{copy('interaction-choice', true)}</details>
    </section>
    <section id={anchor('interaction-focus')}>
      {copy('interaction-focus')}
      <div className="ix-example" id="interaktion-uebersicht" tabIndex={-1}>
        <h3>Deine Übersicht</h3>
        <fieldset><legend>Zeitraum</legend><div className="ix-options">{['Monat', 'Quartal', 'Jahr'].map(value => <label key={value}>
          <input type="radio" name={`${id}-period`} value={value} checked={period === value} onChange={() => setPeriod(value)}/>{value}
        </label>)}</div></fieldset>
        <p className="ix-caption">Ausgewählt: <strong>{period}</strong>. Mit Tab weitergehen: Die Auswahl bleibt.</p>
      </div>
      {copy('interaction-focus', true)}
      <div className="ix-keys"><span><kbd>Tab</kbd> Weiter zum nächsten Bedienelement</span><span><kbd>Enter</kbd> Link öffnen</span><span><kbd>Enter</kbd> / <kbd>Leertaste</kbd> Button auslösen</span></div>
    </section>
    <section id={anchor('interaction-close')}>
      {copy('interaction-close')}
      <div className="ix-example ix-edit"><div><span className="ix-caption">Gespeicherter Name</span><strong>{name}</strong></div>
        <button type="button" className="ix-outline" ref={opener} onClick={() => { setDraft(name); dialog.current?.showModal(); input.current?.focus() }}>Name bearbeiten</button>
      </div>
      <p className="ix-caption" role="status">{message || 'Nur dieses Beispiel ändert sich. Es werden keine Daten übertragen.'}</p>
      <details className="ix-details"><summary>Fokus, Escape und Textcursor im Beispiel</summary>{copy('interaction-close', true)}</details>
      <dialog ref={dialog} className="ix-dialog" aria-labelledby={`${id}-dialog-title`} onCancel={event => { event.preventDefault(); close(false) }} onClose={() => opener.current?.focus({ preventScroll: true })}>
        <form onSubmit={event => { event.preventDefault(); close(true) }}>
          <h2 id={`${id}-dialog-title`}>Name bearbeiten</h2>
          <label htmlFor={`${id}-name`}>Name der Übersicht</label>
          <input id={`${id}-name`} ref={input} required maxLength={60} value={draft} onChange={event => setDraft(event.target.value)} aria-describedby={`${id}-hint`}/>
          <p id={`${id}-hint`}>Escape und Abbrechen erhalten den bisherigen Namen.</p>
          <div className="ix-dialog-actions"><button type="button" className="ix-outline" onClick={() => close(false)}>Abbrechen</button><button className="ix-primary" disabled={!draft.trim()} type="submit">Übernehmen</button></div>
          {!draft.trim() && <p>Gib einen Namen ein, um ihn zu übernehmen.</p>}
        </form>
      </dialog>
    </section>
    </details>
    <section id={anchor('interaction-availability')}>{copy('interaction-availability')}
      <div className="ix-example"><label className="ix-ready"><input type="checkbox" checked={ready} onChange={e=>{setReady(e.target.checked);setConfirmed(false)}}/>Angaben für dieses Beispiel vollständig</label><div className="ix-disabled-demo"><button className="ix-primary" type="button" disabled={!ready} aria-describedby={`${id}-unavailable`} onClick={()=>setConfirmed(true)}>Angaben bestätigen</button><span id={`${id}-unavailable`} role="status">{confirmed?'Beispielangaben bestätigt.':ready?'Bereit zum Bestätigen.':'Vervollständige zuerst die Angaben.'}</span></div></div>
      {copy('interaction-availability', true)}</section>
    <details className="ix-details" id={anchor('interaction-scope')}><summary>Quellen und Geltungsbereich</summary>
      {copy('interaction-scope')}{copy('interaction-scope', true)}
      <Content blocks={blocks.filter(b => b.blockName === 'interaction-sources')}/>
    </details>
    <div className="ix-related"><Content blocks={blocks.filter(b => b.blockName === 'interaction-related')}/></div>
    <Content blocks={blocks.filter(b => !['interaction-recognition','interaction-states','interaction-ring','interaction-flying','interaction-choice','interaction-focus','interaction-close','interaction-availability','interaction-scope','interaction-sources','interaction-related'].includes(b.blockName ?? ''))}/>
  </div>
}
