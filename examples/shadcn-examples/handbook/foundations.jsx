import { useId, useRef, useState } from 'react'
import { Download } from 'lucide-react'
import * as U from '../.bound'
import { addressError } from './address'
import { B, Feedback, Samples, Sample } from './common'
import './foundations.css'

function ContrastField({ dark }) {
  const id = useId(),
    theme = dark ? 'Dunkel' : 'Hell'
  const [v, set] = useState('alex.example.ch')
  const error = addressError(v)
  const valid = !error
  return (
    <section className="fs-theme" data-dark={dark} aria-label={theme}>
      <h2>{theme}</h2>
      <U.Label htmlFor={id}>
        E-Mail-Adresse<span className="sr-only"> · {theme}</span>
      </U.Label>
      <U.Input
        id={id}
        type="email"
        value={v}
        aria-invalid={!valid}
        aria-describedby={id + '-hint'}
        onChange={(e) => set(e.target.value)}
      />
      <p id={id + '-hint'} role="status">
        {valid ? 'Format stimmt.' : v === 'alex.example.ch' ? 'Ersetze den ersten Punkt durch @.' : error}
      </p>
      <span className="fs-chosen">✓ Zustellung per E-Mail</span>
    </section>
  )
}
function Themes() {
  return (
    <Samples>
      <ContrastField dark={false} />
      <ContrastField dark />
    </Samples>
  )
}
function MenuLayers() {
  return (
    <Samples>
      {[false, true].map((dark) => (
        <figure key={String(dark)} className="fs-theme" data-dark={dark}>
          <figcaption>{dark ? 'Dunkel' : 'Hell'}</figcaption>
          <U.Card>
            <strong>Mai</strong>
            <span>3 Dokumente</span>
            <div className="fs-popup">
              <span>Öffnen</span>
              <span>Kopie sichern</span>
            </div>
          </U.Card>
        </figure>
      ))}
    </Samples>
  )
}
const copy =
  'Die Gasse öffnet sich zum Fluss. Am Ufer beginnt der Weg durch den alten Garten. Von der Brücke aus sieht man die Dächer der Stadt und dahinter die ersten Hügel.'
function Measure() {
  return (
    <div className="stack fs-measure">
      {[34, 60].map((n) => (
        <figure key={n}>
          <figcaption>Bis {n} ch · Inter Regular 16/26</figcaption>
          <p
            style={{
              maxWidth: n + 'ch',
              width: n === 34 ? 'min(74%, 34ch)' : '100%',
            }}
          >
            {copy}
          </p>
        </figure>
      ))}
    </div>
  )
}
function Rings() {
  const [count, set] = useState(1)
  const [note, tell] = useState('')
  return (
    <>
      <Samples>
        {['6 px', '10 px', 'Pille', 'Kreis'].map((s, i) => (
          <Sample key={s} label={s}>
            <B
              className="fs-ring"
              size={i === 3 ? 'icon' : 'default'}
              style={{ borderRadius: [6, 10, 999, 999][i] }}
              aria-label={'Export · ' + s}
              onClick={() => tell('Export · ' + s + ' gewählt')}
            >
              {i === 3 ? <Download aria-hidden size={16} /> : 'Export'}
            </B>
          </Sample>
        ))}
      </Samples>
      <div className="between fs-connected">
        <U.ButtonGroup aria-label="Kopien">
          <B
            aria-label="Eine Kopie weniger"
            aria-disabled={count <= 1}
            onClick={() => set(Math.max(1, count - 1))}
          >
            −
          </B>
          <B aria-label="Eine Kopie mehr" onClick={() => set(count + 1)}>
            +
          </B>
        </U.ButtonGroup>
        <span role="status">Kopien · {count}</span>
      </div>
      <Feedback>{note}</Feedback>
    </>
  )
}
function ReturnPath() {
  const [open, change] = useState(false),
    [format, choose] = useState('PDF'),
    [note, tell] = useState('')
  const root = useRef(null),
    field = useRef(null)
  function close() {
    change(false)
    choose('PDF')
  }
  return (
    <>
      <div>
        <U.DropdownMenu>
          <U.DropdownMenuTrigger render={<B />} ref={root}>
            Aktionen
          </U.DropdownMenuTrigger>
          <U.DropdownMenuContent align="start">
            <U.DropdownMenuItem
              onClick={() => {
                tell('')
                change(true)
              }}
            >
              Projekt exportieren
            </U.DropdownMenuItem>
          </U.DropdownMenuContent>
        </U.DropdownMenu>
      </div>
      <U.Dialog
        open={open}
        onOpenChange={(v) => {
          if (!v) close()
        }}
      >
        <U.DialogContent initialFocus={field} finalFocus={root} showCloseButton={false}>
          <U.DialogTitle>Projekt exportieren</U.DialogTitle>
          <U.DialogDescription>Projekt Garten · Mai</U.DialogDescription>
          <U.Label htmlFor="format">Format</U.Label>
          <U.Select value={format} onValueChange={choose}>
            <U.SelectTrigger ref={field} id="format">
              <U.SelectValue />
            </U.SelectTrigger>
            <U.SelectContent>
              {['PDF', 'CSV'].map((x) => (
                <U.SelectItem value={x} key={x}>
                  {x}
                </U.SelectItem>
              ))}
            </U.SelectContent>
          </U.Select>
          <div className="line">
            <B onClick={close}>Abbrechen</B>
            <B
              primary
              onClick={() => {
                tell(format + ' gewählt · Probe ohne Download')
                close()
              }}
            >
              Exportieren
            </B>
          </div>
        </U.DialogContent>
      </U.Dialog>
      <Feedback>{note}</Feedback>
    </>
  )
}
function Travel() {
  const [moved, set] = useState(false)
  return (
    <>
      <div>
        <B aria-expanded={moved} aria-controls="route" onClick={() => set(!moved)}>
          Detail {moved ? 'schliessen' : 'öffnen'}
        </B>
      </div>
      <div className="fs-travel" data-end={moved}>
        {[
          [16, 150],
          [80, 300],
          [80, 0],
        ].map(([width, duration], i) => (
          <figure key={i}>
            <figcaption>{duration ? width + ' px · ' + duration + ' ms' : 'Ohne Bewegung'}</figcaption>
            <div aria-hidden="true" style={{ width: width + 14 }}>
              <span style={{ transitionDuration: duration + 'ms' }} />
            </div>
          </figure>
        ))}
      </div>
      <div id="route" hidden={!moved}>
        Mai · 3 Dokumente
      </div>
    </>
  )
}
export const foundations = {
  foundations: {
    finish: Finish,
    titles: Headlines,
    theme: Themes,
    layers: MenuLayers,
    measure: Measure,
    rings: Rings,
    export: ReturnPath,
    travel: Travel,
    access: Access,
    availability: Availability,
    contact: Contact,
  },
}

function Availability() {
  const id = useId()
  const [ready, set] = useState(false)
  const [done, confirm] = useState(false)
  return (
    <div className="stack">
      <U.Label className="tap-row">
        <U.Checkbox
          checked={ready}
          onCheckedChange={(v) => {
            set(v)
            confirm(false)
          }}
        />
        Angaben vollständig
      </U.Label>
      <div className="line">
        <B
          primary
          disabled={!ready}
          aria-disabled={done || undefined}
          aria-describedby={id}
          onClick={() => {
            if (ready && !done) confirm(true)
          }}
        >
          Angaben bestätigen
        </B>
        <span id={id} role="status">
          {done
            ? 'Angaben bestätigt.'
            : ready
              ? 'Bereit zum Bestätigen.'
              : 'Vervollständige zuerst die Angaben.'}
        </span>
      </div>
    </div>
  )
}

function Access() {
  const [value, pick] = useState('Wöchentlich')
  const [saved, send] = useState('Wöchentlich')
  const [notice, tell] = useState('')
  function jump(id) {
    return (e) => {
      e.preventDefault()
      document.getElementById(id)?.focus()
    }
  }
  return (
    <>
      <a href="#delivery" onClick={jump('delivery')} className="fs-skip">
        Zum Hauptinhalt
      </a>
      <nav className="line" aria-label="Einstellungen">
        <a href="#delivery" onClick={jump('delivery')}>
          Zustellung
        </a>
        <a href="#summary" onClick={jump('summary')}>
          Übersicht
        </a>
      </nav>
      <section aria-labelledby="delivery" className="stack">
        <h2 tabIndex={-1} id="delivery">
          Wie oft senden?
        </h2>
        <U.RadioGroup
          aria-labelledby="delivery"
          value={value}
          onValueChange={(v) => {
            pick(v)
            tell('')
          }}
        >
          {['Täglich', 'Wöchentlich', 'Monatlich'].map((t) => (
            <U.Label key={t} className="tap-row">
              <U.RadioGroupItem value={t} />
              {t}
            </U.Label>
          ))}
        </U.RadioGroup>
        <div>
          <B
            primary
            onClick={() => {
              send(value)
              tell('Gespeichert · ' + value)
            }}
          >
            Übernehmen
          </B>
        </div>
        <Feedback>{notice}</Feedback>
      </section>
      <section aria-labelledby="summary">
        <h2 id="summary" tabIndex={-1}>
          Übersicht
        </h2>
        <p>Versand · {saved}</p>
        <a href="#delivery" onClick={jump('delivery')}>
          Rhythmus ändern
        </a>
      </section>
    </>
  )
}

function Contact() {
  const [open, show] = useState(false)
  return (
    <>
      <div className="between">
        <h2>Alex Beispiel</h2>
        <B aria-expanded={open} aria-controls="contacts" onClick={() => show(!open)}>
          Details {open ? 'schliessen' : 'öffnen'}
        </B>
      </div>
      <div id="contacts" hidden={!open}>
        <Samples>
          {[false, true].map((long) => (
            <Sample key={String(long)} label={long ? 'Mit zusätzlichem Hinweis' : 'Nur Kontaktdaten'}>
              <div className="fs-contact">
                <dl>
                  <dt>E-Mail</dt>
                  <dd>alex@example.org</dd>
                  <dt>Telefon</dt>
                  <dd>044 123 45 67</dd>
                </dl>
                {long && <p>Bei Rückfragen per E-Mail erreichst du Alex auch ausserhalb der Sprechzeiten.</p>}
              </div>
            </Sample>
          ))}
        </Samples>
      </div>
    </>
  )
}
function SaveAction({ dark }) {
  const [saved, mark] = useState(false)
  const mode = dark ? 'Dunkel' : 'Hell'
  return (
    <article className="fs-theme fs-save" aria-label={mode} data-dark={dark}>
      <h2>{mode}</h2>
      <div>
        <B primary onClick={() => mark(true)} aria-label={'Bericht speichern · ' + mode}>
          Bericht speichern
        </B>
      </div>
      <Feedback>{saved ? '✓ Bericht gespeichert' : 'Entwurf'}</Feedback>
    </article>
  )
}
function Finish() {
  return (
    <Samples>
      <SaveAction dark={false} />
      <SaveAction dark />
    </Samples>
  )
}
function Headlines() {
  return (
    <div className="stack fs-headings">
      {['Verfügbare Breite · 32/40', 'Enger · 32/40', 'Enger · 24/32'].map((label, i) => (
        <section key={label} aria-label={label}>
          <small>{label}</small>
          <article data-narrow={i > 0} data-small={i === 2}>
            <h1>Aus&shy;ga&shy;ben für das neue Quar&shy;tier</h1>
            <h2>Stand im Mai</h2>
          </article>
        </section>
      ))}
    </div>
  )
}
