import { useState, useEffect, useRef } from 'react'
import * as U from '../.bound'
import { useFocusOnCommit, B, Feedback } from './common'
import { ink } from './chart-frame'

function focus(id) {
  requestAnimationFrame(() => document.getElementById(id)?.focus())
}
function Pair({ title, shape, busy, children }) {
  return (
    <figure className="pt-pair">
      <figcaption>{title}</figcaption>
      <div className="pt-compare">
        <div>
          <small>Beim Abruf · {shape}</small>
          <div aria-hidden="true">{busy}</div>
        </div>
        <div>
          <small>Nach der Antwort</small>
          <div>{children}</div>
        </div>
      </div>
    </figure>
  )
}
export function Loading() {
  return (
    <>
      <Pair
        title="Kontakt"
        shape="Kreis und Zeile"
        busy={
          <div className="pt-who">
            <U.Skeleton className="pt-face" />
            <U.Skeleton className="pt-line" />
          </div>
        }
      >
        <div className="pt-who">
          <U.Avatar>
            <U.AvatarFallback aria-hidden>AB</U.AvatarFallback>
          </U.Avatar>
          <span>Alex Beispiel</span>
        </div>
      </Pair>
      <Pair
        title="Dauer"
        shape="Zwei Textzeilen"
        busy={
          <div className="pt-text">
            <U.Skeleton className="pt-line" />
            <U.Skeleton className="pt-line pt-short" />
          </div>
        }
      >
        <p className="pt-copy">Antwort in zwei Arbeitstagen.</p>
      </Pair>
      <Pair title="Standort" shape="Bildfläche" busy={<U.Skeleton className="pt-image" />}>
        <svg
          className="pt-image"
          viewBox="0 0 240 120"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Hügel über dem See"
        >
          <rect width="240" height="120" fill={ink.pale} />
          <circle cx="175" cy="30" r="14" fill="white" />
          <path d="M0 88L65 28L132 87L180 57L240 90V120H0Z" fill={ink.mid} />
          <path d="M0 95L72 69L135 98L204 78L240 80V120H0Z" fill={ink.blue} />
          <path d="M0 99H240V120H0Z" fill={ink.navy} />
        </svg>
      </Pair>
      <Pair title="Anfragen je Team" shape="Diagrammfläche" busy={<U.Skeleton className="pt-bars" />}>
        <div className="pt-bars">
          {[
            ['Nord', 12],
            ['Süd', 8],
          ].map(([name, n]) => (
            <div key={name}>
              <span>{name}</span>
              <b style={{ background: ink.blue, width: (n / 12) * 100 + '%' }} />
              <span>{n}</span>
            </div>
          ))}
        </div>
      </Pair>
    </>
  )
}

const idle = 'Bericht.pdf ist ausgewählt.'
export function Upload() {
  const afterRender = useFocusOnCommit()
  const [state, set] = useState('idle'),
    [value, progress] = useState(0)
  const [note, tell] = useState(idle)
  const active = state === 'checking' || state === 'sending'
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  function start() {
    if (active) return
    set('checking')
    tell('Die Dateigrösse wird ermittelt.')
    progress(0)
    function send(step) {
      set('sending')
      progress(step)
      if (step === 0) tell('Übertragung begonnen · 20 MB insgesamt.')
      if (step === 10) tell('Die Hälfte ist übertragen.')
      if (step === 20) {
        if (document.activeElement?.id === 'stop-transfer') afterRender('transfer')
        set('done')
        tell('Bericht.pdf vollständig übertragen.')
        return
      }
      timer.current = setTimeout(() => send(step + 2), 420)
    }
    timer.current = setTimeout(() => send(0), 1450)
  }
  function stop() {
    if (!active) return
    clearTimeout(timer.current)
    set('cancelled')
    tell('Übertragung abgebrochen. Die Datei bleibt ausgewählt. Ein neuer Versuch beginnt bei null.')
    focus('transfer')
  }
  return (
    <section className="stack pt-transfer">
      <h2>Bericht.pdf hochladen</h2>
      <small>Simulation mit einer Beispieldatei. Es werden keine Daten übertragen.</small>
      <div className="pt-progress">
        {active ? (
          <U.Progress
            value={state === 'checking' ? null : value * 5}
            getAriaValueText={() =>
              state === 'checking' ? 'Gesamtgrösse noch unbekannt' : value + ' von 20 MB übertragen'
            }
          >
            <U.ProgressLabel>
              {state === 'checking' ? 'Dateigrösse wird ermittelt' : 'Übertragung'}
            </U.ProgressLabel>
            {state !== 'checking' && (
              <U.ProgressValue>{() => value + ' von 20 MB · ' + value * 5 + ' %'}</U.ProgressValue>
            )}
          </U.Progress>
        ) : (
          <p>
            {state === 'done'
              ? '20 von 20 MB · 100 %'
              : state === 'cancelled'
                ? 'Abgebrochen · keine Datei gespeichert'
                : 'Bereit zur Übertragung'}
          </p>
        )}
      </div>
      <div role="status" aria-atomic="true">
        {note}
      </div>
      <div className="line">
        {state === 'done' ? (
          <B
            id="transfer"
            onClick={() => {
              set('idle')
              tell(idle)
              progress(0)
              focus('transfer')
            }}
          >
            Übertragung zurücksetzen
          </B>
        ) : (
          <B id="transfer" primary aria-busy={active} aria-disabled={active} onClick={start}>
            {state === 'cancelled' ? 'Erneut starten' : 'Übertragung starten'}
          </B>
        )}
        {active && (
          <B id="stop-transfer" onClick={stop}>
            Abbrechen
          </B>
        )}
      </div>
    </section>
  )
}

export function ServiceDay() {
  const [title, edit] = useState('Termin am Mittwoch klären'),
    [confirmed, save] = useState('')
  const [failure, fail] = useState(false),
    [notices, say] = useState({}),
    [running, toggle] = useState({})
  const [count, set] = useState(21),
    [more, append] = useState(false),
    [returned, resume] = useState(false)
  const timers = useRef({})
  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), [])
  const global = !!running.reconnect
  function locked(kind) {
    return global || !!running[kind] || (kind === 'reconnect' && Object.values(running).some(Boolean))
  }
  function run(kind) {
    if (locked(kind)) return
    toggle((r) => ({ ...r, [kind]: true }))
    const label = {
      refresh: 'Anzahl wird aktualisiert …',
      more: 'Weitere Anfragen werden geladen …',
      note: 'Notiz wird gespeichert …',
      reconnect: 'Die Verbindung wird neu aufgebaut …',
    }
    function notify(value) {
      say((all) => ({ ...all, [kind]: value }))
    }
    notify(label[kind])
    timers.current[kind] = setTimeout(() => {
      toggle((r) => ({ ...r, [kind]: false }))
      if (kind === 'note') {
        if (!failure && !confirmed) {
          fail(true)
          notify(
            'Speichern fehlgeschlagen. Die Notiz «' +
              title +
              '» wurde nicht angenommen. Prüfe den aktuellen Text vor dem nächsten Versuch.',
          )
        } else {
          fail(false)
          save(title)
          notify('Notiz gespeichert · ' + title)
        }
      }
      if (kind === 'refresh') {
        set(24)
        notify('24 Anfragen · Stand 10.15 Uhr')
      }
      if (kind === 'more') {
        append(true)
        notify('Zwei weitere Anfragen geladen.')
      }
      if (kind === 'reconnect') {
        resume(true)
        notify('Verbindung wiederhergestellt. Die Notiz ist erhalten.')
      }
    }, 1400)
  }
  function action(key, label, off = false) {
    return (
      <B
        aria-disabled={!!(locked(key) || off)}
        onClick={() => {
          if (!off) run(key)
        }}
      >
        <span className="pt-indicator">{running[key] && <U.Spinner aria-hidden />}</span>
        {label}
      </B>
    )
  }
  return (
    <>
      <h2>Servicebüro</h2>
      <small>Lokale Übung. Die Notiz bleibt nur bis zum Neuladen erhalten.</small>
      <div role="status" className="pt-status">
        {notices.reconnect || 'Die Notiz bleibt beim Nachladen bearbeitbar.'}
      </div>
      <div className="stack" inert={global || undefined} aria-busy={global}>
        <div className="stack">
          <U.Label htmlFor="service-note">Notiz</U.Label>
          <U.Input id="service-note" value={title} onChange={(e) => edit(e.target.value)} />
          <div className="line">
            {action(
              'note',
              failure ? 'Speichern erneut versuchen' : 'Notiz speichern',
              !title.trim() || title === confirmed,
            )}
            {confirmed && title !== confirmed && <small>Neue Änderung noch offen</small>}
          </div>
          <div role="status">{notices.note}</div>
        </div>
        <U.Separator />
        <section className="stack">
          <h3>{count} offene Anfragen</h3>
          <div className="line">
            <span>Stand {count === 21 ? '10.00' : '10.15'} Uhr</span>
            {action('refresh', 'Aktualisieren', count === 24)}
          </div>
          <div role="status">{notices.refresh}</div>
          <p>Letzte Anfragen</p>
          <ul className="ly-lines" aria-busy={!!running.more}>
            {[
              'Auskunft zur Rechnung',
              'Termin verschieben',
              ...(more ? ['Neue Lieferadresse', 'Öffnungszeiten'] : []),
            ].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div>{action('more', more ? 'Ausschnitt vollständig' : 'Weitere zwei laden', more)}</div>
          <div role="status">{notices.more}</div>
        </section>
      </div>
      <U.Separator />
      <div>{action('reconnect', returned ? 'Verbindung erneuern' : 'Arbeitsbereich neu verbinden')}</div>
    </>
  )
}
