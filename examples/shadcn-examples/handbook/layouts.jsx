import { projects } from './projects'
import { arrangements } from './arrangements'
import { useState } from 'react'
import * as U from '../.bound'
import { addressError } from './address'
import { B, Check, Feedback, Sample, Samples } from './common'
import './layouts.css'

function go(id) {
  requestAnimationFrame(() => document.getElementById(id)?.focus())
}

const work = [
  {
    key: 'ramp',
    name: 'Rampe prüfen',
    by: 'Alex',
    day: 14,
    info: 'Hat die neue Rampe am Nordtor die nötige Breite?',
  },
  { key: 'map', name: 'Lageplan ergänzen', by: 'Sam', day: 11, info: 'Trage den stufenlosen Zugang ein.' },
  {
    key: 'reply',
    name: 'Rückfrage beantworten',
    by: 'Alex',
    day: 12,
    info: 'Wer öffnet am Samstag das Tor?',
  },
]
function Worklist() {
  const base = { mine: true, query: '' }
  const [filter, update] = useState(base),
    [saved, save] = useState(null),
    [detail, open] = useState(null)
  const [note, tell] = useState(''),
    [recent, mark] = useState('')
  const { mine, query } = filter
  const matches = work.filter((r) => r.name.toLowerCase().includes(query.trim().toLowerCase()))
  const shown = matches.filter((r) => !mine || r.by === 'Alex').sort((a, b) => a.day - b.day)
  function apply(v) {
    update(v)
    tell('')
    mark('')
  }
  if (detail)
    return (
      <section className="stack" aria-labelledby="item">
        <h2 id="item" tabIndex={-1}>
          {detail.name}
        </h2>
        <p>
          {detail.by} · fällig am {detail.day}. Mai
        </p>
        <p>{detail.info}</p>
        <div>
          <B
            onClick={() => {
              mark(detail.key)
              open(null)
              go(detail.key)
            }}
          >
            Zurück zu den Aufgaben
          </B>
        </div>
      </section>
    )
  return (
    <>
      <U.Label htmlFor="task">Aufgaben suchen</U.Label>
      <U.Input
        id="task"
        type="search"
        placeholder="z. B. Lageplan"
        value={query}
        onChange={(e) => apply({ ...filter, query: e.target.value })}
      />
      <Check checked={mine} set={(v) => apply({ ...filter, mine: v })}>
        Nur meine Aufgaben · Alex
      </Check>
      <div className="line">
        <B
          variant="outline"
          onClick={() => {
            save(filter)
            tell('Suche gemerkt.')
          }}
        >
          Suche merken
        </B>
        <B
          variant="ghost"
          disabled={!saved}
          onClick={() => {
            apply(saved)
            tell('Gespeicherte Suche angewendet.')
          }}
        >
          Suche aufrufen
        </B>
      </div>
      {saved && (
        <small>
          Gemerkt · {saved.mine ? 'Nur meine Aufgaben' : 'Alle Personen'}
          {saved.query.trim() ? ' · ' + saved.query : ''}
        </small>
      )}
      <Feedback>
        {note} {shown.length} Treffer · früheste Frist zuerst
      </Feedback>
      {shown.length ? (
        <ul className="ly-lines">
          {shown.map((r) => (
            <li className="ly-pair" key={r.key}>
              <button
                type="button"
                id={r.key}
                onClick={() => {
                  open(r)
                  tell('')
                  go('item')
                }}
              >
                {r.name}
              </button>
              <span>
                {r.day}. Mai · {r.by}
              </span>
              {r.key === recent && <U.Badge variant="secondary">Zuletzt geöffnet</U.Badge>}
            </li>
          ))}
        </ul>
      ) : matches.length ? (
        <div className="stack">
          <p>Auch andere Personen haben passende Aufgaben.</p>
          <div>
            <B
              onClick={() => {
                apply({ ...filter, mine: false })
                go('task')
              }}
            >
              Alle Personen einbeziehen
            </B>
          </div>
        </div>
      ) : (
        <div className="stack">
          <p>Kein Titel passt zu «{query}».</p>
          <div>
            <B
              onClick={() => {
                apply({ ...filter, query: '' })
                go('task')
              }}
            >
              Suchtext leeren
            </B>
          </div>
        </div>
      )}
    </>
  )
}

function Overview() {
  const [drill, open] = useState(false)
  return (
    <>
      <h2>Projekt Garten · 11.–17. Mai</h2>
      <Samples>
        <U.Card className="ly-card">
          <h3>Diese Woche fällig</h3>
          <strong className="ly-value">3 Aufgaben</strong>
          <p>Eine mehr als vom 4. bis 10. Mai (2 Aufgaben)</p>
          <small>Stand 11. Mai · 09:00</small>
          <div>
            <B aria-expanded={drill} aria-controls="due" onClick={() => open(!drill)}>
              {drill ? 'Aufgaben schliessen' : '3 Aufgaben ansehen'}
            </B>
          </div>
          <section id="due" hidden={!drill} aria-labelledby="week">
            <h3 id="week">Fällig vom 11. bis 17. Mai</h3>
            <ul className="ly-lines">
              {[...work]
                .sort((a, b) => a.day - b.day)
                .map((item) => (
                  <li className="ly-pair" key={item.key}>
                    <span>{item.day}. Mai</span>
                    <span>{item.name}</span>
                  </li>
                ))}
            </ul>
          </section>
        </U.Card>
        <U.Card className="ly-card">
          <h3>Offene Rückfragen im Projekt</h3>
          <strong className="ly-value">1 Rückfrage</strong>
          <small>
            Letzter bekannter Stand 10. Mai · 18:00
            <br />
            Aktualisierung ausstehend
          </small>
        </U.Card>
      </Samples>
    </>
  )
}

function Service() {
  const [step, start] = useState(false)
  return (
    <Samples wide>
      <U.Card className="ly-card">
        <h2>Gartenbeet beantragen</h2>
        <p>Für Personen aus dem Quartier</p>
        <p>Etwa 5 Minuten · Adresse und gewünschte Fläche bereithalten. Keine Unterlagen nötig.</p>
        {!step ? (
          <div>
            <B
              id="service-start"
              primary
              onClick={() => {
                start(true)
                go('begin')
              }}
            >
              Antrag beginnen
            </B>
          </div>
        ) : (
          <>
            <h3 tabIndex={-1} id="begin">
              Schritt 1 von 3 · Wohnort
            </h3>
            <p>Die Adresse klärt, ob dein Wohnort zum Quartier gehört.</p>
            <div>
              <B
                onClick={() => {
                  start(false)
                  go('service-start')
                }}
                id="leave"
              >
                Zurück zum Angebot
              </B>
            </div>
          </>
        )}
      </U.Card>
      <U.Card className="ly-card">
        <h2>Beet wechseln</h2>
        <U.Badge variant="outline">Online pausiert</U.Badge>
        <p>
          Wartung bis 12. Mai, 14 Uhr. Die Beratungsstelle nimmt während der Öffnungszeiten Wünsche vor Ort
          auf.
        </p>
        <strong>Beratung vor Ort</strong>
        <p>Nordtor · Mo–Fr, 9 bis 12 Uhr</p>
      </U.Card>
    </Samples>
  )
}

function MissingObject() {
  const [list, back] = useState(false)
  const [note, set] = useState('Hochbeet'),
    [entry, edit] = useState(null)
  function close() {
    edit(null)
    go('change-request')
  }
  return (
    <Samples>
      <Sample label="Änderungsrecht">
        <U.Card className="ly-card">
          <h2>Quartiergarten</h2>
          <p>Entwurf · Nr. 23</p>
          {entry == null ? (
            <>
              <div>
                <B
                  id="change-request"
                  onClick={() => {
                    edit(note)
                    go('request')
                  }}
                >
                  Bearbeiten
                </B>
              </div>
              <dl className="ly-lines">
                <div>
                  <dt>Zusatzwunsch</dt>
                  <dd>{note || 'Kein Wunsch'}</dd>
                </div>
                <div>
                  <dt>Begehung</dt>
                  <dd>14. Mai</dd>
                </div>
              </dl>
            </>
          ) : (
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault()
                set(entry.trim())
                close()
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') close()
              }}
            >
              <U.Label htmlFor="request">Zusatzwunsch</U.Label>
              <U.Input id="request" value={entry} onChange={(e) => edit(e.target.value)} />
              <div className="line">
                <B primary type="submit">
                  Übernehmen
                </B>
                <B type="button" onClick={close}>
                  Abbrechen
                </B>
              </div>
            </form>
          )}
        </U.Card>
      </Sample>
      <Sample label="Leserecht">
        <U.Card className="ly-card">
          <h2>Quartiergarten</h2>
          <p>Entwurf · Nr. 23</p>
          <dl className="ly-lines">
            <div>
              <dt>Zusatzwunsch</dt>
              <dd>{note || 'Kein Wunsch'}</dd>
            </div>
            <div>
              <dt>Begehung</dt>
              <dd>14. Mai</dd>
            </div>
          </dl>
          <p>Nur die Projektleitung kann den Entwurf ändern.</p>
        </U.Card>
      </Sample>
      <Sample label="Kein Wunsch, Termin offen">
        <U.Card className="ly-card">
          <h2>Gemeinschaftsgarten</h2>
          <p>Entwurf · Nr. 24</p>
          <dl className="ly-lines">
            <div>
              <dt>Zusatzwunsch</dt>
              <dd>Keiner</dd>
            </div>
            <div>
              <dt>Begehung</dt>
              <dd>Termin noch offen</dd>
            </div>
          </dl>
        </U.Card>
      </Sample>
      <Sample label="Direktlink ohne Zugriff">
        <U.Card className="ly-card">
          {list ? (
            <>
              <h2 tabIndex={-1} id="projects">
                Meine Projekte
              </h2>
              <p>Obstwiese · Leserecht</p>
              <div>
                <B
                  onClick={() => {
                    back(false)
                    go('unavailable')
                  }}
                >
                  Zurück zur Meldung
                </B>
              </div>
            </>
          ) : (
            <>
              <h2 id="unavailable" tabIndex={-1}>
                Projekt nicht verfügbar
              </h2>
              <p>Prüfe den Link oder öffne die Projekte, auf die du Zugriff hast.</p>
              <div>
                <B
                  onClick={() => {
                    back(true)
                    go('projects')
                  }}
                >
                  Meine Projekte
                </B>
              </div>
            </>
          )}
        </U.Card>
      </Sample>
    </Samples>
  )
}

function Revision() {
  const [server, publish] = useState('Tor öffnen'),
    [base, store] = useState(server)
  const [draft, edit] = useState(base)
  const [conflict, compare] = useState(false),
    [merge, reconcile] = useState(null)
  const [message, tell] = useState('')
  const dirty = base !== draft,
    empty = !draft.trim()
  const restore = !dirty && server !== base
  const disabled = !dirty || empty || conflict || merge === draft
  function commit(v, note) {
    publish(v)
    store(v)
    edit(v)
    compare(false)
    reconcile(null)
    tell(note)
    go('task-title')
  }
  function submit(e) {
    e.preventDefault()
    if (disabled) return
    if (draft === server) {
      commit(server, 'Der Teamstand enthält diesen Text bereits.')
      return
    }
    if (base !== server) {
      compare(true)
      tell('')
      go('resolve')
      return
    }
    commit(draft, 'Änderung gespeichert.')
  }
  function concurrent() {
    const other = 'Tor um 9 Uhr öffnen'
    if (draft === other) {
      commit(other, 'Sam hat denselben Text gespeichert.')
      return
    }
    if (!dirty) {
      commit(other, 'Sams Änderung wurde übernommen.')
      return
    }
    publish(other)
    tell('Sam hat die Aufgabe geändert. Vergleiche beim Speichern beide Texte.')
    go('task-title')
  }
  return (
    <>
      <form onSubmit={submit} className="stack">
        <U.Label htmlFor="task-title">Aufgabe</U.Label>
        <U.Input
          id="task-title"
          value={draft}
          readOnly={conflict}
          aria-invalid={empty}
          aria-describedby="state"
          onChange={(e) => {
            edit(e.target.value)
            tell('')
          }}
        />
        <Feedback>
          <span id="state">
            {empty
              ? 'Gib einen Titel ein.'
              : message ||
                (conflict
                  ? 'Schreibgeschützt. Zum Ändern wähle unten «Meinen Text weiterbearbeiten».'
                  : merge === draft
                    ? 'Passe deinen Text vor dem Speichern an.'
                    : restore
                      ? 'Deine Eingabe entspricht dem alten Stand. Im Team gibt es eine Änderung.'
                      : !dirty
                        ? 'Unverändert'
                        : 'Noch nicht gespeichert')}
          </span>
        </Feedback>
        <small>Im Team gespeichert · {server}</small>
        {restore && (
          <div>
            <B type="button" onClick={() => commit(server, 'Sams Änderung wurde übernommen.')}>
              Teamstand übernehmen
            </B>
          </div>
        )}
        <div className="line">
          <B type="submit" primary disabled={disabled}>
            Speichern
          </B>
          <B
            type="button"
            disabled={server !== base || server === 'Tor um 9 Uhr öffnen'}
            onClick={concurrent}
          >
            Änderung durch Sam simulieren
          </B>
        </div>
      </form>
      {conflict && (
        <U.Alert>
          <U.AlertTitle tabIndex={-1} id="resolve">
            Stand hat sich geändert
          </U.AlertTitle>
          <U.AlertDescription>
            <p>Sam · {server}</p>
            <p>Dein Text · {draft}</p>
            <div className="line">
              <B onClick={() => commit(server, 'Teamstand übernommen.')}>Teamstand verwenden</B>
              <B
                onClick={() => {
                  store(server)
                  reconcile(draft)
                  compare(false)
                  tell('')
                  go('task-title')
                }}
              >
                Meinen Text weiterbearbeiten
              </B>
              <B variant="destructive" onClick={() => commit(draft, 'Teamstand durch deinen Text ersetzt.')}>
                Teamstand durch meinen Text ersetzen
              </B>
            </div>
          </U.AlertDescription>
        </U.Alert>
      )}
    </>
  )
}

const original = { mail: 'alex@example.org', note: '' }
const labels = { mail: 'E-Mail-Adresse', note: 'Zusatzwunsch' }
function Review() {
  const [given, save] = useState(original)
  const [editing, set] = useState(null)
  const [error, show] = useState('')
  const [done, finish] = useState(false)
  const [feedback, tell] = useState('')
  if (done)
    return (
      <section className="stack" aria-labelledby="confirmation">
        <h2 id="confirmation" tabIndex={-1}>
          Eingang bestätigt · Nr. 42
        </h2>
        <p>Antwort an {given.mail}</p>
        <p>Zusatzwunsch · {given.note || 'Nicht angegeben'}</p>
        <p>Die Projektleitung antwortet innerhalb von drei Arbeitstagen.</p>
        <div>
          <B
            onClick={() => {
              finish(false)
              save(original)
              tell('')
              go('check')
            }}
          >
            Neue Probe
          </B>
        </div>
      </section>
    )
  function end(k, note) {
    set(null)
    tell(note)
    go('change-' + k)
  }
  return (
    <>
      <h2 id="check" tabIndex={-1}>
        Kontakt prüfen
      </h2>
      <dl className="ly-lines">
        <div className="ly-pair">
          <dt>Name</dt>
          <dd>Alex Beispiel</dd>
        </div>
        {Object.keys(original).map((k) => (
          <div key={k} className="ly-review">
            <dt>
              {labels[k]}
              {k === 'note' ? ' (optional)' : ''}
            </dt>
            <dd>
              {editing === k ? (
                <form
                  noValidate
                  className="stack"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const field = e.currentTarget.elements.namedItem('entry')
                    const problem = k === 'mail' ? addressError(field.value) : ''
                    if (problem || !field.validity.valid) {
                      show(problem || 'Prüfe die Adresse, etwa alex@example.org.')
                      field.focus()
                      return
                    }
                    const v = field.value.trim()
                    save({ ...given, [k]: v })
                    end(k, labels[k] + (v === given[k] ? ' unverändert.' : ' übernommen.'))
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') end(k, labels[k] + ' unverändert.')
                  }}
                >
                  <U.Input
                    name="entry"
                    id="edit"
                    defaultValue={given[k]}
                    type={k === 'mail' ? 'email' : 'text'}
                    required={k === 'mail'}
                    aria-label={labels[k]}
                    aria-invalid={!!error}
                    aria-describedby={error ? 'issue' : undefined}
                    onChange={() => show('')}
                  />
                  {error && (
                    <p role="alert" id="issue">
                      {error}
                    </p>
                  )}
                  <div className="line">
                    <B primary type="submit">
                      Übernehmen
                    </B>
                    <B type="button" onClick={() => end(k, labels[k] + ' unverändert.')}>
                      Abbrechen
                    </B>
                  </div>
                </form>
              ) : (
                <div className="ly-pair">
                  <span id={'value-' + k}>{given[k] || 'Nicht angegeben'}</span>
                  {given[k] !== original[k] && <U.Badge variant="secondary">Geändert</U.Badge>}
                  <B
                    id={'change-' + k}
                    aria-label={labels[k] + ' ändern'}
                    disabled={!!editing}
                    aria-describedby={'value-' + k}
                    onClick={() => {
                      set(k)
                      tell('')
                      show('')
                      go('edit')
                    }}
                  >
                    Ändern
                  </B>
                </div>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <Feedback>{feedback}</Feedback>
      <div>
        <B
          primary
          disabled={!!editing}
          onClick={() => {
            finish(true)
            go('confirmation')
          }}
        >
          Angaben übermitteln
        </B>
      </div>
    </>
  )
}

export const layouts = {
  layouts: {
    ...projects,
    ...arrangements,
    worklist: Worklist,
    overview: Overview,
    service: Service,
    missing: MissingObject,
    revision: Revision,
    review: Review,
  },
}
