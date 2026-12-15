import { useEffect, useRef, useState } from 'react'
import * as U from '../.bound'
import { useFocusOnCommit, B, Feedback, Sample, Samples } from './common'
import './projects.css'

const segmenter = new Intl.Segmenter('de-CH', { granularity: 'grapheme' })
const initial = [
  { id: 'P-101', name: 'Alpen', state: 'Aktiv' },
  { id: 'P-102', name: 'Alpen Archiv', state: 'Archiviert' },
  { id: 'P-103', name: 'Berg', state: 'Aktiv' },
]
export function errorFor(name) {
  const value = name.trim()
  if (!value) return 'Einen Projektnamen eingeben.'
  let count = 0
  for (const _ of segmenter.segment(value))
    if (++count > 80) return 'Den Projektnamen auf höchstens 80 Zeichen kürzen.'
  return ''
}
function go(id) {
  requestAnimationFrame(() => document.getElementById(id)?.focus())
}
const text = (str) => str.toLocaleLowerCase('de-CH')
function matches(items, q, status) {
  const term = text(q)
  return items
    .filter(
      (p) =>
        (status === 'Alle' || status === p.state) &&
        (text(p.name).includes(term) || text(p.id).includes(term)),
    )
    .sort((a, b) => a.name.localeCompare(b.name, 'de-CH') || a.id.localeCompare(b.id, 'de-CH'))
}
export function Leave({ open, show, lost, keep, leave, returnId }) {
  const first = useRef(null)
  return (
    <U.AlertDialog open={open} onOpenChange={show}>
      <U.AlertDialogContent
        initialFocus={first}
        finalFocus={() =>
          document.getElementById(returnId ?? 'pilot-cancel') ??
          document.getElementById('pilot-title') ??
          document.getElementById('pilot-count')
        }
      >
        <U.AlertDialogTitle>
          {lost ? 'Trotz fehlender Bestätigung gehen?' : 'Ungespeicherte Änderungen verwerfen?'}
        </U.AlertDialogTitle>
        <U.AlertDialogDescription>
          {lost
            ? 'Die Anfrage kann noch laufen. Beim Zurückkehren muss das Ergebnis geklärt werden.'
            : 'Die ungespeicherten Angaben gehen verloren.'}
        </U.AlertDialogDescription>
        <div className="line">
          <B ref={first} onClick={keep}>
            {lost ? 'Auf Seite bleiben' : 'Weiterbearbeiten'}
          </B>
          <B variant={lost ? 'outline' : 'destructive'} onClick={leave}>
            {lost ? 'Seite verlassen' : 'Verwerfen'}
          </B>
        </div>
      </U.AlertDialogContent>
    </U.AlertDialog>
  )
}
export function PilotName({ id, value, change, issue, blur }) {
  // Revalidation on blur must not move a button between pointerdown and click.
  const [reserve, keepSpace] = useState(false)
  useEffect(() => {
    if (issue) keepSpace(true)
  }, [issue])
  return (
    <div className="stack ly-field">
      <U.Label htmlFor={id}>Projektname (erforderlich)</U.Label>
      <U.Input
        id={id}
        value={value}
        required
        aria-invalid={!!issue}
        aria-describedby={id + '-help' + (issue ? ' ' + id + '-error' : '')}
        onChange={(e) => change(e.target.value)}
        onBlur={blur}
      />
      <small id={id + '-help'}>1 bis 80 Zeichen. Leerzeichen am Anfang und Ende werden entfernt.</small>
      {(issue || reserve) && (
        <div className="ly-issue">
          <span aria-hidden="true">Den Projektnamen auf höchstens 80 Zeichen kürzen.</span>
          {issue && <U.FieldError id={id + '-error'}>{issue}</U.FieldError>}
        </div>
      )}
    </div>
  )
}
function ExampleField({ invalid }) {
  const id = invalid ? 'empty-name' : 'filled-name'
  const [value, write] = useState(invalid ? '' : 'Alpen'),
    [error, setError] = useState(invalid ? errorFor('') : '')
  const [message, tell] = useState('')
  function validate() {
    const issue = errorFor(value)
    setError(issue)
    if (issue) go(id)
    else tell('Gültiger Name · ' + value.trim())
  }
  return (
    <Sample label={invalid ? 'Nach leerer Eingabe' : 'Vorausgefüllt'}>
      <form
        className="stack"
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          validate()
        }}
      >
        <PilotName
          id={id}
          value={value}
          issue={error}
          change={(v) => {
            write(v)
            tell('')
          }}
          blur={() => {
            if (error) setError(errorFor(value))
          }}
        />
        <div>
          <B type="submit">Namen prüfen</B>
        </div>
        <Feedback>{message}</Feedback>
      </form>
    </Sample>
  )
}
function Fields() {
  return (
    <Samples wide>
      <ExampleField />
      <ExampleField invalid />
    </Samples>
  )
}
function Unknown() {
  const [warn, ask] = useState(false),
    [away, set] = useState(false)
  if (away)
    return (
      <>
        <h2 tabIndex={-1} id="pilot-title">
          Projekte
        </h2>
        <p>Die Anfrage für P-101 ist offen.</p>
        <div>
          <B
            onClick={() => {
              set(false)
              go('unfinished')
            }}
          >
            Zur Anfrage
          </B>
        </div>
      </>
    )
  return (
    <>
      <h2 id="unfinished" tabIndex={-1}>
        Bestätigung steht aus
      </h2>
      <p>P-101 · zuletzt bestätigt «Alpen»</p>
      <U.Alert>
        <U.AlertTitle>Es ist noch unklar, ob die Änderungen gespeichert wurden.</U.AlertTitle>
        <U.AlertDescription>
          <p>Anfrage 42 · «Alpen Nord»</p>
          <p>
            Die Statusabfrage ist noch nicht verfügbar. Bewahre die Nummer auf und sende den Namen nicht noch
            einmal.
          </p>
        </U.AlertDescription>
      </U.Alert>
      <div>
        <B id="pilot-cancel" onClick={() => ask(true)}>
          Zurück zu Projekten
        </B>
      </div>
      <Leave
        open={warn}
        show={ask}
        keep={() => ask(false)}
        lost
        leave={() => {
          ask(false)
          set(true)
          go('pilot-title')
        }}
      />
    </>
  )
}
export function ProjectPilot({ fromSearch = false }) {
  const [items, update] = useState(initial)
  const [current, pick] = useState(initial[0])
  const [q, search] = useState(fromSearch ? '' : 'Alpen'),
    [status, filter] = useState(fromSearch ? 'Alle' : 'Aktiv')
  const [screen, show] = useState(fromSearch ? 'list' : 'detail')
  const [value, edit] = useState(''),
    [error, setError] = useState(''),
    [message, tell] = useState('')
  const [confirm, ask] = useState(false),
    [waiting, wait] = useState(false)
  const [previous, mark] = useState(null),
    [bookmark, remember] = useState(null)
  const saveTimer = useRef(0)
  const afterRender = useFocusOnCommit()
  useEffect(() => () => clearTimeout(saveTimer.current), [])
  const create = screen === 'create',
    baseline = create ? '' : current.name
  const results = matches(items, q, status)
  const last = results.find((i) => i.id === previous?.id)
  function clear() {
    mark(null)
    tell('')
  }
  function move(where, project = current, restore = true) {
    show(where)
    tell('')
    setError('')
    pick(project)
    ask(false)
    if (where === 'list') {
      const prev = create ? null : project
      mark(prev)
      afterRender(prev && results.some((i) => i.id === prev.id) ? prev.id : 'pilot-count')
    } else {
      if (where === 'edit' || where === 'create') edit(where === 'edit' ? project.name : '')
      if (restore) afterRender('pilot-title')
    }
  }
  function leave() {
    if (value.trim() !== baseline) ask(true)
    else move(create ? 'list' : 'detail')
  }
  function save(e) {
    e.preventDefault()
    if (waiting) return
    const issue = errorFor(value)
    setError(issue)
    tell('')
    if (issue) {
      go('pilot-name')
      return
    }
    const name = value.trim()
    if (!create && name === baseline) {
      tell('Keine Änderungen zu speichern.')
      return
    }
    wait(true)
    tell(create ? 'Projekt wird erstellt …' : 'Änderungen werden gespeichert …')
    go('pilot-progress')
    saveTimer.current = setTimeout(() => {
      const item = create ? { id: 'P-' + (101 + items.length), name, state: 'Aktiv' } : { ...current, name }
      update(create ? [...items, item] : items.map((p) => (p.id === item.id ? item : p)))
      wait(false)
      move('detail', item, !!document.activeElement?.closest('form'))
      tell(create ? 'Projekt erstellt' : 'Änderungen gespeichert')
    }, 700)
  }
  if (screen === 'list')
    return (
      <>
        <h2>Projekte</h2>
        <div className="ly-filters">
          <div>
            <U.Label htmlFor="project-query">Projekte suchen</U.Label>
            <U.Input
              type="search"
              id="project-query"
              value={q}
              onChange={(e) => {
                search(e.target.value)
                clear()
              }}
            />
          </div>
          <div>
            <U.Label htmlFor="project-status">Status</U.Label>
            <U.NativeSelect
              id="project-status"
              value={status}
              onChange={(e) => {
                filter(e.target.value)
                clear()
              }}
            >
              {['Alle', 'Aktiv', 'Archiviert'].map((s) => (
                <U.NativeSelectOption key={s}>{s}</U.NativeSelectOption>
              ))}
            </U.NativeSelect>
          </div>
        </div>
        <small>
          Suche und Filter wirken sofort.{fromSearch && ' Eine Suche bleibt bis zum Neuladen gemerkt.'}
        </small>
        {fromSearch && (
          <div className="line">
            <B
              onClick={() => {
                remember({ q, status })
                tell('')
              }}
            >
              {bookmark ? 'Gemerkte Suche ersetzen' : 'Suche merken'}
            </B>
            <B
              disabled={!bookmark}
              onClick={() => {
                search(bookmark.q)
                filter(bookmark.status)
                mark(null)
                tell('Suche aufgerufen.')
              }}
            >
              Suche aufrufen
            </B>
          </div>
        )}
        {fromSearch && (
          <div role="status">
            {bookmark && (
              <>
                {message} Gemerkt · {bookmark.q || 'Alle Namen'} · {bookmark.status}
              </>
            )}
          </div>
        )}
        <div className="line">
          <B
            onClick={() => {
              search('')
              filter('Alle')
              clear()
              go('project-query')
            }}
          >
            Suche zurücksetzen
          </B>
          {items.length < 50 && (
            <B primary onClick={() => move('create')}>
              Projekt erstellen
            </B>
          )}
        </div>
        {items.length === 50 && <p>Alle 50 Plätze des Piloten sind belegt.</p>}
        <div role="status">
          <h3 tabIndex={-1} id="pilot-count">
            {results.length} {results.length === 1 ? 'Projekt' : 'Projekte'}
          </h3>
        </div>
        {previous && !last && (
          <p>
            {previous.name} · {previous.id} passt nicht mehr zu diesen Kriterien.
          </p>
        )}
        {!results.length ? (
          <p>Keine Projekte für diese Suche. Suchbegriff oder Status anpassen.</p>
        ) : (
          <ul className="ly-lines">
            {results.map((item) => (
              <li key={item.id} className="ly-pair">
                <button type="button" id={item.id} onClick={() => move('detail', item)}>
                  {item.name} · {item.id}
                </button>
                <span>{item.state}</span>
                {item.id === previous?.id && <U.Badge variant="secondary">Zuletzt geöffnet</U.Badge>}
              </li>
            ))}
          </ul>
        )}
      </>
    )
  if (screen === 'detail')
    return (
      <>
        <div>
          <B onClick={() => move('list')}>Zurück zu Projekten</B>
        </div>
        <div className="ly-detail">
          <div className="stack">
            <h2 id="pilot-title" tabIndex={-1}>
              {current.name}
            </h2>
            <p>Projekt-ID · {current.id}</p>
            <p>Status · {current.state}</p>
          </div>
          {current.state === 'Aktiv' ? (
            <B primary onClick={() => move('edit')}>
              Projekt bearbeiten
            </B>
          ) : (
            <p>Archivierte Projekte sind nur lesbar.</p>
          )}
        </div>
        <Feedback>{message}</Feedback>
      </>
    )
  return (
    <form className="stack ly-form" noValidate onSubmit={save}>
      <h2 tabIndex={-1} id="pilot-title">
        {create ? 'Projekt erstellen' : 'Projekt bearbeiten'}
      </h2>
      {create ? (
        <p>ID und Status vergibt das System.</p>
      ) : (
        <p>
          Bestätigt · {current.name} · {current.id} · {current.state}
        </p>
      )}
      <fieldset disabled={waiting}>
        <PilotName
          id="pilot-name"
          value={value}
          change={(v) => {
            edit(v)
            tell('')
          }}
          issue={error}
          blur={() => {
            if (error) setError(errorFor(value))
          }}
        />
      </fieldset>
      <div role="status" id="pilot-progress" tabIndex={-1}>
        {message}
      </div>
      <div className="ly-actions">
        <B type="submit" disabled={waiting} primary>
          {create ? 'Projekt erstellen' : 'Änderungen speichern'}
        </B>
        <B id="pilot-cancel" type="button" disabled={waiting} onClick={leave}>
          Abbrechen
        </B>
      </div>
      <Leave
        open={confirm}
        show={ask}
        keep={() => ask(false)}
        leave={() => move(create ? 'list' : 'detail')}
      />
    </form>
  )
}
export const projects = { project: ProjectPilot, fieldpair: Fields, unknown: Unknown }
