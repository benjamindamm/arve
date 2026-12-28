import React, { useState, useEffect } from 'react'
import {
  X,
  Check,
  CircleHelp,
  MessageSquare,
  PenLine,
  Plus,
  ArrowUpRight,
  Layers,
  History,
  ArrowRight,
  PackageCheck,
  Copy,
  Undo2,
  Send,
  BookOpen,
  CornerDownRight,
  Lock,
  RefreshCw,
} from 'lucide-react'
import { Dialog, IconButton, Notice, Status, date, picture, api } from './shared'
import { storyURL } from '../../scripts/view-model.mjs'

const labels = {
  take: 'Ausgewählt',
  keep: 'Original bleibt',
  auto: 'Vorausgewählt',
  ask: 'Zu klären',
  open: 'Beide Seiten geändert',
}
const who = (view, id) => view.people.find((p) => p.id === id)?.name ?? id
function Fields({
  view,
  focus,
  ordered,
  goto,
  active,
  act,
  openPanel,
  busy,
  simulation,
  mode,
  choose,
  changed,
  dirty,
}) {
  const { versions, selected, access } = view
  const page = versions.result?.page ?? versions.incoming?.page
  const deciding = active && access.review && mode === 'compare'
  const disabled = busy || changed || dirty
  return (
    <>
      {view.errors.map((message) => (
        <Notice bad key={message}>
          {message}
        </Notice>
      ))}
      {view.stale.map((edit) => (
        <div key={edit.section}>
          <p>Deine bisherige Korrektur</p>
          <blockquote>{edit.text}</blockquote>
          <p>Inzwischen eingetroffen</p>
          <blockquote>{edit.now ?? 'Entfernt'}</blockquote>
          {active && access.write && (
            <div className="bulk">
              <button
                className="outline"
                onClick={() => act('removeEdit', { section: edit.section }, 'Externe Fassung gewählt')}
              >
                Externe Fassung wählen
              </button>
              {edit.now && (
                <button
                  className="outline"
                  onClick={() => act('keepEdit', { section: edit.section }, 'Korrektur beibehalten')}
                >
                  Meine Korrektur wählen
                </button>
              )}
            </div>
          )}
        </div>
      ))}
      {ordered.length > 0 && (
        <>
          {deciding && ordered.length > 1 && (
            <div className="bulk">
              <button
                disabled={disabled}
                onClick={() => act('select', { choice: 'keep' }, 'Original beibehalten')}
              >
                Alle ablehnen
              </button>
              <button
                disabled={disabled}
                onClick={() => act('select', { choice: 'take' }, 'Seite ausgewählt')}
              >
                Alle auswählen
              </button>
            </div>
          )}
          {ordered.map((c, i) => (
            <div key={c.key} className="change" data-focus={focus === c}>
              <button
                className="option"
                aria-current={focus === c ? 'true' : undefined}
                onClick={() => {
                  goto(i)
                  if (window.matchMedia('(max-width: 990px)').matches) openPanel('')
                }}
              >
                <span>
                  <strong>{c.label}</strong>
                  <small>{labels[c.decision]}</small>
                </span>
                {['ask', 'open'].includes(c.decision) ? (
                  <CircleHelp />
                ) : c.decision === 'keep' ? (
                  <X />
                ) : (
                  <Check />
                )}
              </button>
              {focus === c && (
                <details className="delta">
                  <summary>Fassungen im Detail</summary>
                  {c.conflict && (
                    <div>
                      <b>Ausgangslage</b>
                      <p>{c.base ?? 'Nicht vorhanden'}</p>
                    </div>
                  )}
                  <div className="minus">
                    <b>Original</b>
                    <p>{c.before ?? 'Neu'}</p>
                  </div>
                  <div className="plus">
                    <b>Entwurf</b>
                    <p>{c.after ?? 'Entfernt'}</p>
                  </div>
                </details>
              )}
              {focus === c && deciding && (
                <div className="change-actions">
                  {!simulation && c.decision !== 'ask' && (
                    <button disabled={disabled} onClick={() => choose('ask')}>
                      <MessageSquare />
                      Klären
                    </button>
                  )}
                  {!['auto', 'open'].includes(c.decision) && (
                    <button disabled={disabled} onClick={() => choose('reset')}>
                      <Undo2 />
                      Auswahl zurücknehmen
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </>
      )}
      {!ordered.length && (
        <p>
          {selected.included
            ? 'Diese Seite wurde zur Prüfung aufgenommen. Der Text ist unverändert.'
            : selected.required
              ? 'Eine verknüpfte Änderung betrifft diese Seite.'
              : 'Auf dieser Seite gibt es keine direkten Änderungen.'}
        </p>
      )}
      {active && access.write && page && !selected.required && (
        <button
          className="outline"
          disabled={busy}
          onClick={() => act('includePage', {}, 'Seite aufgenommen')}
        >
          <Plus />
          Seite zur Prüfung aufnehmen
        </button>
      )}
      {view.parallel.length > 0 && <Notice>Im Original geändert · {view.parallel.join(', ')}</Notice>}
      {page && !simulation && (
        <details>
          <summary>Seitendetails</summary>
          <dl>
            <dt>Darstellung</dt>
            <dd>
              {page.presentation ? page.presentation.key + ' · ' + page.presentation.version : 'Standard'}
            </dd>
            <dt>Autoren-Skill</dt>
            <dd>
              {page.skill ?? 'Ohne Bindung'} ·{' '}
              {
                {
                  chapter: 'Vom Kapitel',
                  override: 'Eigene Auswahl',
                  detached: 'Gelöst',
                  'page-type': 'Vom Seitentyp',
                  none: 'Kein Standard',
                }[page.skillSource]
              }
            </dd>
            <dt>Datei</dt>
            <dd>
              <code>{page.file}</code>
            </dd>
            {selected.approval && (
              <>
                <dt>Geprüft</dt>
                <dd>
                  {who(view, selected.approval.user)} · {date(selected.approval.date)}
                </dd>
              </>
            )}
          </dl>
        </details>
      )}
      {view.errors.length > 0 && (
        <button className="outline" onClick={() => openPanel('team')}>
          <Layers />
          Zur technischen Klärung übergeben
        </button>
      )}
      {!simulation && !(deciding && focus && focus.decision !== 'ask') && (
        <button onClick={() => openPanel('talk')}>
          <MessageSquare />
          Rückfrage stellen
        </button>
      )}
    </>
  )
}

function Images({ view, canEdit, openPanel, navigate }) {
  const { target, incoming } = view.versions
  // Pair by section and occurrence, including repeated uses of the same file.
  const identify = (version) => {
    const seen = new Map()
    return new Map(
      (version?.images ?? []).map((img) => {
        const n = seen.get(img.section) ?? 0
        seen.set(img.section, n + 1)
        return [img.section + '|' + n, img]
      }),
    )
  }
  const before = identify(target),
    after = identify(incoming)
  const keys = [...new Set([...before.keys(), ...after.keys()])]
  const missing = view.draft.blocked?.includes('Bild') && view.draft.blocked
  if (!keys.length)
    return (
      <>
        {missing && <Notice bad>{missing}</Notice>}
        <p>Dieser Seite sind noch keine Bilder zugeordnet.</p>
        {canEdit && (
          <button onClick={() => openPanel('editor')}>
            <Plus />
            Bild hinzufügen
          </button>
        )}
      </>
    )
  return (
    <>
      {missing && <Notice bad>{missing} · Zuletzt vollständige Zuordnung</Notice>}
      {keys.map((key) => {
        const a = before.get(key),
          b = after.get(key)
        const change = !a
          ? 'Neu'
          : !b
            ? 'Entfernt'
            : a.hash !== b.hash || a.path !== b.path
              ? 'Ersetzt'
              : a.raw !== b.raw
                ? 'Beschreibung geändert'
                : 'Unverändert'
        return (
          <section key={key} className="media-compare">
            <strong>
              {change} · {(a ?? b).section}
            </strong>
            {['target', 'incoming'].map((side) => {
              const img = side === 'target' ? a : b
              if (!img || (side === 'target' && change === 'Unverändert')) return null
              return (
                <figure key={side}>
                  <figcaption>{side === 'target' ? 'Original' : 'Entwurf'}</figcaption>
                  <a href={picture(view, side, img.path)} target="_blank" rel="noopener">
                    <img src={picture(view, side, img.path)} alt={img.alt} />
                  </a>
                  <strong>{img.path.split('/').at(-1)}</strong>
                  <p>{img.alt || 'Dekorativ'}</p>
                  {img.credit && <small>{img.credit}</small>}
                  {img.uses.length > 1 && (
                    <div>
                      <small>Auch verwendet auf</small>
                      {img.uses
                        .filter((p) => p.id !== view.selected.id)
                        .map((p) => (
                          <button className="option" key={p.id} onClick={() => navigate(p.id)}>
                            {p.title}
                            <ArrowRight />
                          </button>
                        ))}
                    </div>
                  )}
                </figure>
              )
            })}
          </section>
        )
      })}
      {canEdit && (
        <button onClick={() => openPanel('editor')}>
          <PenLine />
          Bilder bearbeiten
        </button>
      )}
    </>
  )
}
function Talk({ view, focus, active, ctxDirty, setDirty, act, busy, announce }) {
  const [value, set] = useState('')
  const [reply, to] = useState(null)
  const [assigned, assign] = useState('')
  const [task, ask] = useState(focus?.decision === 'ask')
  const items = view.comments.filter((c) => c.page === view.selected.id)
  const section = reply?.section ?? focus?.section
  return (
    <>
      {items.map((c) => (
        <section key={c.id} className={'thread' + (c.parent ? ' reply' : '')}>
          <strong>
            {c.parent && <CornerDownRight />}
            {who(view, c.user)} {c.agent && '· Agentenhinweis'}
          </strong>
          <small>
            {date(c.date)}
            {c.stale && ' · Frühere Fassung'}
            {c.section && ' · ' + c.section}
          </small>
          <p>{c.text}</p>
          {c.assignee && <p>Für {who(view, c.assignee)}</p>}
          {active && (
            <div className="bulk">
              <button onClick={() => to(c)}>Antworten</button>
              {c.task && view.access.review && (
                <button
                  disabled={busy}
                  onClick={() =>
                    act('resolve', { comment: c.id }, c.resolved ? 'Frage geöffnet' : 'Frage erledigt')
                  }
                >
                  {c.resolved ? 'Erneut öffnen' : 'Erledigen'}
                  <Check />
                </button>
              )}
            </div>
          )}
        </section>
      ))}
      {!items.length && <p>Hier kannst du offene Fragen direkt an dieser Seite besprechen.</p>}
      {active && (
        <form
          onSubmit={async (e) => {
            e.preventDefault()
            if (
              await act(
                'comment',
                { text: value, section, parent: reply?.id, task, assignee: assigned || undefined },
                'Gespeichert',
              )
            ) {
              set('')
              to(null)
              ask(false)
              setDirty(false)
            }
          }}
        >
          {reply && (
            <button type="button" onClick={() => to(null)}>
              Antwort an {who(view, reply.user)}
              <X />
            </button>
          )}
          <label>
            {section ? 'Zu ' + section : 'Zur Seite'}
            <textarea
              rows={4}
              required
              maxLength={4000}
              value={value}
              onChange={(e) => {
                set(e.target.value)
                setDirty(!!e.target.value)
              }}
              placeholder="Frage oder Anmerkung …"
            />
          </label>
          <label className="inline">
            <input type="checkbox" checked={task} onChange={(e) => ask(e.target.checked)} />
            Vor der Freigabe klären
          </label>
          {task && (
            <select aria-label="Aufgabe zuweisen" value={assigned} onChange={(e) => assign(e.target.value)}>
              <option value="">Für alle</option>
              {view.draft.members.map((m) => (
                <option key={m} value={m}>
                  {who(view, m)}
                </option>
              ))}
            </select>
          )}
          <button className="primary" disabled={!value.trim() || busy}>
            <Send />
            {reply ? 'Antworten' : 'Senden'}
          </button>
        </form>
      )}
    </>
  )
}

function Notes({ view, act, setDirty, busy }) {
  const mine = view.mine[view.selected.id] ?? {}
  const [note, set] = useState(mine.note ?? '')
  useEffect(() => {
    if (note === (mine.note ?? '') || busy) return
    const timer = setTimeout(async () => {
      if (await act('note', { note }, 'Persönliche Notiz gesichert')) setDirty(false)
    }, 900)
    return () => clearTimeout(timer)
  }, [note, busy, mine.note])
  return (
    <>
      <p className="inline">
        <Lock />
        Nur für dich sichtbar
      </p>
      <label>
        Meine Notizen
        <textarea
          rows={8}
          readOnly={busy}
          value={note}
          onChange={(e) => {
            set(e.target.value)
            setDirty(true)
          }}
          maxLength={10000}
          placeholder="Was möchte ich noch prüfen?"
        />
      </label>
      <label className="inline">
        <input
          type="checkbox"
          checked={!!mine.marked}
          disabled={busy}
          onChange={(e) => act('note', { marked: e.target.checked }, 'Persönliche Prüfung gespeichert')}
        />
        Für mich geprüft
      </label>
      <p className="muted">Diese Markierung gilt nur für dich. Die fachliche Freigabe erfolgt separat.</p>
    </>
  )
}

function Team({ view, sys, active, act, data, announce, busy }) {
  const { draft } = view
  return (
    <>
      <h3>{draft.title}</h3>
      <p>
        {draft.origin} · {date(draft.lastSync)}
      </p>
      {view.errors.length > 0 && <Notice bad>{view.errors.join(' · ')}</Notice>}
      {view.errors.length > 0 && (
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(
                [sys.title, draft.title, view.selected.title, ...view.errors, location.href].join('\n'),
              )
              announce('Hinweis und geschützter Link kopiert')
            } catch {
              announce('Bitte die Meldung und die Adresse markieren und kopieren.')
            }
          }}
        >
          <Copy />
          Hinweis und Link kopieren
        </button>
      )}
      {draft.folder && (
        <>
          <p>
            Externe Werkzeuge können diesen Ordner öffnen. Speichere dort und aktualisiere anschliessend die
            Ansicht.
          </p>
          <code>{draft.folder}</code>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(draft.folder)
                announce('Pfad kopiert')
              } catch {
                announce('Bitte Pfad markieren und kopieren')
              }
            }}
          >
            <Copy />
            Ordnerpfad kopieren
          </button>
        </>
      )}
      {draft.external && <Notice>{draft.external}</Notice>}
      <h3>Beteiligte</h3>
      {draft.members.map((m) => (
        <div className="person" key={m}>
          <span>
            {who(view, m)}
            <small>{m === draft.assigned ? 'Zugewiesen' : m === draft.owner ? 'Erstellt' : ''}</small>
          </span>
          {active && m !== draft.owner && (data.user.id === draft.owner || view.access.publish) && (
            <IconButton
              title={'Zugriff für ' + who(view, m) + ' entfernen'}
              onClick={() => act('removeMember', { who: m })}
            >
              <X />
            </IconButton>
          )}
        </div>
      ))}
      {active && (data.user.id === draft.owner || view.access.publish) && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            act('assign', { who: e.target.elements.person.value }, 'Entwurf zugewiesen')
          }}
        >
          <label>
            Zur Prüfung übergeben
            <select required name="person" defaultValue="">
              <option value="" disabled>
                Person wählen
              </option>
              {view.people.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <button className="primary" disabled={busy}>
            Übergeben
            <ArrowRight />
          </button>
        </form>
      )}
      {draft.kind === 'git' && view.access.write && active && (
        <button className="outline" disabled={busy} onClick={() => act('sync', {}, 'Im Team gespeichert')}>
          <RefreshCw />
          Im Team speichern
        </button>
      )}
      <p className="muted">{data.shared ? 'Gemeinsame Ablage' : 'Gespeichert in diesem Arbeitsbereich'}</p>
    </>
  )
}

function Stories({ view, act, active, busy }) {
  const { library } = view
  const [search, set] = useState('')
  const current = view.versions.incoming?.page.sections.find((s) => s.data?.story || s.data?.storyId)?.data
  const [choice, pick] = useState(current?.story ?? current?.storyId ?? '')
  const [props, configure] = useState({})
  if (!library) return <Notice>Für dieses System ist keine Bibliothek verbunden.</Notice>
  const story = library.stories.find((s) => s.id === choice)
  return (
    <>
      <small>
        {library.title} · {library.version}
      </small>
      <input
        type="search"
        value={search}
        onChange={(e) => set(e.target.value)}
        placeholder="Komponente oder Variante"
        aria-label="Stories suchen"
      />
      <div className="story-list">
        {library.stories
          .filter((s) => (s.title + ' ' + s.name).toLowerCase().includes(search.toLowerCase()))
          .map((s) => (
            <button
              aria-pressed={s.id === choice}
              key={s.id}
              onClick={() => {
                pick(s.id)
                configure({})
              }}
            >
              <span>
                {s.name}
                <small>{s.title}</small>
              </span>
            </button>
          ))}
      </div>
      {story && (
        <>
          <iframe
            className="story-demo"
            sandbox="allow-forms allow-scripts allow-same-origin"
            src={storyURL(library, story.id, props)}
            title={story.name}
          />
          {Object.entries(story.controls ?? {}).map(([name, values]) => (
            <label key={name}>
              {name}
              <select
                value={values.indexOf(props[name])}
                onChange={(e) => configure({ ...props, [name]: values[e.target.value] })}
              >
                <option value="-1" disabled>
                  Ausprobieren
                </option>
                {values.map((v, i) => (
                  <option key={i} value={i}>
                    {String(v)}
                  </option>
                ))}
              </select>
            </label>
          ))}
          {!Object.keys(story.controls ?? {}).length && (
            <p>Keine freigegebenen Eigenschaften. Die Variante lässt sich direkt ausprobieren.</p>
          )}
          <a href={library.url + '/?path=/story/' + story.id} target="_blank" rel="noopener">
            Storybook öffnen <ArrowUpRight />
          </a>
          <p className="muted">
            Die Einstellungen gelten nur für diese Vorschau. Die Story hat keine Feldmarkierungen.
          </p>
          {active && view.access.write && view.versions.incoming && (
            <button
              className="outline"
              disabled={busy}
              onClick={() =>
                act(
                  'addStory',
                  { ref: library.ref, version: library.version, storyId: story.id, props },
                  'Beispiel im Entwurf ergänzt',
                )
              }
            >
              <Plus />
              Als Beispiel vorschlagen
            </button>
          )}
        </>
      )}
      {active &&
        view.access.write &&
        view.additions.map((a) => (
          <button
            key={a.section}
            disabled={busy}
            onClick={() => act('removeEdit', { section: a.section }, 'Beispiel zurückgenommen')}
          >
            <Undo2 />
            Vorschlag „{a.title}“ zurücknehmen
          </button>
        ))}
    </>
  )
}

function Versions({ view, act, active }) {
  const [versions, set] = useState([])
  const [err, failed] = useState('')
  const [section, select] = useState('')
  const sections = view.versions.incoming?.page.sections.filter((s) => s.text) ?? []
  useEffect(() => {
    api('history', { draft: view.draft.id, page: view.selected.id })
      .then(set)
      .catch((e) => failed(e.message))
  }, [view.selected.id])
  return (
    <>
      {err && <Notice bad>{err}</Notice>}
      {view.draft.restored && (
        <button onClick={() => act('discardRestore', {}, 'Wiederherstellung verworfen')}>
          Wiederherstellung verwerfen
        </button>
      )}
      {active && view.access.write && (
        <label>
          Wiederherstellen
          <select value={section} onChange={(e) => select(e.target.value)}>
            <option value="">Ganze Seite</option>
            {sections.map((s) => (
              <option key={s.name ?? 'intro'} value={s.name ?? 'intro'}>
                {s.text.match(/^## (.+)/m)?.[1] ?? s.name ?? 'Einleitung'}
              </option>
            ))}
          </select>
        </label>
      )}
      {versions.map((v) => (
        <div className="thread" key={v.id}>
          <strong>{v.title}</strong>
          <small>
            {v.author} · {date(v.date)}
          </small>
          {active && view.access.write && (
            <button
              onClick={() =>
                act('restore', { version: v.id, section }, 'Frühere Fassung zur Prüfung geladen')
              }
            >
              Als Vorschlag verwenden
            </button>
          )}
        </div>
      ))}
    </>
  )
}
const panels = {
  fields: ['Änderungen', Fields],
  images: ['Bilder', Images],
  talk: ['Gespräch', Talk],
  notes: ['Meine Notizen', Notes],
  team: ['Zusammenarbeit', Team],
  stories: ['Stories', Stories],
  history: ['Verlauf', Versions],
}
export function Details(ctx) {
  const [title, Panel] = panels[ctx.panel]
  return (
    <aside className="details" aria-label={title}>
      <header>
        <h2>{title}</h2>
        <IconButton title="Bereich schliessen" onClick={() => ctx.openPanel('')}>
          <X />
        </IconButton>
      </header>
      <div className="stack">
        <Panel {...ctx} />
      </div>
    </aside>
  )
}

export function Decision({
  simulation,
  hint,
  view,
  sys,
  modal,
  setModal,
  close,
  act,
  openPanel,
  resultReady,
  changed,
  busy,
  navigate,
  error,
}) {
  const { selected, draft, access } = view
  const [note, setNote] = useState('')
  const [confirmed, sign] = useState(false)
  const [deploy, toggle] = useState(false)
  const blocked = !!view.errors.length || changed || busy
  const activeReview = modal === 'decision'
  const submit = async (action, args = {}, msg) => {
    if (await act(action, args, msg)) close()
  }
  const pages = view.rows.filter((p) => p.required)
  const integration = modal === 'integrate'
  const ask = modal === 'clarify'
  const combined =
    access.publish &&
    sys.deploy &&
    (sys.kind === 'files' || sys.capabilities.direct) &&
    sys.capabilities.integrate &&
    (view.complete || (view.needed === view.approved + 1 && selected.required && !selected.approval))
  const titles = {
    decision: 'Freigabe prüfen',
    integrate: 'Geprüfte Änderungen übernehmen',
    close: 'Entwurf schliessen?',
    publish: 'Auslieferung starten',
    clarify: 'Änderungen anfordern',
  }
  return (
    <Dialog title={titles[modal]} close={close}>
      {error && <Notice bad>{error}</Notice>}
      {!simulation && (
        <p className="kicker">
          {sys.title} · {draft.title}
        </p>
      )}
      {activeReview || ask ? (
        <>
          <h3>
            {selected.title} <Status status={selected.status} />
          </h3>
          {!ask && (
            <>
              <p>
                {simulation
                  ? 'Die Freigabe gilt nur in dieser Demo.'
                  : 'Du prüfst die Seite mit Beispielen und Bildern. Das Original ändert sich erst bei der Übernahme.'}
              </p>
              {hint && <Notice>{hint}</Notice>}
              {(view.errors.length > 0 || view.pending + view.open > 0) && (
                <Notice bad>
                  {view.errors[0] || 'Bitte zuerst alle offenen Entscheidungen und Rückfragen klären.'}
                </Notice>
              )}
              {view.complete && (
                <Notice>Alle Seiten sind geprüft. Bitte den aktualisierten Gesamtstand bestätigen.</Notice>
              )}
              {access.publish && (
                <label className="inline">
                  <input type="checkbox" checked={confirmed} onChange={(e) => sign(e.target.checked)} />
                  Ich habe das Ergebnis geprüft.
                </label>
              )}
              {combined && (
                <label className="inline">
                  <input type="checkbox" checked={deploy} onChange={(e) => toggle(e.target.checked)} />
                  Alle {view.needed} geprüften Seiten übernehmen und ausliefern
                </label>
              )}
              {!resultReady && <p className="muted">Die aktuelle Vorschau muss vollständig vorliegen.</p>}
            </>
          )}
          {ask && (
            <label>
              Was soll sich ändern?
              <textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} maxLength={4000} />
            </label>
          )}
          <footer>
            {ask ? (
              <>
                <button onClick={close}>Abbrechen</button>
                <button
                  className="primary"
                  disabled={busy || !note.trim()}
                  onClick={() => submit('clarify', { text: note }, 'Rückfrage gespeichert')}
                >
                  Änderungen anfordern
                </button>
              </>
            ) : (
              <>
                {!simulation && (
                  <button disabled={blocked} onClick={() => setModal('clarify')}>
                    Änderungen anfordern
                  </button>
                )}
                {access.publish ? (
                  <button
                    className="primary"
                    disabled={!confirmed || blocked || !resultReady || !!(view.pending + view.open)}
                    onClick={() =>
                      submit(
                        view.complete ? 'confirm' : 'approve',
                        { seen: view.proof, deploy },
                        deploy ? 'Auslieferung angefordert' : 'Freigabe gespeichert',
                      )
                    }
                  >
                    <Check />
                    {deploy
                      ? 'Freigeben und veröffentlichen'
                      : view.complete
                        ? 'Stand bestätigen'
                        : combined
                          ? 'Nur freigeben'
                          : 'Seite freigeben'}
                  </button>
                ) : (
                  access.write && (
                    <button
                      className="primary"
                      disabled={blocked}
                      onClick={() => submit('request', {}, 'Zur Prüfung gegeben')}
                    >
                      Zur Prüfung geben
                    </button>
                  )
                )}
              </>
            )}
          </footer>
        </>
      ) : (
        <>
          {modal === 'close' ? (
            <p>
              {draft.members.map((m) => who(view, m)).join(', ')} können den Entwurf im Archiv wiederfinden.
              Die externe Arbeit bleibt erhalten.
            </p>
          ) : (
            <p>
              {integration
                ? 'Genau diese Fassung wird im Projekt gespeichert.'
                : 'Die integrierte Fassung wird an die Auslieferung übergeben.'}{' '}
              {integration && !sys.deploy && 'Die Veröffentlichung erfolgt separat.'}
            </p>
          )}
          {pages.map((p) => (
            <button key={p.id} className="option" onClick={() => navigate(p.id)}>
              {p.title}
              <Status status={p.status} />
            </button>
          ))}
          {integration && sys.deploy && (
            <label className="inline">
              <input type="checkbox" checked={deploy} onChange={(e) => toggle(e.target.checked)} />
              Anschliessend veröffentlichen
            </label>
          )}
          <footer>
            <button onClick={close}>Abbrechen</button>
            {modal === 'close' ? (
              <button
                className="primary"
                disabled={busy}
                onClick={() => submit('close', {}, 'Entwurf geschlossen')}
              >
                Schliessen
              </button>
            ) : (
              <button
                className="primary"
                disabled={blocked}
                onClick={() =>
                  submit(modal, { deploy }, integration ? 'Stand übergeben' : 'Auslieferung angefordert')
                }
              >
                {integration ? (deploy ? 'Übernehmen und veröffentlichen' : 'Übernehmen') : 'Veröffentlichen'}
              </button>
            )}
          </footer>
        </>
      )}
    </Dialog>
  )
}
export function Actions({ view, sys, data, act, setModal, openPanel, close, active, busy, error }) {
  const { draft, access, selected } = view
  function tool(name) {
    openPanel(name)
    close()
  }
  const submit = async (action) => {
    if (await act(action)) close()
  }
  return (
    <Dialog title={draft.title} close={close}>
      {error && <Notice bad>{error}</Notice>}
      <p>
        {draft.status} · {view.approved} von {view.needed} Seiten geprüft
      </p>
      {draft.external && <Notice>{draft.external}</Notice>}
      {draft.proposal && <Notice>{draft.proposal.message ?? 'Externe Prüfung erforderlich.'}</Notice>}
      {draft.delivery?.error && <Notice bad>{draft.delivery.error}</Notice>}
      {draft.delivery?.waiting && (
        <Notice>Die Auslieferung läuft. Der neue Stand ist noch nicht bestätigt.</Notice>
      )}
      {draft.delivery?.previous && <small>Aktive Ausgabe · {draft.delivery.previous.slice(0, 12)}</small>}
      <button className="option" onClick={() => tool('team')}>
        <Layers />
        Zusammenarbeit und Übergabe
      </button>
      {view.library && (
        <button className="option" onClick={() => tool('stories')}>
          <BookOpen />
          Stories ausprobieren
        </button>
      )}
      {sys.capabilities.history && (
        <button className="option" onClick={() => tool('history')}>
          <History />
          Verlauf ansehen
        </button>
      )}
      {active && access.write && view.versions.result && !selected.required && (
        <button className="option" disabled={busy} onClick={() => submit('includePage')}>
          <Plus />
          Seite zur Prüfung aufnehmen
        </button>
      )}
      {active && access.write && selected.included && !selected.changes && (
        <button className="option" disabled={busy} onClick={() => submit('excludePage')}>
          <Undo2 />
          Seite aus der Prüfung nehmen
        </button>
      )}
      {active && access.write && selected.required && (
        <button className="option" disabled={busy} onClick={() => submit('request')}>
          <Send />
          Zur Prüfung geben
        </button>
      )}
      {active && access.review && selected.required && (
        <button className="option" onClick={() => setModal('clarify')}>
          <CircleHelp />
          Änderungen anfordern
        </button>
      )}
      {draft.state === 'submitted' && access.publish && (
        <button className="option" onClick={() => submit('checkProposal')}>
          <RefreshCw />
          {draft.proposal.retry ? 'Antrag erneut bestätigen' : 'Stand des Antrags prüfen'}
        </button>
      )}
      {draft.state === 'integrated' && !draft.followUp && sys.deploy && access.publish && (
        <button className="option" onClick={() => setModal('publish')}>
          <PackageCheck />
          Veröffentlichen
        </button>
      )}
      {active && (access.publish || data.user.id === draft.owner) && (
        <button className="option" onClick={() => setModal('close')}>
          <X />
          Entwurf schliessen
        </button>
      )}
      {draft.state === 'closed' && (access.publish || data.user.id === draft.owner) && (
        <button className="option" onClick={() => submit('reopen')}>
          <Undo2 />
          Entwurf wieder öffnen
        </button>
      )}
    </Dialog>
  )
}
