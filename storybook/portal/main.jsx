import React, { useEffect, useRef, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { createRoot } from 'react-dom/client'
import { Menu } from '@base-ui/react/menu'
import {
  PanelLeft,
  Search,
  ArrowUpRight,
  ChevronRight,
  Check,
  PanelTop,
  Layers,
  FileText,
  Bookmark,
  BookOpen,
  LayoutGrid,
  Component,
  ChartColumn,
  Shapes,
  CornerDownLeft,
  X,
} from 'lucide-react'
import { Brand, brand, HeaderMenu } from '../view/Header'
import { loadSystem, search, quickLinks, manualEntries } from './index.js'
import { Editorial, Marker, StudioLink, ReviewIndicator, useEditorial } from './editorial'
import './style.css'
import { Home } from './Home'

const Exercise = React.lazy(() => import('./exercises.jsx'))
const manual = manualEntries(__MANUAL__, brand.guide)
const mobile = matchMedia('(max-width: 800px)')
const pathUrl = (item) =>
  '?path=' +
  item.path.split('/').map(encodeURIComponent).join('/') +
  (item.section ? '&section=' + encodeURIComponent(item.section) : '')
const embeddedUrl = (item) =>
  __MANAGER__ +
  pathUrl(item) +
  '&nav=false&arveManager=' +
  __MANAGER_REVISION__ +
  (preference('arve.tools') === 'on' ? '&arveTools=1' : '')
const icons = {
  Handbuch: BookOpen,
  Grundlagen: Shapes,
  Layouts: LayoutGrid,
  Datenvisualisierung: ChartColumn,
  Komponenten: Component,
}
const post = (frame, item) =>
  frame.contentWindow.postMessage(
    { type: 'arve/select', id: item.id, ref: item.ref, viewMode: item.viewMode },
    location.origin,
  )

function Entry({ item, selected, go, children }) {
  return (
    <a
      href={pathUrl(item)}
      aria-current={selected?.path === item.path ? 'page' : undefined}
      onClick={(event) => {
        if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
          event.preventDefault()
          go(item)
        }
      }}
    >
      <Marker item={item} />
      {children}
    </a>
  )
}

function Branch({ node, depth = 0, selected, go }) {
  const active = selected.parts[depth] === node.name
  const docs = node.entries.find((i) => !i.story)
  const rest = node.entries.filter((i) => i !== docs)
  const expandable = rest.length > 0 || node.children.size > 0
  const [open, setOpen] = useState(active)
  useEffect(() => {
    if (active) setOpen(true)
  }, [active, selected.path])
  const Icon = depth === 0 ? icons[node.name] || Layers : null
  const name = (
    <>
      {Icon && <Icon />}
      {node.name}
    </>
  )
  const toggle = (
    <button
      aria-label={node.name + ' auf- oder zuklappen'}
      aria-expanded={open}
      onClick={() => setOpen(!open)}
    >
      {!docs && name}
      <ChevronRight className="chevron" />
    </button>
  )
  return (
    <li className={active ? 'active' : ''}>
      <div className="row">
        {docs && (
          <Entry item={docs} selected={selected} go={go}>
            {name}
          </Entry>
        )}
        {expandable && toggle}
      </div>
      {open && expandable && (
        <ul>
          {[...node.children.values()].map((child) => (
            <Branch
              key={child.name}
              node={child}
              depth={depth + 1}
              selected={active ? selected : { ...selected, parts: [] }}
              go={go}
            />
          ))}
          {rest.map((item) => (
            <li key={item.id}>
              <Entry item={item} selected={selected} go={go}>
                {item.story ? <Bookmark /> : <FileText />}
                {item.story ? item.label : 'Dokumentation'}
              </Entry>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

const types = {
  overview: 'Übersicht',
  component: 'Komponente',
  layout: 'Layout',
  pattern: 'Pattern',
  foundation: 'Grundlage',
  guide: 'Leitfaden',
  story: 'Story',
  docs: 'Dokumentation',
  manual: brand.guide,
}
function Finder({ system, items, go, selected, close }) {
  const dialog = useRef()
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const [filters, filter] = useState({})
  const active = Boolean(query.trim() || Object.values(filters).some(Boolean))
  const hits = active ? search(items, query, filters) : []
  const scopes = [...new Map(items.map((i) => [i.ref ?? 'manual', i.system]))]
  const chapters = [
    ...new Set(
      items.filter((i) => !filters.system || (i.ref ?? 'manual') === filters.system).map((i) => i.parts[0]),
    ),
  ].sort()
  function change(key, value) {
    filter({ ...filters, [key]: value, ...(key === 'system' ? { chapter: '' } : {}) })
    setCursor(0)
  }
  useEffect(() => {
    dialog.current.showModal()
  }, [])
  useEffect(() => {
    dialog.current.querySelector('[data-cursor=true]')?.scrollIntoView({ block: 'nearest' })
  }, [cursor, query])
  useEffect(() => setCursor(0), [items])
  return (
    <dialog
      ref={dialog}
      aria-label="Handbuch durchsuchen"
      onClose={(event) => {
        close()
        // A menu entry that opened the dialog has already unmounted.
        if (document.activeElement === document.body || event.currentTarget.contains(document.activeElement))
          document.querySelector('header .more')?.focus({ preventScroll: true })
      }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <div className="field">
        <Search />
        <input
          type="search"
          autoFocus
          placeholder="Kapitel, Seiten und Stories finden …"
          aria-label="Suchbegriff"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setCursor(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault()
              dialog.current.close()
            }
            if (active && e.key === 'Enter' && hits[cursor]) go(hits[cursor])
            if (hits.length && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
              e.preventDefault()
              setCursor((cursor + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length)
            }
          }}
        />
        <button aria-label="Suche schliessen" onClick={() => dialog.current.close()}>
          <X />
        </button>
      </div>
      <div className="search-filters">
        <select
          aria-label="System filtern"
          value={filters.system ?? ''}
          onChange={(e) => change('system', e.target.value)}
        >
          <option value="">Alle Systeme</option>
          {scopes.map(([ref, name]) => (
            <option key={ref} value={ref}>
              {name}
            </option>
          ))}
        </select>
        <select
          aria-label="Kapitel filtern"
          value={filters.chapter ?? ''}
          onChange={(e) => change('chapter', e.target.value)}
        >
          <option value="">Alle Kapitel</option>
          {chapters.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <select
          aria-label="Seitentyp filtern"
          value={filters.type ?? ''}
          onChange={(e) => change('type', e.target.value)}
        >
          <option value="">Alle Seitentypen</option>
          {Object.entries(types).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div role="status">
        {active
          ? hits.length + ' Treffer · Öffentliche Ausgabe'
          : !selected
            ? 'Design-Systeme und Anleitungen'
            : system
              ? 'Kapitel im Handbuch · ' + system.title
              : brand.guide}
      </div>
      <div className="hits">
        {!active ? (
          <nav aria-label="Kapitel">
            <ul>
              {!selected ? (
                scopes.map(([ref, name]) => (
                  <li key={ref}>
                    <Entry item={items.find((i) => (i.ref ?? 'manual') === ref)} go={go}>
                      {ref === 'manual' ? <BookOpen /> : <Layers />}
                      {name}
                    </Entry>
                  </li>
                ))
              ) : !system ? (
                <ManualTree parent={null} selected={selected} go={go} />
              ) : (
                [...system.root.children.values()].map((node) => (
                  <Branch key={node.name} node={node} selected={selected} go={go} />
                ))
              )}
            </ul>
          </nav>
        ) : (
          hits.map((item, i) => (
            <div data-cursor={i === cursor} key={item.path}>
              <Entry item={item} selected={selected} go={go}>
                {item.story ? <Bookmark /> : <FileText />}
                <span>
                  {item.label}
                  <small>
                    {[item.system, ...item.parts.slice(0, item.story ? undefined : -1), item.heading]
                      .filter(Boolean)
                      .join(' / ')}
                  </small>
                  {(item.snippet || item.summary) && (
                    <small className="summary">{item.snippet || item.summary}</small>
                  )}
                </span>
                {i === cursor && <CornerDownLeft />}
              </Entry>
            </div>
          ))
        )}
        {active && !hits.length && <p>Versuche einen anderen Begriff oder ein Stichwort wie „Speichern“.</p>}
      </div>
    </dialog>
  )
}

function ManualTree({ parent, selected, go }) {
  return manual
    .filter((item) => item.parentFile === parent)
    .map((item) => (
      <li key={item.path}>
        <Entry item={item} selected={selected} go={go}>
          {item.label}
        </Entry>
        {item.pageType === 'overview' && (
          <ul>
            <ManualTree parent={item.file} selected={selected} go={go} />
          </ul>
        )}
      </li>
    ))
}

function nearby(page) {
  const parent = manual.find((item) => item.file === page.parentFile)
  const group = page.pageType === 'overview' ? page : parent
  const back = manual.find((item) => item.file === group.parentFile)
  return [
    ...(back ? [{ item: back, label: back.title, back: true }] : []),
    { item: group, label: group === manual[0] ? 'Übersicht' : group.title },
    ...manual.filter((item) => item.parentFile === group.file).map((item) => ({ item, label: item.title })),
  ]
}

function TextExample({ children, tag }) {
  const ref = useRef()
  const [message, setMessage] = useState('')
  const Tag = tag
  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current.innerText)
      setMessage('Kopiert.')
    } catch {
      setMessage('Bitte den Text markieren und manuell kopieren.')
    }
  }
  return (
    <div className="example-text">
      <Tag ref={ref}>{children}</Tag>
      <button className="copy" onClick={copy}>
        {tag === 'pre' ? 'Code' : 'Text'} kopieren
      </button>
      <span role="status">{message}</span>
    </div>
  )
}

function ManualCode({ children }) {
  const code = React.Children.only(children)
  if (code.props.className === 'language-arve-demo')
    return (
      <React.Suspense fallback={<p>Übung wird geladen …</p>}>
        <Exercise name={String(code.props.children).trim()} />
      </React.Suspense>
    )
  return <TextExample tag="pre">{children}</TextExample>
}

function ManualTable({ children }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabelle">
      <table>{children}</table>
    </div>
  )
}
function ManualQuote({ children }) {
  return <TextExample tag="blockquote">{children}</TextExample>
}

function Manual({ page, previous }) {
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [page])
  const parent = manual.find((item) => item.file === page.parentFile)

  return (
    <article className="manual" aria-labelledby="manual-title" tabIndex={0}>
      <div>
        {previous && (
          <a className="eyebrow" href={pathUrl(previous)}>
            <ChevronRight className="back" />
            Zurück zu {previous.system} · {previous.label}
          </a>
        )}
        <h1 id="manual-title">{page.title}</h1>
        <p className="lead">{page.summary}</p>
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            pre: ManualCode,
            table: ManualTable,
            blockquote: ManualQuote,
            h2: ({ children }) => (
              <h2 id={typeof children === 'string' ? children.toLowerCase().replaceAll(' ', '-') : undefined}>
                {children}
              </h2>
            ),
            a: ({ href, children }) => {
              if (href?.startsWith('#')) return <a href={href}>{children}</a>
              const local = manual.find((m) => m.path === page.links[href])
              const fragment = href?.includes('#') ? '#' + href.split('#')[1] : ''
              return <a href={local ? pathUrl(local) + fragment : href}>{children}</a>
            },
          }}
        >
          {page.body}
        </Markdown>
        {parent && (
          <a className="parent-link" href={pathUrl(parent)}>
            <ChevronRight className="back" />
            {parent.title}
          </a>
        )}
      </div>
    </article>
  )
}

function preference(key, value) {
  try {
    const storage = key === 'arve.nav' ? localStorage : sessionStorage
    if (value === undefined) return storage.getItem(key)
    storage.setItem(key, value)
  } catch {
    // Storage may be disabled. Navigation still works without remembered choices.
  }
}

function useFinder() {
  const [finding, find] = useState(false)
  useEffect(() => {
    function searchShortcut(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        find(true)
      }
    }
    window.addEventListener('keydown', searchShortcut, true)
    return () => window.removeEventListener('keydown', searchShortcut, true)
  }, [])
  return [finding, find]
}

function Landing({ systems, items, unavailable, loading }) {
  const [finding, find] = useFinder()
  return (
    <>
      <Home
        systems={systems}
        unavailable={unavailable}
        loading={loading}
        pathUrl={pathUrl}
        finding={finding}
        onSearch={() => find(true)}
      />
      {finding && (
        <Finder items={items} go={(item) => location.assign(pathUrl(item))} close={() => find(false)} />
      )}
    </>
  )
}

function App({ systems, items, initial, unavailable }) {
  const frame = useRef()
  const [selected, select] = useState(initial)
  const [tools, setTools] = useState(null)
  const [initialUrl] = useState(() => embeddedUrl(initial))
  const [visible, show] = useState(!mobile.matches && preference('arve.nav') !== 'closed')
  const [finding, find] = useFinder()
  const [ready, setReady] = useState(false)
  const reading = selected.viewMode === 'manual'
  const system = systems.find((s) => s.ref === selected.ref)
  const review = useEditorial(system)
  const startSection = new URLSearchParams(location.search).get('section')
  const [position, track] = useState({ path: initial.path, section: startSection })
  const pending = useRef(startSection ? { path: initial.path, section: startSection } : null)
  const documentFrame = useRef()
  function jump() {
    const doc = documentFrame.current
    if (!doc || pending.current?.path !== doc.item.path) return
    doc.source.postMessage(
      { type: 'arve/jump', section: pending.current.section, id: doc.item.id },
      doc.origin,
    )
    track(pending.current)
    pending.current = null
  }
  const toggle = () => {
    if (!mobile.matches) preference('arve.nav', visible ? 'closed' : 'open')
    show(!visible)
  }
  function go(item) {
    find(false)
    if (mobile.matches) show(false)
    if (reading || item.viewMode === 'manual') {
      if (item !== selected) location.assign(pathUrl(item))
      return
    }
    pending.current = item.section ? { path: item.path, section: item.section } : null
    track({ path: item.path, section: item.section })
    if (item.path === selected.path && documentFrame.current?.item.path === item.path && item.section)
      return jump()
    if (ready) post(frame.current, item)
    else frame.current.src = embeddedUrl(item)
  }
  function toggleTools() {
    frame.current.contentWindow.postMessage({ type: 'arve/tools', visible: !tools }, location.origin)
  }
  useEffect(() => {
    function receive({ origin, source, data }) {
      if (['arve/document', 'arve/position'].includes(data?.type)) {
        if (!source || source.parent !== frame.current?.contentWindow) return
        const sys = systems.find(
          (s) => new URL(s.url).origin === origin && s.items.some((i) => !i.story && i.id === data.id),
        )
        const item = sys?.items.find((i) => i.id === data.id && !i.story)
        if (!item) return
        if (data.type === 'arve/document') {
          documentFrame.current = { origin, source, item }
          jump()
        } else if (documentFrame.current?.source === source && typeof data.section === 'string') {
          track({ path: item.path, section: data.section })
        }
        return
      }
      if (origin !== location.origin || source !== frame.current?.contentWindow) return
      if (data?.type === 'arve/search') find(true)
      if (data?.type === 'arve/ready') {
        setReady(true)
        setTools(null)
      }
      if (data?.type === 'arve/toolbar' && typeof data.visible === 'boolean') {
        setTools(data.visible)
        preference('arve.tools', data.visible ? 'on' : 'off')
      }
      if (['arve/ready', 'arve/path'].includes(data?.type)) {
        const item = items.find((i) => i.path === data.path)
        if (item) select(item)
      }
    }
    function keys(e) {
      if (e.key === 'Escape' && mobile.matches) show(false)
    }
    const resize = () => {
      show(!mobile.matches && preference('arve.nav') !== 'closed')
    }
    mobile.addEventListener('change', resize)
    window.addEventListener('message', receive)
    window.addEventListener('keydown', keys, true)
    return () => {
      window.removeEventListener('message', receive)
      window.removeEventListener('keydown', keys, true)
      mobile.removeEventListener('change', resize)
    }
  }, [items])
  useEffect(() => {
    if (!reading) preference('arve.previous', selected.path)
    history.replaceState(
      null,
      '',
      pathUrl({ ...selected, section: position.path === selected.path ? position.section : null }) +
        (review.active ? '&redaktion=1' : '') +
        (reading ? location.hash : ''),
    )
    document.title = [selected.label, system?.title, brand.name].filter(Boolean).join(' · ')
    document.querySelector('nav [aria-current]')?.scrollIntoView({ block: 'nearest' })
  }, [selected, visible, review.active, position])
  const previousPath = reading ? preference('arve.previous') : null
  const previous = items.find((item) => item.ref && item.path === previousPath)
  return (
    <Editorial.Provider value={review.rows}>
      <div className="editorial-frame" data-status={review.rows?.[selected.ref]?.[selected.id]?.status} />
      <header>
        <button
          id="toggle"
          aria-controls="sidebar"
          aria-expanded={visible}
          aria-label="Navigation"
          onClick={toggle}
        >
          <PanelLeft />
        </button>
        <Brand />
        <button className="search" onClick={() => find(true)} aria-label="Suchen">
          <Search />
          <span>Suchen</span>
          <kbd>{navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'} K</kbd>
        </button>
        <HeaderMenu
          dialog={finding}
          onOpen={() => mobile.matches && show(false)}
          indicator={<ReviewIndicator item={selected} review={review} />}
        >
          {reading && (previous || systems.length === 1) && (
            <Menu.LinkItem closeOnClick href={pathUrl(previous ?? systems[0].items[0])}>
              <ChevronRight className="back" />
              <span>Zurück zu {previous?.system ?? systems[0].title}</span>
            </Menu.LinkItem>
          )}
          <Menu.LinkItem closeOnClick href={pathUrl(manual[0])} aria-current={reading ? 'true' : undefined}>
            <BookOpen />
            {brand.guide}
          </Menu.LinkItem>
          {!reading && (
            <Menu.LinkItem closeOnClick target="_blank" rel="noopener" href={__MANAGER__ + pathUrl(selected)}>
              <ArrowUpRight />
              In Storybook öffnen
            </Menu.LinkItem>
          )}
          {selected.viewMode === 'docs' && tools !== null && (
            <Menu.Item onClick={toggleTools}>
              <PanelTop />
              {tools ? 'Werkzeugleiste ausblenden' : 'Werkzeugleiste zeigen'}
            </Menu.Item>
          )}
          <StudioLink
            item={selected}
            section={position.path === selected.path ? position.section : null}
            review={review}
          />
          {systems.length > 1 && (
            <>
              <Menu.Separator />
              <Menu.Group>
                <Menu.GroupLabel className="menu-label">Design-Systeme</Menu.GroupLabel>
                {systems.map((s) => (
                  <Menu.Item
                    key={s.ref}
                    onClick={() => go(s.items[0])}
                    aria-current={s === system ? 'true' : undefined}
                  >
                    <Layers />
                    {s.title}
                    {s === system && <Check className="selected-system" />}
                  </Menu.Item>
                ))}
              </Menu.Group>
            </>
          )}
        </HeaderMenu>
      </header>
      <main>
        {visible && <button className="shade" aria-label="Navigation schliessen" onClick={toggle} />}
        <aside id="sidebar" hidden={!visible}>
          <h2>{reading ? 'Anleitungen' : system.title}</h2>
          <button className="chapters" onClick={() => find(true)}>
            Kapitel öffnen
            <Search />
          </button>
          {unavailable.map((name) => (
            <p key={name}>{name} ist nicht erreichbar.</p>
          ))}
          <nav aria-label="Schnellzugriff">
            {(reading ? nearby(selected) : quickLinks(system, selected)).map(
              ({ item, label, back, variant }) => (
                <Entry key={item.path} item={item} selected={selected} go={go}>
                  {back && <ChevronRight className="back" />}
                  {variant && <Bookmark />}
                  {label}
                </Entry>
              ),
            )}
          </nav>
        </aside>
        {reading ? (
          <Manual page={selected} previous={previous} />
        ) : (
          <iframe ref={frame} name="arve-manager" title="Storybook" allowFullScreen src={initialUrl} />
        )}
      </main>
      {finding && (
        <Finder system={system} items={items} selected={selected} go={go} close={() => find(false)} />
      )}
    </Editorial.Provider>
  )
}
const root = createRoot(document.getElementById('root'))
const path = new URLSearchParams(location.search).get('path')
const directPage = manual.find((page) => page.path === path)
if (!path) {
  root.render(<Landing systems={[]} items={manual} unavailable={[]} loading />)
} else if (directPage) {
  root.render(<App systems={[]} items={manual} initial={directPage} unavailable={[]} />)
} else {
  root.render(<p>Handbücher werden geladen …</p>)
}
const refs = Object.entries(__REFS__)
const results = await Promise.allSettled(refs.map(loadSystem))
const systems = results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []))
const unavailable = refs.filter((_, i) => results[i].status === 'rejected').map(([, r]) => r.title)
const items = [...systems.flatMap((s) => s.items), ...manual]
const initial = items.find((i) => i.path === path)
root.render(
  !path ? (
    <Landing {...{ systems, items, unavailable }} />
  ) : initial ? (
    <App {...{ systems, items, initial, unavailable }} />
  ) : (
    <p>
      Diese Seite ist nicht erreichbar. <a href={pathUrl(manual[0])}>{brand.guide}</a>{' '}
      <a href="./index.html">Zur Übersicht</a>
      <a href={__MANAGER__}>Storybook öffnen</a>
    </p>
  ),
)
