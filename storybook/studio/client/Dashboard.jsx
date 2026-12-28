import React, { useEffect, useState, useMemo } from 'react'
import {
  ChevronRight,
  FileText,
  FolderOpen,
  Layers,
  Plus,
  Search,
  SlidersHorizontal,
  MessageCircle,
  Inbox,
  ArrowLeft,
  ListTree,
  PanelsTopLeft,
} from 'lucide-react'
import { Dialog, Notice, Status, api, date, types } from './shared'
import { findSections, searchPage, normal } from '../../portal/search'

export function Dashboard({ data, system, sys, list, open, setModal, act }) {
  const [q, set] = useState('')
  const [status, filter] = useState('')
  const [person, who] = useState('')
  const [all, expand] = useState(false)
  const [archive, archived] = useState(false)
  const [filtersOpen, showFilters] = useState(false)
  const filters = [status, person, all].filter(Boolean).length
  const entry = new URLSearchParams(location.search).get('page')
  const matches = data.drafts.filter(
    (d) => d.system === system && d.pages.includes(entry) && d.state === 'active',
  )
  const scope =
    entry && !archive && !all && matches.length
      ? matches
      : data.drafts.filter((d) => all || d.system === system)
  const drafts = scope.filter(
    (d) =>
      normal([d.title, d.origin, d.system].join(' ')).includes(normal(q)) &&
      (!status || d.status === status) &&
      (!person || d.members.includes(person)) &&
      archive === ['closed', 'integrated', 'published'].includes(d.state),
  )
  const author = data.user.roles.some((role) => ['author', 'agent', 'publisher'].includes(role))
  return (
    <main className="dashboard">
      <div className="dashboard-inner">
        <header>
          <div>
            <span className="kicker">
              <Layers />
              {all ? 'Alle Systeme' : sys?.title}
            </span>
            <h1>{archive ? 'Archiv' : 'Entwürfe'}</h1>
          </div>
          {author && sys ? (
            <button className="primary" onClick={() => setModal('new')}>
              <Plus />
              Neuer Entwurf
            </button>
          ) : (
            data.user.roles.includes('admin') && (
              <button className="primary" onClick={() => setModal('add')}>
                <Plus />
                System anlegen
              </button>
            )
          )}
        </header>
        <div className="filters">
          <label className="input-icon">
            <Search />
            <input
              type="search"
              aria-label="Entwürfe durchsuchen"
              value={q}
              onChange={(e) => set(e.target.value)}
              placeholder="In Entwürfen suchen"
            />
          </label>
          <button
            aria-expanded={filtersOpen}
            aria-controls="draft-filters"
            onClick={() => showFilters(!filtersOpen)}
          >
            <SlidersHorizontal /> Filter{filters > 0 && <small>{filters}</small>}
          </button>
          <button
            onClick={() => {
              archived(!archive)
              filter('')
            }}
          >
            {archive ? <ArrowLeft /> : <Inbox />}
            {archive ? 'Offen' : 'Archiv'}
          </button>
        </div>
        <div id="draft-filters" className="filters" hidden={!filtersOpen}>
          <label>
            Status
            <select value={status} onChange={(e) => filter(e.target.value)}>
              <option value="">Alle Status</option>
              {[...new Set(scope.map((d) => d.status))].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Person
            <select value={person} onChange={(e) => who(e.target.value)}>
              <option value="">Alle Beteiligten</option>
              {[...new Set(scope.flatMap((d) => d.members))].map((id) => (
                <option key={id} value={id}>
                  {id === data.user.id
                    ? 'Meine Entwürfe'
                    : (data.people?.find((p) => p.id === id)?.name ?? id)}
                </option>
              ))}
            </select>
          </label>
          {data.systems.length > 1 && (
            <button aria-pressed={all} onClick={() => expand(!all)}>
              Alle Systeme
            </button>
          )}
          {filters > 0 && (
            <button
              onClick={() => {
                filter('')
                who('')
                expand(false)
              }}
            >
              Zurücksetzen
            </button>
          )}
        </div>
        {entry && !all && !archive && (
          <Notice>
            {matches.length
              ? 'Mehrere Entwürfe betreffen diese Seite. Wähle den passenden Vorschlag.'
              : 'Für diese Seite liegt noch kein offener Vorschlag vor. Wähle einen bestehenden Entwurf oder beginne einen neuen.'}
          </Notice>
        )}
        <div className="draft-table">
          {drafts.map((d) => (
            <button
              className="draft"
              key={d.id}
              onClick={() => open(d.id, entry, new URLSearchParams(location.search).get('section'), true)}
            >
              <FileText />
              <span>
                <strong>{d.title}</strong>
                <small>
                  {all && data.systems.find((s) => s.id === d.system)?.title + ' · '}
                  {d.pages.length} {d.pages.length === 1 ? 'Seite' : 'Seiten'} ·{' '}
                  {d.assigned === data.user.id ? 'Mir zugewiesen' : d.origin}
                </small>
              </span>
              {d.pending > 0 && (
                <span>
                  <MessageCircle />
                  {d.pending}
                </span>
              )}
              <span className="grow" />
              <span className="tag">{d.status}</span>
              <time>{date(d.updated)}</time>
              <ChevronRight />
            </button>
          ))}
          {!drafts.length && (
            <div className="empty">
              <FolderOpen />
              <h2>Keine passenden Entwürfe</h2>
              <p>
                {archive
                  ? 'Hier findest du abgeschlossene Prüfungen.'
                  : 'Öffne eine vorhandene Arbeitskopie oder lege einen Entwurf an.'}
              </p>
            </div>
          )}
        </div>
        {data.demo && (
          <p className="muted">Lokale Demo · Alle Änderungen bleiben in einer separaten Kopie.</p>
        )}
      </div>
    </main>
  )
}

export function NewDraft({ sys, system, act, busy, close, error }) {
  const [title, setTitle] = useState('')
  const [sources, setSources] = useState(sys.inputs ?? [])
  const [source, setSource] = useState('')
  const [issue, setIssue] = useState('')
  useEffect(() => {
    if (sys.kind === 'git')
      api('sources', { system })
        .then(setSources)
        .catch((e) => setIssue(e.message))
  }, [system])
  return (
    <Dialog title="Neuer Entwurf" close={close}>
      <form
        onSubmit={async (e) => {
          e.preventDefault()
          const page = new URLSearchParams(location.search).get('page') ?? undefined
          if (
            await act(
              'create',
              { title, system, page, include: Boolean(page && !source), input: source || undefined },
              'Entwurf geöffnet',
            )
          )
            close()
        }}
      >
        <p>{sys.title} · Zusammengehörige Seiten gemeinsam prüfen.</p>
        <label>
          Titel
          <input
            autoFocus
            required
            value={title}
            maxLength={100}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Was soll sich ändern?"
          />
        </label>
        <label>
          Ausgangslage
          <select value={source} onChange={(e) => setSource(e.target.value)}>
            <option value="">Neue Arbeitskopie vom aktuellen Stand</option>
            {sources.map((s) => (
              <option value={s.id} key={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
        <Notice>
          {source
            ? 'Studio vergleicht den vorhandenen Vorschlag mit dem aktuellen Stand.'
            : 'Der Entwurf bleibt privat, bis du ihn mit anderen teilst. Das Original bleibt unverändert.'}
        </Notice>
        {(issue || error) && <Notice bad>{issue || error}</Notice>}
        <footer>
          <button type="button" onClick={close}>
            Abbrechen
          </button>
          <button disabled={busy} className="primary">
            Entwurf öffnen
          </button>
        </footer>
      </form>
    </Dialog>
  )
}
export function SystemForm({ act, busy, close, error }) {
  const [name, set] = useState('')
  const [custom, editId] = useState(null)
  const slug = normal(name)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  const generated = (/^[a-z].+/.test(slug) ? slug : 'system-' + slug).slice(0, 48).replace(/-+$/, '')
  const key = custom ?? generated
  return (
    <Dialog title="Design-System anlegen" close={close}>
      <form
        className="system-form"
        onSubmit={async (e) => {
          e.preventDefault()
          if (
            await act(
              'addSystem',
              { title: name, system: key, profile: e.target.elements.profile.value },
              'Design-System angelegt',
            )
          )
            close()
        }}
      >
        <label>
          Name
          <input value={name} required autoFocus maxLength={70} onChange={(e) => set(e.target.value)} />
        </label>
        {custom === null ? (
          <div className="system-id">
            <span>{name.trim() ? 'Kennung · ' + key : 'Die Kennung entsteht aus dem Namen.'}</span>
            <button type="button" onClick={() => editId(name.trim() ? key : '')}>
              Ändern
            </button>
          </div>
        ) : (
          <label>
            Kennung
            <input
              autoFocus
              value={key}
              required
              maxLength={48}
              pattern="[a-z][a-z0-9\-]+"
              aria-describedby="key-hint"
              onChange={(e) => editId(e.target.value)}
            />
            <small id="key-hint">
              Mit einem Kleinbuchstaben beginnen. Danach Kleinbuchstaben, Zahlen oder Bindestriche.
            </small>
          </label>
        )}
        <fieldset>
          <legend>Womit möchtest du starten?</legend>
          <label>
            <input type="radio" name="profile" value="empty" defaultChecked />
            <ListTree aria-hidden="true" />
            <span>
              Leere Kapitel<small>Ein Systemstart und fünf Kapitel für deine eigenen Inhalte.</small>
            </span>
          </label>
          <label>
            <input type="radio" name="profile" value="starter" />
            <PanelsTopLeft aria-hidden="true" />
            <span>
              Mit Beispielseiten
              <small>
                Zusätzlich drei Einstiege nach Aufgabe, vier Layout-Unterkapitel und fünf Fachseiten zum
                Anpassen.
              </small>
            </span>
          </label>
        </fieldset>
        <p>
          Beide Varianten enthalten die festen Vorlagen für Systemstart, Grundlagen, Layouts, Patterns,
          Leitfäden und Komponenten.
        </p>
        {error && <Notice bad>{error}</Notice>}
        <footer>
          <button type="button" onClick={close}>
            Abbrechen
          </button>
          <button disabled={busy} className="primary">
            Anlegen
          </button>
        </footer>
      </form>
    </Dialog>
  )
}
export function Finder({ data, view, sys, close, navigate, open }) {
  const [pages, setPages] = useState([])
  const [err, issue] = useState('')
  const [query, find] = useState('')
  const [type, filter] = useState('')
  const [chapter, scope] = useState('')
  const [cursor, move] = useState(0)
  useEffect(() => {
    if (view)
      api('search', { draft: view.draft.id })
        .then((items) => setPages(items.map((p) => searchPage(p, sys.id))))
        .catch((e) => issue(e.message))
  }, [view?.draft.id])
  const hits = useMemo(
    () =>
      view
        ? findSections(pages, query, { type, chapter, system: sys.id }).slice(0, 40)
        : data.drafts.filter((d) => normal(d.title).includes(normal(query))),
    [query, type, chapter, pages],
  )
  const choose = (item) => (view ? navigate(item.id, item.section) : open(item.id))
  useEffect(() => {
    document.getElementById('result-' + cursor)?.scrollIntoView({ block: 'nearest' })
  }, [cursor])
  return (
    <Dialog title={view ? 'Im Entwurf suchen' : 'Alle Entwürfe durchsuchen'} close={close} wide>
      <div className="filters">
        <label className="input-icon">
          <Search />
          <input
            autoFocus
            type="search"
            placeholder="Suchbegriff oder Frage"
            aria-label="Suchbegriff"
            value={query}
            onChange={(e) => {
              find(e.target.value)
              move(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && hits[cursor]) choose(hits[cursor])
              if (['ArrowUp', 'ArrowDown'].includes(e.key) && hits.length) {
                e.preventDefault()
                move((cursor + hits.length + (e.key === 'ArrowUp' ? -1 : 1)) % hits.length)
              }
            }}
          />
        </label>
        {view && (
          <>
            <select
              aria-label="Kapitel"
              onChange={(e) => {
                scope(e.target.value)
                move(0)
              }}
            >
              <option value="">Alle Kapitel</option>
              {[...new Set(pages.map((p) => p.chapter))].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select
              aria-label="Seitentyp"
              onChange={(e) => {
                filter(e.target.value)
                move(0)
              }}
            >
              <option value="">Alle Seitentypen</option>
              {Object.entries(types).map(([k, t]) => (
                <option key={k} value={k}>
                  {t}
                </option>
              ))}
            </select>
          </>
        )}
      </div>
      <p className="muted" role="status">
        {view && sys.title + ' · Ergebnis · '}
        {hits.length} Treffer
      </p>
      <div className="results">
        {err && <Notice bad>{err}</Notice>}
        {hits.map((p, i) => (
          <button
            className="option"
            id={'result-' + i}
            data-focus={cursor === i}
            key={p.id}
            onClick={() => choose(p)}
          >
            <FileText />
            <span>
              <strong>{p.title}</strong> {p.heading && ' · ' + p.heading}
              <small>{p.snippet ?? p.status}</small>
            </span>
          </button>
        ))}
      </div>
    </Dialog>
  )
}
