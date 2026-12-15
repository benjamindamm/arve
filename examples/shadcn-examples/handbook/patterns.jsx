import { useEffect, useRef, useState } from 'react'
import * as U from '../.bound'
import { addressError } from './address'
import { useFocusOnCommit, B, Check, Feedback, Samples, Sample } from './common'
import { ProjectPilot, Leave, PilotName, errorFor } from './projects'
import { Loading, Upload, ServiceDay } from './progress'
import './layouts.css'
import './patterns.css'

function go(id) {
  requestAnimationFrame(() => document.getElementById(id)?.focus())
}
function message(key, s, field) {
  const value = s.trim()
  if (key === 'person') return value ? '' : 'Gib deinen Namen ein.'
  return (
    addressError(value) ||
    (field.validity.valid ? '' : 'Prüfe die E-Mail-Adresse, zum Beispiel alex@example.org.')
  )
}
const formFields = [
  ['person', 'Name', 'Zum Beispiel Alex Meier'],
  ['email', 'E-Mail-Adresse', 'Zum Beispiel alex@example.org'],
]
function Inquiry() {
  const afterRender = useFocusOnCommit()
  const [entry, write] = useState({ person: '', email: '', note: '' })
  const [errors, set] = useState({}),
    [phase, step] = useState('edit')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const waiting = phase === 'waiting'
  const invalid = formFields.filter(([k]) => errors[k])
  function submit(e) {
    e.preventDefault()
    if (waiting) return
    const issues = Object.fromEntries(
      formFields.map(([k]) => [k, message(k, entry[k], e.currentTarget.elements.namedItem(k))]),
    )
    const keys = Object.keys(issues).filter((k) => issues[k])
    set(issues)
    if (keys.length) {
      go(keys.length === 1 ? keys[0] : 'fix')
      return
    }
    write({ ...entry, person: entry.person.trim(), email: entry.email.trim() })
    step('waiting')
    go('sending')
    timer.current = setTimeout(() => {
      step('done')
      if (document.activeElement?.closest('form')) afterRender('received')
    }, 750)
  }
  if (phase === 'done')
    return (
      <>
        <h2 id="received" tabIndex={-1}>
          Deine Anfrage ist eingegangen.
        </h2>
        <p>{entry.person} · Anfrage 42</p>
        <p>Beispiel für die Bestätigung · Antwort an {entry.email} innerhalb von zwei Arbeitstagen.</p>
        <small>Lokale Probe. Es wurde keine E-Mail verschickt.</small>
        <div>
          <B
            onClick={() => {
              step('edit')
              write({ person: '', email: '', note: '' })
              go('person')
            }}
          >
            Neue Anfrage
          </B>
        </div>
      </>
    )
  return (
    <form className="stack pt-form" noValidate onSubmit={submit}>
      <h2>Kontaktanfrage</h2>
      <p>Lokale Übung mit Beispieldaten. Es wird keine E-Mail verschickt.</p>
      {invalid.length > 1 && (
        <U.Alert>
          <h3 id="fix" tabIndex={-1}>
            Prüfe zwei Angaben
          </h3>
          <ul>
            {invalid.map(([k]) => (
              <li key={k}>
                <a
                  href={'#' + k}
                  onClick={(e) => {
                    e.preventDefault()
                    go(k)
                  }}
                >
                  {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </U.Alert>
      )}
      {formFields.map(([key, label, hint]) => (
        <div key={key} className="stack pt-field">
          <U.Label htmlFor={key}>{label} (erforderlich)</U.Label>
          <U.Input
            required
            id={key}
            value={entry[key]}
            readOnly={waiting}
            autoComplete="off"
            type={key === 'person' ? 'text' : 'email'}
            aria-invalid={!!errors[key]}
            aria-describedby={key + '-hint' + (errors[key] ? ' ' + key + '-issue' : '')}
            onChange={(e) => write({ ...entry, [key]: e.target.value })}
            onBlur={(e) => {
              if (errors[key] && !e.relatedTarget?.closest('button,a'))
                set((prev) => ({ ...prev, [key]: message(key, entry[key], e.target) }))
            }}
          />
          <small id={key + '-hint'}>{hint}</small>
          {errors[key] && <U.FieldError id={key + '-issue'}>{errors[key]}</U.FieldError>}
        </div>
      ))}
      <div className="stack pt-field">
        <U.Label htmlFor="comment">Nachricht (freiwillig)</U.Label>
        <U.Textarea
          id="comment"
          rows={2}
          value={entry.note}
          readOnly={waiting}
          onChange={(e) => write({ ...entry, note: e.target.value })}
        />
      </div>
      <div id="sending" role="status" tabIndex={-1}>
        {waiting ? 'Die Anfrage wird übermittelt …' : ''}
      </div>
      <div>
        <B type="submit" primary disabled={waiting}>
          Anfrage senden
        </B>
      </div>
    </form>
  )
}

const applications = [
  'Einladung vorbereiten',
  'Gästeliste ergänzen',
  'Schlüssel abholen',
  'Sitzplätze zählen',
  'Raum buchen',
  'Eingang prüfen',
  'Aushang drucken',
  'Redaktion informieren',
  'Tische holen',
  'Weg markieren',
  'Anmeldungen prüfen',
].map((label, i) => ({ label, late: [1, 7].includes(i) }))
function Paged() {
  const [page, select] = useState(4),
    [only, limit] = useState(false),
    [previous, remember] = useState(null)
  const filtered = applications.filter((x) => !only || x.late),
    count = filtered.length,
    last = Math.ceil(count / 3)
  const start = 3 * (page - 1),
    end = Math.min(start + 3, count)
  const data = filtered.slice(start, end)
  function apply(v) {
    remember(only ? null : page)
    select(1)
    limit(v)
  }
  function navigate(n) {
    select(n)
    go('results')
  }
  return (
    <>
      <h2>Aufgaben für das Fest</h2>
      <Check checked={only} set={apply}>
        Nur überfällige Aufgaben
      </Check>
      <div role="status">
        <h3 id="results" tabIndex={-1}>
          Seite {page} von {last} · {start + 1}–{end} von {count}
        </h3>
      </div>
      <ul className="ly-lines">
        {data.map((r) => (
          <li key={r.label}>
            {r.label}
            {r.late ? ' · überfällig' : ''}
          </li>
        ))}
      </ul>
      {last > 1 && (
        <U.Pagination aria-label="Ergebnisseiten">
          <U.PaginationContent>
            {Array.from({ length: last }, (_, i) => i + 1).map((n) => (
              <U.PaginationItem key={n}>
                <U.PaginationLink
                  aria-label={'Seite ' + n}
                  isActive={page === n}
                  href={'#page-' + n}
                  onClick={(e) => {
                    e.preventDefault()
                    navigate(n)
                  }}
                >
                  {n}
                </U.PaginationLink>
              </U.PaginationItem>
            ))}
          </U.PaginationContent>
        </U.Pagination>
      )}
      {only && previous && (
        <div>
          <B
            onClick={() => {
              limit(false)
              navigate(previous)
              remember(null)
            }}
          >
            Zurück zu allen · Seite {previous}
          </B>
        </div>
      )}
    </>
  )
}
function Refresh() {
  const afterRender = useFocusOnCommit()
  const [phase, change] = useState('stale'),
    [read, show] = useState(false),
    [checked, tell] = useState(false)
  const stale = phase !== 'ready',
    busy = phase === 'working',
    timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  function refresh() {
    if (busy) return
    change('working')
    timer.current = setTimeout(() => {
      change('ready')
      if (document.activeElement?.id === 'try-again') afterRender('current-count')
    }, 1000)
  }
  return (
    <>
      <small>Lokaler Beispielbestand für den Bericht</small>
      <div aria-busy={busy} className="stack">
        <h2 id="current-count" tabIndex={-1}>
          {stale ? 12 : 13} Projekte
        </h2>
        <p>Bestätigt um {stale ? '09.30' : '09.50'} Uhr</p>
      </div>
      <div role="status">
        {busy
          ? 'Der Bestand wird abgerufen …'
          : stale
            ? 'Abruf um 09.45 Uhr fehlgeschlagen.'
            : 'Aktualisiert um 09.50 Uhr. Ein Projekt kam hinzu.'}
      </div>
      <div className="line">
        <B aria-expanded={read} aria-controls="records" onClick={() => show(!read)}>
          {read ? 'Aufteilung schliessen' : 'Aufteilung lesen'}
        </B>
        {stale && (
          <B id="try-again" primary aria-busy={busy} aria-disabled={busy} onClick={refresh}>
            Erneut laden
          </B>
        )}
      </div>
      <p id="records" hidden={!read}>
        {stale ? 8 : 9} aktiv · 4 archiviert
      </p>
      <div>
        <B
          id="approval"
          onClick={() => {
            if (!checked) tell(true)
          }}
          disabled={stale}
          aria-disabled={stale || checked}
          aria-describedby="condition"
        >
          Anzahl bestätigen
        </B>
      </div>
      <p id="condition" role="status">
        {stale
          ? 'Die Bestätigung braucht aktuelle Daten.'
          : checked
            ? '13 Projekte für den Bericht bestätigt.'
            : 'Du kannst jetzt 13 Projekte bestätigen.'}
      </p>
    </>
  )
}
function Missing() {
  const [adding, start] = useState(false),
    [term, search] = useState('Tal')
  const [ask, contact] = useState(false)
  const [project, create] = useState('')
  const [name, change] = useState(''),
    [error, setError] = useState(''),
    [asking, askLeave] = useState(false)
  function discard() {
    start(false)
    askLeave(false)
    change('')
    setError('')
    go('first')
  }
  return (
    <>
      <small>Drei unabhängige Projektbeispiele</small>
      <Samples>
        <Sample label="Erstes Projekt anlegen">
          {project ? (
            <div className="stack">
              <h3 tabIndex={-1} id="created">
                Projekt erstellt
              </h3>
              <p>{project}</p>
            </div>
          ) : (
            <U.Empty className="compact-empty">
              <U.EmptyHeader>
                <U.EmptyTitle>Noch keine Projekte</U.EmptyTitle>
                <U.EmptyDescription>Lege dein erstes Projekt an.</U.EmptyDescription>
              </U.EmptyHeader>
              <U.EmptyContent>
                {adding ? (
                  <form
                    className="stack"
                    noValidate
                    onSubmit={(e) => {
                      e.preventDefault()
                      const issue = errorFor(name)
                      if (issue) {
                        setError(issue)
                        go('first-project')
                        return
                      }
                      create(name.trim())
                      go('created')
                    }}
                  >
                    <PilotName
                      id="first-project"
                      value={name}
                      change={change}
                      issue={error}
                      blur={() => {
                        if (error) setError(errorFor(name))
                      }}
                    />
                    <B type="submit" primary>
                      Projekt anlegen
                    </B>
                    <B
                      type="button"
                      id="new-cancel"
                      onClick={() => {
                        if (name.trim()) askLeave(true)
                        else discard()
                      }}
                    >
                      Abbrechen
                    </B>
                    <Leave
                      open={asking}
                      show={askLeave}
                      keep={() => askLeave(false)}
                      leave={discard}
                      returnId="new-cancel"
                    />
                  </form>
                ) : (
                  <B
                    primary
                    id="first"
                    onClick={() => {
                      start(true)
                      go('first-project')
                    }}
                  >
                    Projekt erstellen
                  </B>
                )}
              </U.EmptyContent>
            </U.Empty>
          )}
        </Sample>
        <Sample label="Suchkriterien ändern">
          <div className="pt-results stack">
            <U.Label htmlFor="filter">Projekte suchen</U.Label>
            <U.Input type="search" value={term} id="filter" onChange={(e) => search(e.target.value)} />
            <Feedback>
              {['Alpen', 'Berg']
                .filter((n) => n.toLocaleLowerCase('de-CH').includes(term.toLocaleLowerCase('de-CH')))
                .join(' · ') || 'Keine Projekte für diese Suche.'}
            </Feedback>
            <div>
              <B
                onClick={() => {
                  search('')
                  go('filter')
                }}
              >
                Suche zurücksetzen
              </B>
            </div>
          </div>
        </Sample>
      </Samples>
      <U.Alert>
        <U.AlertTitle>Leserecht fehlt</U.AlertTitle>
        <U.AlertDescription>
          <p>Die Projektleitung kann dir Zugriff geben.</p>
          {ask ? (
            <p tabIndex={-1} id="office">
              Anlaufstelle · Projektbüro, Zimmer 12, 9 bis 12 Uhr
            </p>
          ) : (
            <B
              onClick={() => {
                contact(true)
                go('office')
              }}
            >
              Kontakt anzeigen
            </B>
          )}
        </U.AlertDescription>
      </U.Alert>
    </>
  )
}

export const patterns = {
  patterns: {
    inquiry: Inquiry,
    projects: () => <ProjectPilot fromSearch />,
    paged: Paged,
    refresh: Refresh,
    missing: Missing,
    loading: Loading,
    transfer: Upload,
    service: ServiceDay,
  },
}
