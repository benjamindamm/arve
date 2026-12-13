'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '../components/ui/button'

function Location({ mode }: { mode: string }) {
  const id = useId()
  const [value, select] = useState('')
  const [confirmed, confirm] = useState('')
  const [query, filter] = useState('')
  const shown = ['Bern', 'Basel', 'Zürich'].filter((x) =>
    x.toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <fieldset>
      <legend>{mode}</legend>
      {mode === 'Kompakt' ? (
        <label>
          Standort
          <select value={value} onChange={(e) => select(e.target.value)}>
            <option value="">Bitte wählen</option>
            {shown.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      ) : (
        <>
          {mode === 'Mit Suche' && (
            <label>
              Standort suchen
              <input type="search" value={query} onChange={(e) => filter(e.target.value)} />
            </label>
          )}
          {shown.map((x) => (
            <label className="gd-option" key={x}>
              <input type="radio" name={id} checked={value === x} onChange={() => select(x)} />
              {x}
            </label>
          ))}
          {!shown.length && (
            <p role="status">
              Keine Treffer. <button onClick={() => filter('')}>Suche leeren</button>
            </p>
          )}
        </>
      )}
      <p>Auswahl · {value || 'Offen'}</p>
      <Button disabled={!value} onClick={() => confirm(value)}>
        Übernehmen
      </Button>
      <p role="status">{confirmed ? 'Bestätigt · ' + confirmed : 'Noch nicht bestätigt'}</p>
    </fieldset>
  )
}
function Locations() {
  return (
    <div className="gd-options">
      {['Direkt sichtbar', 'Kompakt', 'Mit Suche'].map((mode) => (
        <Location key={mode} mode={mode} />
      ))}
    </div>
  )
}

function Removal() {
  const dialog = useRef<HTMLDialogElement>(null),
    cancel = useRef<HTMLButtonElement>(null),
    trigger = useRef<HTMLButtonElement>(null)
  const [state, set] = useState('initial')
  function close(remove: boolean) {
    dialog.current?.close()
    set(remove ? 'removed' : 'cancelled')
    trigger.current?.focus()
  }
  return (
    <>
      <p role="status">
        {state === 'removed'
          ? 'Vorlage „Sommerfest“ entfernt.'
          : state === 'cancelled'
            ? 'Abgebrochen. „Sommerfest“ bleibt erhalten.'
            : 'Projektvorlage „Sommerfest“'}
      </p>
      <Button
        variant="outline"
        ref={trigger}
        onClick={() => {
          if (state === 'removed') set('initial')
          else {
            dialog.current?.showModal()
            cancel.current?.focus()
          }
        }}
      >
        {state === 'removed' ? 'Demo zurücksetzen' : 'Vorlage entfernen'}
      </Button>
      <dialog
        ref={dialog}
        aria-labelledby="remove-title"
        aria-describedby="remove-effect"
        onCancel={(e) => {
          e.preventDefault()
          close(false)
        }}
      >
        <h3 id="remove-title">Vorlage „Sommerfest“ entfernen?</h3>
        <p id="remove-effect">
          Die Vorlage verschwindet aus der Liste. Du kannst die Demo danach zurücksetzen.
        </p>
        <div className="gd-actions">
          <Button ref={cancel} variant="outline" onClick={() => close(false)}>
            Abbrechen
          </Button>
          <Button variant="destructive" onClick={() => close(true)}>
            Vorlage entfernen
          </Button>
        </div>
      </dialog>
    </>
  )
}

const projects = [
  { id: 'P-101', name: 'Atlas', status: 'In Arbeit', days: 12 },
  { id: 'P-102', name: 'Birke', status: 'Geplant', days: 5 },
  { id: 'P-103', name: 'Campus', status: 'In Prüfung', days: 8 },
  { id: 'P-104', name: 'Delta', status: 'In Arbeit', days: 5 },
]
function Projects() {
  const [selected, set] = useState<string[]>([])
  const [sort, order] = useState<{ key: 'name' | 'days'; desc: boolean }>({
    key: 'name',
    desc: false,
  })
  const [info, show] = useState('')
  const head = useRef<HTMLInputElement>(null)
  const all = selected.length === projects.length
  useEffect(() => {
    if (head.current) head.current.indeterminate = selected.length > 0 && !all
  }, [selected, all])
  const rows = [...projects].sort(
    (a, b) =>
      (sort.key === 'days' ? a.days - b.days : a.name.localeCompare(b.name, 'de')) * (sort.desc ? -1 : 1) ||
      a.id.localeCompare(b.id),
  )
  function column(key: 'name' | 'days', label: string) {
    return (
      <th scope="col" aria-sort={sort.key !== key ? 'none' : sort.desc ? 'descending' : 'ascending'}>
        <button onClick={() => order({ key, desc: key === sort.key && !sort.desc })}>
          {label} {sort.key === key ? (sort.desc ? '↓' : '↑') : '↕'}
        </button>
      </th>
    )
  }
  const item = projects.find((x) => x.id === info)
  return (
    <>
      <div className="gd-scroll" tabIndex={0} role="region" aria-label="Projektvergleich">
        <table>
          <thead>
            <tr>
              <th scope="col">
                <input
                  ref={head}
                  type="checkbox"
                  aria-label="Alle vier Projekte auswählen"
                  checked={all}
                  onChange={() => set(all ? [] : projects.map((x) => x.id))}
                />
              </th>
              {column('name', 'Projekt')}
              <th scope="col">Status</th>
              {column('days', 'Tage')}
              <th scope="col">Vorschau</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selected.includes(p.id)}
                    aria-label={p.name + ' auswählen'}
                    onChange={() =>
                      set((s) => (s.includes(p.id) ? s.filter((x) => x !== p.id) : [...s, p.id]))
                    }
                  />
                </td>
                <th scope="row">{p.name}</th>
                <td>{p.status}</td>
                <td>{p.days}</td>
                <td>
                  <button
                    aria-label={p.name + ' Details'}
                    aria-expanded={info === p.id}
                    onClick={() => show(info === p.id ? '' : p.id)}
                  >
                    {info === p.id ? 'Schliessen' : 'Details'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p role="status">
        {selected.length} von 4 ausgewählt ·{' '}
        {rows
          .filter((x) => selected.includes(x.id))
          .map((p) => p.name)
          .join(', ') || 'Keine Auswahl'}
      </p>
      <Button variant="outline" disabled={!selected.length} onClick={() => set([])}>
        Auswahl leeren
      </Button>
      <div aria-live="polite">
        {item && (
          <p>
            {item.name} · {item.id} · {item.status} · {item.days} Tage
          </p>
        )}
      </div>
    </>
  )
}

function Pilot() {
  const [name, save] = useState('Alpen'),
    [query, search] = useState('Alpen'),
    [status, filter] = useState('Aktiv')
  const [step, go] = useState(0)
  const title = useRef<HTMLHeadingElement>(null)
  function change(next: number) {
    go(next)
    title.current?.focus()
  }
  const matches = status !== 'Geplant' && name.toLowerCase().includes(query.toLowerCase())
  return (
    <>
      <h3 tabIndex={-1} ref={title}>
        {['1 · Projekt finden', '2 · Projektdetails', '3 · Namen bearbeiten'][step]}
      </h3>
      {!step ? (
        <>
          <label>
            Projekt suchen
            <input type="search" value={query} onChange={(e) => search(e.target.value)} />
          </label>
          <label>
            Status
            <select value={status} onChange={(e) => filter(e.target.value)}>
              <option>Alle</option>
              <option>Aktiv</option>
              <option>Geplant</option>
            </select>
          </label>
          {matches ? (
            <>
              <p>{name} · P-101 · Aktiv</p>
              <Button onClick={() => change(1)}>Projekt öffnen</Button>
            </>
          ) : (
            <p role="status">
              Keine Treffer.{' '}
              <button
                onClick={() => {
                  search('')
                  filter('Alle')
                }}
              >
                Filter zurücksetzen
              </button>
            </p>
          )}
        </>
      ) : step === 1 ? (
        <>
          <p>{name} · P-101 · Aktiv</p>
          <div className="gd-actions">
            <Button onClick={() => change(2)}>Namen bearbeiten</Button>
            <Button variant="outline" onClick={() => change(0)}>
              Zur Übersicht
            </Button>
          </div>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            save(String(new FormData(e.currentTarget).get('name')).trim())
            change(1)
          }}
        >
          <label>
            Projektname
            <input name="name" defaultValue={name} required pattern=".*\S.*" maxLength={80} />
          </label>
          <div className="gd-actions">
            <Button type="submit">Namen speichern</Button>
            <Button type="button" variant="outline" onClick={() => change(1)}>
              Abbrechen
            </Button>
          </div>
        </form>
      )}
    </>
  )
}

function ProjectForm() {
  const [errors, setErrors] = useState<string[]>([]),
    [message, setMessage] = useState(''),
    [result, setResult] = useState('Bestätigt')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  const pending = message === 'Übermittlung läuft …',
    unknown = message.startsWith('Ergebnis unklar')
  const fields = [
    ['project', 'Projektname', 'Zum Beispiel Kundenportal'],
    ['owner', 'Team', 'Zum Beispiel Gestaltung'],
  ]
  function focus(id: string) {
    document.getElementById(id)?.focus()
  }
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        if (pending || unknown) return
        const data = new FormData(e.currentTarget)
        const invalid = fields.filter(([id]) => !String(data.get(id) || '').trim()).map(([id]) => id)
        setErrors(invalid)
        if (invalid.length) {
          setMessage('')
          requestAnimationFrame(() => focus(invalid.length > 1 ? 'problems' : invalid[0]))
          return
        }
        setMessage('Übermittlung läuft …')
        timer.current = setTimeout(
          () =>
            setMessage(
              result === 'Bestätigt'
                ? 'Projekt in der Demo erstellt.'
                : result === 'Abgelehnt'
                  ? 'Dieser Projektname ist schon vergeben. Wähle einen anderen Namen.'
                  : 'Ergebnis unklar. Prüfe zuerst den Status.',
            ),
          1800,
        )
      }}
    >
      {errors.length > 1 && (
        <section id="problems" tabIndex={-1} aria-label="Zwei Angaben fehlen">
          <h3>Zwei Angaben fehlen</h3>
          {fields.map(([id, label]) => (
            <p key={id}>
              <a
                href={'#' + id}
                onClick={(e) => {
                  e.preventDefault()
                  focus(id)
                }}
              >
                {label} ergänzen
              </a>
            </p>
          ))}
        </section>
      )}
      {fields.map(([id, label, hint]) => (
        <div key={id}>
          <label htmlFor={id}>{label} (Pflichtfeld)</label>
          <p id={id + '-help'}>{hint}</p>
          <input
            id={id}
            name={id}
            required
            readOnly={pending || unknown}
            aria-invalid={errors.includes(id)}
            aria-describedby={id + '-help' + (errors.includes(id) ? ' ' + id + '-error' : '')}
          />
          {errors.includes(id) && <p id={id + '-error'}>Bitte {label} eingeben.</p>}
        </div>
      ))}
      <label>
        Antwort simulieren
        <select disabled={pending || unknown} value={result} onChange={(e) => setResult(e.target.value)}>
          <option>Bestätigt</option>
          <option>Abgelehnt</option>
          <option>Unklar</option>
        </select>
      </label>
      <Button type="submit" aria-disabled={pending || unknown}>
        Projekt erstellen
      </Button>
      <p role="status" aria-atomic="true">
        {message}
      </p>
      {unknown && (
        <Button
          type="button"
          onClick={() => {
            setMessage('Status geprüft. Projekt wurde erstellt.')
            focus('project')
          }}
        >
          Status prüfen
        </Button>
      )}
    </form>
  )
}

const demos = {
  locations: Locations,
  removal: Removal,
  projects: Projects,
  pilot: Pilot,
  form: ProjectForm,
}
export type GuidanceDemoKey = keyof typeof demos
export function GuidanceDemo({ kind }: { kind: GuidanceDemoKey }) {
  // Keep a native form from submitting local examples before hydration.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setReady(true)
  }, [])
  if (!ready) return <p>Die lokale Übung benötigt JavaScript. Die Anleitung bleibt lesbar.</p>
  const Demo = demos[kind]
  return Demo ? (
    <div className="gd-demo">
      <p className="guide-caption">Lokale Übung · Beim Neuladen werden alle Änderungen verworfen.</p>
      <Demo />
    </div>
  ) : (
    <p role="status">Die Übung ist nicht verfügbar. Nutze die Prüfschritte im Text.</p>
  )
}
