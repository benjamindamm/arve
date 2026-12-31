import { KnowledgeFlow } from './KnowledgeFlow'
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
  ListFilter,
  CircleX,
  CornerDownLeft,
  X,
} from 'lucide-react'
import { Brand, brand, HeaderMenu } from '../view/Header'
import { HandbookIcon } from '../view/HandbookIcon'
import {
  documentItem,
  loadSystem,
  manualEntries,
  manualScope,
  overviewItem,
  quickLinks,
  scope,
  search,
} from './index.js'
import { Editorial, Marker, StudioLink, ReviewIndicator, useEditorial } from './editorial'
import '../view/reading.css'
import './style.css'
import '../view/native-select.css'
import { Home, SearchButton } from './Home'
import { ManualDirectory } from './ManualDirectory'

const SkillReader = React.lazy(() => import('./SkillReader.jsx'))
const Exercise = React.lazy(() => import('./exercises.jsx'))
const manual = manualEntries(__MANUAL__, brand.guide)
// Only the manual landing page and its primary sections belong in navigation.
// Every guide and skill stays in the searchable index.
const manualLinks = manual
  .filter(item => !item.parentFile || item.parentFile === manual[0].file)
  .map(item => ({item, label: item.parentFile ? item.title : 'Übersicht'}))

const skillCatalog = manual.find(page => page.skillId)?.parentFile
const catalog = manual.find(page => page.file === skillCatalog)

const mobile = matchMedia('(max-width: 800px)')
const pathUrl = (item) =>
  item.skillId ? pathUrl(catalog) + '#' + item.skillId : '?path=' +
  item.path.split('/').map(encodeURIComponent).join('/') +
  (item.section ? '&section=' + encodeURIComponent(item.section) : '') +
  (item.manualAnchor ? '#' + encodeURIComponent(item.manualAnchor) : '')
const embeddedUrl = (item) =>
  __MANAGER__ +
  pathUrl(item) +
  '&nav=false&arveManager=' +
  __MANAGER_REVISION__ +
  (preference('arve.tools') === 'on' ? '&arveTools=1' : '')
function ChapterIcon({ item }) {
  const role = item?.content?.overview
  return role ? (
    <HandbookIcon className="chapter-icon" entry={{ chapterRole: role, charts: item.content.charts }} />
  ) : (
    <Layers className="chapter-icon" aria-hidden="true" />
  )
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

function BackLabel({ children }) {
  return (
    <>
      <ChevronRight className="back" aria-hidden="true" />
      <span>{children}</span>
    </>
  )
}

function QuickAccess({ links, selected, go }) {
  const link = ({ item, label, back, variant }) => (
    <Entry key={item.path} item={item} selected={selected} go={go}>
      {!back && item.content?.overview && <ChapterIcon item={item} />}
      {variant && <Bookmark />}
      {back ? <BackLabel>{label}</BackLabel> : label}
    </Entry>
  )
  return links.map(link)
}

function Branch({ node, depth = 0, selected, go }) {
  const active = selected.parts[depth] === node.name
  const docs = node.entries.find((i) => !i.story) ?? overviewItem(node)
  const children = [...node.children.values()].filter(
    (child) => child.children.size || child.entries.length !== 1 || child.entries[0] !== docs,
  )
  const rest = node.entries.filter((i) => i !== docs)
  const expandable = rest.length > 0 || children.length > 0
  const [open, setOpen] = useState(active)
  useEffect(() => {
    if (active) setOpen(true)
  }, [active, selected.path])
  const name = (
    <>
      {depth === 0 && <ChapterIcon item={docs} />}
      {docs?.content?.overview ? docs.label : node.name}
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
          {children.map((child) => (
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
                {item.label}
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
  const field = useRef()
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const [filters, filter] = useState({})
  const [showFilters, revealFilters] = useState(false)
  const count = Object.values(filters).filter(Boolean).length
  const active = Boolean(query.trim() || count)
  const hits = React.useMemo(
    () => (active ? search(items, query, filters) : []),
    [active, items, query, filters],
  )
  const related = hits.findIndex((item) => item.partial)
  const total =
    related > 0
      ? related + ' Treffer: ' + (hits.length - related) + ' weitere'
      : hits.length + ' Treffer' + (related === 0 ? ' zu einzelnen Begriffen' : '')
  const scopes = [...new Map(items.map((i) => [scope(i), i.system]))]
  const chapters = [
    ...new Set(items.filter((i) => !filters.system || scope(i) === filters.system).map((i) => i.parts[0])),
  ].sort()
  function change(key, value) {
    filter({ ...filters, [key]: value, ...(key === 'system' ? { chapter: '' } : {}) })
    setCursor(0)
  }
  function clear(filtersOnly) {
    if (filtersOnly) filter({})
    else setQuery('')
    setCursor(0)
    field.current.focus()
  }
  useEffect(() => {
    dialog.current.showModal()
  }, [])
  useEffect(() => {
    dialog.current.querySelector('[data-cursor=true]')?.scrollIntoView({ block: 'nearest' })
  }, [cursor, query, filters])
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
          ref={field}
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
        {query && (
          <button className="clear-query" aria-label="Suchbegriff löschen" onClick={() => clear(false)}>
            <CircleX />
          </button>
        )}
        <button className="close-finder" aria-label="Suche schliessen" onClick={() => dialog.current.close()}>
          <X />
        </button>
      </div>
      <div className="filter-tools">
        <button
          className="filters-toggle"
          aria-controls="finder-filters"
          aria-expanded={showFilters}
          onClick={() => revealFilters(!showFilters)}
        >
          <ListFilter /> Filter{count > 0 ? ' (' + count + ')' : ''} <ChevronRight className="chevron" />
        </button>
      </div>
      <div className="search-filters" id="finder-filters" data-expanded={showFilters}>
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
      <div className="finder-meta">
        <div role="status">
          {active
            ? total
            : !selected
              ? 'Design-Systeme und Anleitungen'
              : system
                ? 'Kapitel im Handbuch: ' + system.title
                : brand.guide}
          {hits[cursor] && (
            <span className="header-sr">
              {' '}
             , {cursor + 1}: {hits[cursor].label}, {hits[cursor].system}
            </span>
          )}
        </div>
        {count > 0 && <button onClick={() => clear(true)}>Filter löschen</button>}
      </div>
      <div className="hits">
        {!active ? (
          <nav aria-label="Kapitel">
            <ul>
              {!selected ? (
                scopes.map(([ref, name]) => (
                  <li key={ref}>
                    <Entry item={items.find((i) => scope(i) === ref)} go={go}>
                      {ref === manualScope ? <BookOpen /> : <Layers />}
                      {name}
                    </Entry>
                  </li>
                ))
              ) : !system ? (
                manualLinks.map(({ item, label }) => (
                  <li key={item.path}><Entry item={item} selected={selected} go={go}>{label}</Entry></li>
                ))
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
              {related > 0 && i === related && (
                <p className="related-heading">Weitere Treffer zu einzelnen Begriffen</p>
              )}
              <Entry item={item} selected={selected} go={go}>
                {item.content?.overview ? (
                  <ChapterIcon item={item} />
                ) : item.story ? (
                  <Bookmark />
                ) : (
                  <FileText />
                )}
                <span>
                  {item.label}
                  <small>
                    {[
                      item.system,
                      ...item.parts.slice(
                        0,
                        item.story || item.extraDoc ? undefined : item.content?.overview ? -2 : -1,
                      ),
                      item.heading,
                    ]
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
        {active && !hits.length && (
          <p>
            {count
              ? 'Kein Treffer in dieser Auswahl. Lösche die Filter, um in allen Handbüchern zu suchen.'
              : 'Kein Treffer. Versuche es mit einer Aufgabe, etwa „Speichern“, oder dem Namen einer Komponente.'}
          </p>
        )}
      </div>
    </dialog>
  )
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
  if (code.props.className === 'language-arve-flow') return <KnowledgeFlow source={String(code.props.children)} />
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

// Markdown encodes non-ASCII fragments, while the manual stores the heading text.
function decodedLink(value) {
  try {
    return decodeURI(value)
  } catch {
    return value
  }
}

function Manual({ page, previous }) {
  const [fragment, setFragment] = useState(() => decodedLink(location.hash.slice(1)))
  const [id, ...parts] = fragment.split('/')
  const skill = page === catalog && manual.find(item => item.skillId === id)
  useEffect(() => {
    const update = () => setFragment(decodedLink(location.hash.slice(1)))
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    if (fragment) document.getElementById(skill ? id : fragment)?.scrollIntoView()
  }, [fragment, skill, id])
  const parent = page.parentFile && manual[0]
  const isOverview = page.pageType === 'overview'
  const localPage = (href) => {
    const path = page.links[href] ?? page.links[decodedLink(href)]
    return path && manual.find(m => m.path === path)
  }

  return (
    <article
      className="manual"
      data-overview={isOverview ? 'manual' : undefined}
      aria-labelledby="manual-title"
      tabIndex={0}
    >
      <div>
        {previous && (
          <a href={pathUrl(previous)}>
            <BackLabel>Zurück zu {previous.system}: {previous.label}</BackLabel>
          </a>
        )}
        <h1 id="manual-title">{page.title}</h1>
        <p className="lead">{page.summary}</p>
        {skill && <section className="manual-instruction" id={id}>
          <a href={pathUrl(page)}><BackLabel>Zurück zum Katalog</BackLabel></a>
          <React.Suspense fallback={<p>Anleitung wird geladen …</p>}>
            <SkillReader id={id} part={parts.join('/')} base={pathUrl(page)} />
          </React.Suspense>
        </section>}
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            pre: ManualCode,
            table: ManualTable,
            blockquote: ManualQuote,
            ...(isOverview
              ? {
                  ul: ({ node, children }) => (
                    <ManualDirectory node={node} resolve={localPage} pathUrl={pathUrl}>
                      {children}
                    </ManualDirectory>
                  ),
                }
              : {}),
            h2: ({ children }) => (
              <h2 id={typeof children === 'string' ? children.toLowerCase().replaceAll(' ', '-') : undefined}>
                {children}
              </h2>
            ),
            a: ({ href, children }) => {
              if (href?.startsWith('#')) return <a href={href}>{children}</a>
              const local = localPage(href)
              const fragment = href?.includes('#') ? '#' + href.split('#')[1] : ''
              return <a href={local ? pathUrl(local) + fragment : href}>{children}</a>
            },
          }}
        >
          {page.body}
        </Markdown>
        {parent && (
          <a className="parent-link" href={pathUrl(parent)}>
            <BackLabel>{parent.title}</BackLabel>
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

function Landing({ systems, items, notices, loading }) {
  const [finding, find] = useFinder()
  return (
    <>
      <Home
        systems={systems}
        notices={notices}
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

function App({ systems, items, initial, notices }) {
  const frame = useRef()
  const [selected, select] = useState(initial)
  const [tools, setTools] = useState(null)
  const [initialUrl] = useState(() => embeddedUrl(initial))
  const [visible, show] = useState(!mobile.matches && preference('arve.nav') !== 'closed')
  const [finding, find] = useFinder()
  const [ready, setReady] = useState(false)
  const startup = useRef(null)
  const reading = selected.viewMode === 'manual'
  const system = systems.find((s) => s.ref === selected.ref)
  const review = useEditorial(system)
  const startSection = new URLSearchParams(location.search).get('section') || (formerGuide ? location.hash.slice(1) : null)
  const [position, track] = useState({ path: initial.path, section: startSection })
  const pending = useRef(startSection ? { path: initial.path, section: startSection } : null)
  // Storybook retains a preview frame per reference, including its loaded document.
  const documentFrames = useRef(new Map())
  const activeRef = useRef(initial.ref)
  function jump(item) {
    if (pending.current?.path !== item.path) return false
    const doc = documentFrames.current.get(item.ref)
    if (doc?.item.path !== item.path || doc.source.parent !== frame.current?.contentWindow) return false
    // Let the search dialog close first. A menu or another control that the
    // reader has since focused takes precedence over the pending deep link.
    const request = pending.current
    requestAnimationFrame(() => {
      if (
        pending.current !== request ||
        activeRef.current !== item.ref ||
        documentFrames.current.get(item.ref) !== doc
      )
        return
      const focus = document.activeElement === document.body || document.activeElement === frame.current
      if (focus) {
        // A browser may ignore Window.focus() after an asynchronous search.
        // Identify the frame by its registered window, independent of the
        // preview's origin and of Storybook's DOM structure and identifiers.
        const frames = frame.current.contentDocument?.getElementsByTagName('iframe') ?? []
        const preview = Array.from(frames).find((element) => element.contentWindow === doc.source)
        preview?.focus({ preventScroll: true })
        if (!preview?.matches(':focus')) doc.source.focus()
      }
      doc.source.postMessage(
        { type: 'arve/jump', section: request.section, id: doc.item.id, focus },
        doc.origin,
      )
      track(request)
      pending.current = null
    })
    return true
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
    activeRef.current = item.ref
    track({ path: item.path, section: item.section })
    if (startup.current) startup.current.choice = item
    if (item.path === selected.path && jump(item)) return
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
        const item = documentItem(systems, origin, data, activeRef.current)
        if (!item) return
        const { ref } = item
        const doc = documentFrames.current.get(ref)
        if (data.type === 'arve/document') {
          documentFrames.current.set(ref, { origin, source, item })
          jump(item)
        } else if (
          activeRef.current === ref &&
          doc?.source === source &&
          doc.item === item &&
          typeof data.section === 'string'
        ) {
          track({ path: item.path, section: data.section })
        }
        return
      }
      if (origin !== location.origin || source !== frame.current?.contentWindow) return
      if (data?.type === 'arve/search') find(true)
      if (data?.type === 'arve/ready') {
        startup.current = {}
        setReady(true)
        setTools(null)
      }
      if (data?.type === 'arve/path' && startup.current) {
        // The manager can still restore its initial route after registration.
        // Reapply only the last early choice, once, if the first route differs.
        const choice = startup.current.choice
        startup.current = null
        if (choice && choice.path !== data.path) {
          post(frame.current, choice)
          return
        }
      }
      if (data?.type === 'arve/unavailable') {
        const item = items.find((i) => i.ref === data.ref && i.id === data.id)
        if (item) {
          setReady(false)
          frame.current.src = embeddedUrl(item)
        }
      }
      if (data?.type === 'arve/toolbar' && typeof data.visible === 'boolean') {
        setTools(data.visible)
        preference('arve.tools', data.visible ? 'on' : 'off')
      }
      if (['arve/ready', 'arve/path'].includes(data?.type)) {
        const item = items.find((i) => i.path === data.path)
        if (item) {
          // The frame survives a switch from Docs to a story, its document
          // does not. On return, wait for the new document before jumping.
          const doc = documentFrames.current.get(item.ref)
          if (doc && doc.item.path !== item.path) documentFrames.current.delete(item.ref)
          activeRef.current = item.ref
          select(item)
          jump(item)
        }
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
    const current = document.querySelector('#sidebar nav [aria-current]')
    const group = current?.closest('details')
    if (group) group.open = true
    current?.scrollIntoView({ block: 'nearest' })
  }, [selected, visible])
  useEffect(() => {
    if (!reading) preference('arve.previous', selected.path)
    history.replaceState(
      null,
      '',
      pathUrl({ ...selected, section: position.path === selected.path ? position.section : null }) +
        (review.active ? '&redaktion=1' : '') +
        (reading ? location.hash : ''),
    )
    document.title = [selected.label, system?.title, brand.name].filter(Boolean).join(', ')
  }, [selected, review.active, position])
  const previousPath = reading ? preference('arve.previous') : null
  const previous = items.find((item) => item.ref && item.path === previousPath)
  return (
    <Editorial.Provider value={review.rows}>
      <div className="editorial-frame" data-status={review.rows?.[selected.ref]?.[selected.id]?.status} />
      <header>
        <Brand />
        <button
          id="toggle"
          aria-controls="sidebar"
          aria-expanded={visible}
          aria-label="Navigation"
          onClick={toggle}
        >
          <PanelLeft />
        </button>
        <SearchButton onClick={() => find(true)} />
        <HeaderMenu
          dialog={finding}
          onOpen={() => mobile.matches && show(false)}
          indicator={<ReviewIndicator item={selected} review={review} />}
        >
          {reading && previous && (
            <Menu.LinkItem closeOnClick href={pathUrl(previous)}>
              <ChevronRight className="back" />
              <span>Zurück zu {previous.system}</span>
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
          {system && (
            <Menu.LinkItem
              closeOnClick
              target="_blank"
              rel="noopener noreferrer"
              href={system.url + '/?path=/' + selected.viewMode + '/' + encodeURIComponent(selected.id)}
            >
              <ArrowUpRight />
              <span>
                Original öffnen
                {systems.length > 1 && !selected.content && <small>Vollständige Typangaben und Add-ons</small>}
              </span>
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
          {!reading && systems.length > 1 && (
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
          {notices.map(({ ref, problem }) => (
            <p key={ref}>{problem}</p>
          ))}
          <div className="sidebar-links">
            <nav aria-label="Schnellzugriff">
              <QuickAccess
                links={reading ? manualLinks : quickLinks(system, selected)}
                selected={selected}
                go={go}
              />
            </nav>
            {!reading && <nav className="manual-shortcuts" aria-label={brand.guide}>
              <h2>{brand.guide}</h2>
              <QuickAccess links={manualLinks.slice(1)} selected={selected} go={go} />
            </nav>}
          </div>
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
const requestedPath = new URLSearchParams(location.search).get('path')
const legacy = manual.find(item => item.skillId && item.path === requestedPath ||
  item.aliases?.some(alias => alias.path === requestedPath))
const path = legacy?.skillId ? catalog.path : legacy?.path ?? requestedPath
if (legacy) {
  const before = decodedLink(location.hash.slice(1))
  const anchor = legacy.skillId
    ? [legacy.skillId, before].filter(Boolean).join('/')
    : legacy.body.split('\n').some(line => line.startsWith('## ') && line.slice(3).toLowerCase().replaceAll(' ', '-') === before)
      ? before : legacy.aliases.find(a => a.path === requestedPath).anchor
  const url = new URL(location.href)
  url.searchParams.set('path', path)
  url.hash = anchor
  history.replaceState(null, '', url)
}
const formerGuide = __FORMER_GUIDES__?.[path]
const requestedRef = path?.match(/^\/(?:docs|story)\/([a-z][a-z0-9-]*)_/)?.[1]
const refs = Object.entries(__REFS__)
const results = new Map()

// Resolve each library independently, keeping the configured order and the active manager.
function render() {
  const resolved = refs.map(([ref]) => results.get(ref)).filter(Boolean)
  const systems = resolved.filter((result) => result.items)
  const notices = resolved.filter((result) => result.problem)
  const items = [...systems.flatMap((s) => s.items), ...manual]
  const former = formerGuide
  const initial = items.find((i) => i.path === path || (former && i.content?.id === former))
  const loading = results.size < refs.length
  const target = results.get(requestedRef)
  root.render(
    !path ? (
      <Landing {...{ systems, items, notices, loading }} />
    ) : initial ? (
      <App {...{ systems, items, initial, notices }} />
    ) : loading && (former || (!target && refs.some(([id]) => id === requestedRef))) ? (
      <p>Handbücher werden geladen …</p>
    ) : (
      <p>
        {target?.problem ?? 'Diese Seite ist nicht erreichbar.'}{' '}
        <a href={pathUrl(manual[0])}>{brand.guide}</a> <a href="./index.html">Zur Übersicht</a>{' '}
        <a href={__MANAGER__}>Storybook öffnen</a>
      </p>
    ),
  )
}
render()
for (const entry of refs) {
  loadSystem(entry, __SEARCH__[entry[0]]).then((result) => {
    results.set(result.ref, result)
    render()
  })
}
