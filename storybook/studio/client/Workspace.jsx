import React, { lazy, Suspense, useState, useRef, useEffect } from 'react'
import { Check, ChevronRight, CircleHelp, Layers, Plus, Inbox, BookOpen } from 'lucide-react'
import { Status, IconButton, statusFor, api } from './shared'
import { Canvas } from './Canvas'
import { Details, Decision, Actions } from './ReviewTools'
import { PageTools, ReviewBar } from './ReviewBar'
const Editor = __EDITOR__ ? lazy(() => import('./Editor')) : null

function TreePage({ row, selected, navigate, depth, all }) {
  const children = all.filter((p) => p.parent === row.id)
  const [open, expand] = useState(false)
  useEffect(() => {
    if (
      children.some((c) => c.id === selected.id || all.some((p) => p.id === selected.id && p.parent === c.id))
    )
      expand(true)
  }, [selected.id])
  return (
    <li>
      <div className="nav-row" data-current={row.id === selected.id} style={{ '--level': depth }}>
        {children.length > 0 ? (
          <button
            className="chevron"
            aria-label={row.title + ' auf- oder zuklappen'}
            aria-expanded={open}
            onClick={() => expand(!open)}
          >
            <ChevronRight />
          </button>
        ) : (
          <span className="indent" />
        )}
        <button
          className="nav-item"
          data-page={row.id}
          onClick={() => navigate(row.id)}
          aria-current={row.id === selected.id ? 'page' : undefined}
        >
          <Status status={row.status} compact />
          <span>{row.title}</span>
        </button>
      </div>
      {children.length > 0 && open && (
        <ul>
          {children.map((p) => (
            <TreePage key={p.id} row={p} {...{ selected, navigate, depth: depth + 1, all }} />
          ))}
        </ul>
      )}
    </li>
  )
}

function Tree({ view, navigate, setModal, list, showNav, openPanel, data, mode }) {
  const { selected, draft } = view
  const rows = view.rows.map((r) => ({ ...r, status: statusFor(r, mode) }))
  const home = rows.find((p) => p.role === 'home')
  const changes = rows.filter((r) => r.changes || r.required || r.questions)
  const inDraft = changes.some((r) => r.id === selected.id)
  const [browse, setBrowse] = useState(!inDraft)
  useEffect(() => {
    if (!inDraft) setBrowse(true)
  }, [inDraft])

  const others = data.drafts.filter(
    (d) =>
      d.id !== draft.id && d.system === draft.system && d.state === 'active' && d.pages.includes(selected.id),
  )
  return (
    <>
      <button className="shade" aria-label="Navigation schliessen" onClick={() => showNav(false)} />
      <aside id="tree">
        <div className="tree-top">
          <button onClick={() => list()}>
            <Inbox />
            Alle Entwürfe
          </button>
          {data.user.roles.some((r) => ['author', 'agent', 'publisher'].includes(r)) && (
            <IconButton title="Neuer Entwurf" onClick={() => setModal('new')}>
              <Plus />
            </IconButton>
          )}
        </div>
        <nav aria-label="Seiten im Entwurf">
          <h3>
            In diesem Entwurf <span>{changes.length}</span>
          </h3>
          {changes.map((r) => (
            <button
              className="draft-page"
              data-current={selected.id === r.id}
              aria-current={selected.id === r.id ? 'page' : undefined}
              key={r.id}
              onClick={() => navigate(r.id)}
            >
              <Status compact status={r.status} />
              <span>
                {r.title}
                {r.deleted ? ', entfernt' : ''}
              </span>
              <span className="grow" />
              {r.status === 'checked' ? (
                <Check />
              ) : r.questions ? (
                <CircleHelp />
              ) : (
                <small>{r.changes || 'Keine Änderungen'}</small>
              )}
            </button>
          ))}
          {!changes.length && (
            <div className="tree-hint">Änderungen an der Arbeitskopie erscheinen hier.</div>
          )}
          {others.map((d) => (
            <p key={d.id} className="tree-hint">
              Ebenfalls in „{d.title}“
            </p>
          ))}
          <div className="tree-line" />
          <button
            className="browse-book"
            aria-expanded={browse}
            aria-controls="handbook-pages"
            onClick={() => setBrowse(!browse)}
          >
            <BookOpen /> Handbuch <ChevronRight />
          </button>
          <div id="handbook-pages" hidden={!browse}>
            {home && (
              <button
                className="draft-page"
                data-page={home.id}
                data-current={selected.id === home.id}
                aria-current={selected.id === home.id ? 'page' : undefined}
                onClick={() => navigate(home.id)}
              >
                <Status compact status={home.status} />
                <span>{home.title}</span>
              </button>
            )}
            <ul>
              {rows
                .filter((p) => p.role === 'chapter')
                .map((p) => (
                  <TreePage key={p.id} row={p} {...{ selected, navigate, depth: 0, all: rows }} />
                ))}
            </ul>
          </div>
        </nav>
        <div className="tree-bottom">
          {view.needed > 0 && (
            <>
              <div className="progress-label">
                Freigaben{' '}
                <span>
                  {view.approved} von {view.needed}
                </span>
              </div>
              <progress max={view.needed} value={view.approved} />
            </>
          )}
          <button onClick={() => openPanel('team')}>
            <Layers />
            {data.demo ? 'Lokale Arbeitskopie' : 'Zusammenarbeit'}
            <ChevronRight />
          </button>
        </div>
      </aside>
    </>
  )
}

const labels = {
  take: 'Entwurf gewählt',
  keep: 'Original bleibt',
  auto: 'Vorschlag vorausgewählt',
  ask: 'Zu klären',
  open: 'Beide Seiten geändert',
}
export function Workspace(ctx) {
  const {
    view,
    nav,
    showNav,
    navigate,
    act,
    modal,
    setModal,
    dirty,
    guard,
    changed,
    busy,
    anchor,
    data,
    sys,
  } = ctx
  const { selected, draft, changes, access } = view
  const [mode, switchTo] = useState('compare')
  const [live, preview] = useState(null)
  const [panel, showPanel] = useState('')
  const [index, point] = useState(0)
  const [jump, setJump] = useState(0)
  const [sync, together] = useState(true)
  const [loaded, rendered] = useState({})
  const [returnMode, setReturnMode] = useState('compare')

  const bridge = useRef({})
  const active = draft.state === 'active'
  const canEdit =
    active && data.editor && Editor && access.write && view.versions.incoming && !view.stale.length
  useEffect(() => ctx.showVersion(mode), [mode])
  const peers = changes.filter((c) => c.kind === 'text' || c.kind === 'example')
  const ordered = [...peers, ...changes.filter((c) => !peers.includes(c))]
  const position = Math.min(index, ordered.length - 1)
  const focus = ordered[position]
  const [section, selectSection] = useState(anchor?.section)
  const targetKeys = view.versions
  const sides = mode === 'compare' ? ['target', 'incoming'] : [mode]
  const keyFor = (side) => [side, selected.id, targetKeys[side]?.stamp].join('/')
  const resultReady = loaded[keyFor('result')] || selected.deleted
  const next = view.rows.find((r) => r.required && r.status !== 'checked' && r.id !== selected.id)
  const goto = (i, scroll = true) => {
    if (!ordered.length || dirty) return
    if (mode !== 'compare') setMode('compare')
    const n = (i + ordered.length) % ordered.length
    point(n)
    selectSection(ordered[n]?.section)
    ctx.trackSection(ordered[n]?.section)
    api('position', { draft: draft.id, page: selected.id, selection: ordered[n].key }).catch(() => {
      ctx.announce('Die Leseposition konnte nicht gesichert werden.')
    })
    if (scroll) setJump((j) => j + 1)
  }
  useEffect(() => {
    const previous = view.mine[selected.id]?.selection
    const match = ordered.findIndex((c) =>
      anchor?.section ? c.section === anchor.section : c.key === previous,
    )
    const initial =
      match >= 0
        ? match
        : Math.max(
            ordered.findIndex((c) => c.decision === 'open'),
            0,
          )
    point(initial)
    selectSection(anchor?.section ?? ordered[initial]?.section)
    ctx.trackSection(anchor?.section ?? ordered[initial]?.section)
    setJump(anchor?.section || match >= 0 ? Date.now() : 0)
    if (!view.hasBase) switchTo('incoming')
    else if (!ordered.length) switchTo('result')
    else switchTo('compare')
    if (!dirty) showPanel('')
  }, [selected.id, anchor?.when])
  function openPanel(name) {
    if (!guard()) return
    ctx.setDirty(false)
    if (panel === 'editor') switchTo(returnMode)
    else if (name === 'editor') {
      setReturnMode(mode)
      switchTo('incoming')
    }
    showPanel((prev) => (name === prev ? '' : name))
  }
  function setMode(name) {
    if (panel && !guard()) return
    if (panel) {
      ctx.setDirty(false)
      showPanel('')
    }
    switchTo(name)
  }
  async function choose(choice, item = focus) {
    if (!item) return
    if (
      await act(
        'select',
        { choice, key: item.key },
        choice === 'reset' ? 'Auswahl zurückgenommen' : labels[choice],
      )
    ) {
      if (choice === 'ask') openPanel('talk')
    }
  }
  const evaluate = () => {
    if (!guard()) return
    ctx.setDirty(false)
    showPanel('')
    if (mode !== 'result' && access.publish) {
      switchTo('result')
    } else setModal('decision')
  }
  const ctx2 = {
    ...ctx,
    preview,
    focus,
    ordered,
    panel,
    openPanel,
    choose,
    setMode,
    goto,
    resultReady,
    canEdit,
    mode,
    evaluate,
    section,
    active,
  }
  const showBar = (!panel || panel === 'fields') && view.hasBase
  const choice = mode === 'compare' &&
    focus &&
    active &&
    access.review && {
      choose,
      decision: focus.decision,
      disabled: changed || dirty,
      busy,
    }
  const status = statusFor(selected, mode)
  const frameReady = (side, ok) => rendered((prev) => ({ ...prev, [keyFor(side)]: ok }))
  return (
    <main className={'studio' + (nav ? ' has-nav' : '') + (panel ? ' has-panel' : '')}>
      {nav && <Tree {...ctx2} />}
      <div className="desk">
        <header className="page-heading">
          <div className="identity">
            <div>
              <h1 title={selected.title}>{selected.title}</h1>
              {ctx.briefHint && mode === 'compare' ? (
                <span className="status" data-status="clarify" role="status" title={ctx.hint}>
                  {ctx.briefHint}
                </span>
              ) : (
                (!ctx.simulation || status !== 'unassigned') && <Status status={status} />
              )}
            </div>
          </div>
          <PageTools {...ctx2} sync={sync} setSync={together} />
        </header>
        {ctx.hint && mode === 'result' && (
          <p role="status" className="banner">
            {ctx.hint}
          </p>
        )}
        {!active && (
          <div className="banner">
            {draft.status}
            {draft.followUp &&
              '. Der aktuelle Stand ist nicht bestätigt. Bitte die neueste Fassung in einem neuen Entwurf prüfen.'}{' '}
            {draft.delivery?.error
              ? ': Auslieferung prüfen'
              : draft.delivery?.waiting
                ? ': Auslieferung läuft'
                : ''}
            <button onClick={() => setModal('actions')}>Details</button>
          </div>
        )}
        {view.errors.length > 0 && (
          <div className="banner bad" role="alert">
            <span>
              {view.errors[0]} {draft.blocked && 'Letzter vollständiger Stand.'}
            </span>
            <button onClick={() => openPanel('fields')}>Details</button>
          </div>
        )}
        <div className="display">
          <div
            className={'panes mode-' + mode}
            role={choice ? 'group' : undefined}
            aria-label={choice ? 'Fassung wählen: ' + focus.label : undefined}
          >
            {sides.map((side) => (
              <Canvas
                key={keyFor(side)}
                {...{ side, view, bridge, jump, sync, section, live }}
                compare={mode === 'compare'}
                choice={choice}
                highlight={mode === 'compare' && focus}
                onFind={() => setModal('find')}
                onPosition={ctx.trackSection}
                onRender={frameReady}
                onNavigate={navigate}
              />
            ))}
          </div>
          {panel === 'editor' && canEdit && (
            <Suspense fallback={<p>Editor wird geladen …</p>}>
              <Editor key={selected.id} {...ctx2} />
            </Suspense>
          )}
          {panel && panel !== 'editor' && <Details key={panel + selected.id} {...ctx2} />}
        </div>
        {showBar && <ReviewBar {...ctx2} position={position} next={next} labels={labels} />}
      </div>
      {['decision', 'integrate', 'publish', 'close', 'clarify'].includes(modal) && <Decision {...ctx2} />}
      {modal === 'actions' && <Actions {...ctx2} />}
    </main>
  )
}
