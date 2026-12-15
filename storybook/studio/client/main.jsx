import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Menu } from '@base-ui/react/menu'
import {
  PanelLeft,
  ChevronRight,
  Search,
  RefreshCw,
  ArrowUpRight,
  Plus,
  Layers,
  X,
  BookOpen,
  Check,
  LogOut,
} from 'lucide-react'
import { Brand, brand, HeaderMenu, studioName } from '../../view/Header'
import { api, op, IconButton, Dialog, Notice, roles, statusFor } from './shared'
import { Workspace } from './Workspace'
import { Dashboard, NewDraft, SystemForm, Finder } from './Dashboard'
import './style.css'

function Login({ connect, error }) {
  const [token, set] = useState('')
  return (
    <main className="login">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          connect(token)
        }}
      >
        {brand.logo && <img src={brand.logo} alt="" />}
        <h1 aria-label={studioName}>{brand.showName ? studioName : 'Studio'}</h1>
        <label>
          Zugangsschlüssel
          <input
            type="password"
            value={token}
            required
            onChange={(e) => set(e.target.value)}
            autoComplete="current-password"
          />
        </label>
        {error && <Notice bad>{error}</Notice>}
        <button className="primary">Anmelden</button>
      </form>
    </main>
  )
}

function App() {
  const small = matchMedia('(max-width: 990px)')
  const [data, setData] = useState(null)
  const [view, setView] = useState(null)
  const [version, showVersion] = useState('compare')
  const [modal, setModal] = useState('')
  const [nav, showNav] = useState(!small.matches)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, notify] = useState('')
  const [changed, newer] = useState(false)
  const [login, setLogin] = useState(false)
  const [system, setSystem] = useState('')
  const [anchor, setAnchor] = useState(null)
  const [returnSection, trackSection] = useState(null)
  const [dirty, setDirty] = useState(false)
  const request = useRef(0)
  const timer = useRef()
  const retry = useRef()
  const state = useRef()
  state.current = { view, busy, dirty, modal }
  const sys = data?.systems.find((s) => s.id === system)
  const close = () => setModal('')
  const announce = (msg) => {
    clearTimeout(timer.current)
    notify(msg)
    timer.current = setTimeout(() => notify(''), 2800)
  }
  const lose = () => {
    document.title = studioName
    request.current++
    retry.current = null
    clearTimeout(timer.current)
    notify('')
    newer(false)
    setBusy(false)
    setData(null)
    setView(null)
    setLogin(true)
    setDirty(false)
    close()
  }
  const fail = (e) => {
    if (e.status === 401) lose()
    if (e.status === 403 && state.current.view) {
      api('poll', { draft: state.current.view.draft.id }).catch((err) => {
        if ([401, 403].includes(err.status)) lose()
      })
    }
    setError(
      (e.status ? e.message : 'Die Verbindung wurde unterbrochen. Bitte erneut versuchen.') +
        (e.status >= 500 ? ' · ' + e.request : ''),
    )
  }
  async function connect(token) {
    try {
      await api('login', { token })
      setLogin(false)
      setError('')
      await load(true)
    } catch (e) {
      fail(e)
    }
  }
  async function load(authenticated = false) {
    try {
      if (!authenticated) {
        const state = await api('session')
        if (!state.authenticated) {
          if (state.demo) return connect()
          setLogin(true)
          return
        }
      }
      const list = await api('list')
      setData(list)
      const url = new URL(location.href)
      const query = url.searchParams
      const hint = query.get('system')
      const page = query.get('page')
      const candidates = list.drafts.filter(
        (d) =>
          d.state === 'active' && (!hint || d.system === hint) && (page ? d.pages.includes(page) : list.demo),
      )
      const found =
        list.drafts.find((d) => d.id === query.get('draft')) ??
        (!query.has('list') && !query.has('draft') && candidates.length === 1 && candidates[0])
      const current = hint ? list.systems.find((s) => s.id === hint) : list.systems[0]
      if (hint && !current)
        setError('Für dieses System ist keine Redaktion verfügbar. Bitte ein zugängliches System auswählen.')
      setSystem(found?.system ?? current?.id ?? '')
      if (found) await open(found.id, page, query.get('section'), true)
    } catch (e) {
      if (e.status === 401 && e.demo && !authenticated) return connect()
      if (e.status === 401) setLogin(true)
      else fail(e)
    }
  }
  useEffect(() => {
    load()
  }, [])
  useEffect(() => {
    const handle = () => {
      if (!small.matches) showNav(true)
      else showNav(false)
    }
    const before = (e) => {
      if (state.current.dirty) {
        e.preventDefault()
        e.returnValue = ''
      }
    }
    function key(e) {
      if (e.key === 'Escape' && small.matches && !state.current.modal) showNav(false)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !state.current.modal) {
        e.preventDefault()
        setModal('find')
      }
    }
    window.addEventListener('keydown', key)
    window.addEventListener('beforeunload', before)
    small.addEventListener('change', handle)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('beforeunload', before)
      small.removeEventListener('change', handle)
    }
  }, [])
  useEffect(() => {
    if (!view) return
    document.title = view.selected.title + ' · ' + view.draft.title + ' · ' + studioName
    let ended = false
    let checking = false
    async function poll() {
      if (document.hidden || checking || state.current.busy) return
      checking = true
      try {
        const next = await api('poll', { draft: view.draft.id })
        if (!ended && next.token !== view.token) newer(true)
        if (!ended && next.targetPublished !== view.targetPublished) {
          setView((current) =>
            current?.draft.id === view.draft.id
              ? { ...current, targetPublished: next.targetPublished }
              : current,
          )
        }
      } catch (e) {
        if (!ended && [401, 403].includes(e.status)) {
          lose()
          setError(e.message)
        }
      } finally {
        checking = false
      }
    }
    const timer = setInterval(poll, view.draft.kind === 'git' ? 30000 : 10000)
    window.addEventListener('focus', poll)
    return () => {
      ended = true
      clearInterval(timer)
      window.removeEventListener('focus', poll)
    }
  }, [view?.draft.id, view?.token, view?.targetPublished])
  function guard() {
    return !state.current.dirty || window.confirm('Ungesicherte Eingabe verlassen?')
  }
  function update(next, section) {
    setView(next)
    setSystem(next.draft.system)
    const url = new URL(location.href)
    if (section === undefined && view?.selected.id === next.selected.id)
      section = url.searchParams.get('section') ?? undefined
    url.search = new URLSearchParams({
      draft: next.draft.id,
      page: next.selected.id,
      ...(section ? { section } : {}),
    })
    history.replaceState({}, '', url)
    if (section !== undefined && (view?.selected.id !== next.selected.id || anchor?.section !== section))
      setAnchor({ section, when: Date.now() })
    newer(false)
  }
  async function open(draft, page, section, refresh = false) {
    if (!guard() || state.current.busy) return
    setBusy(true)
    setError('')
    const current = ++request.current
    try {
      const next = await api('open', {
        draft,
        page,
        refresh: refresh || !state.current.view || draft !== state.current.view.draft.id,
      })
      if (current !== request.current) return
      const locationSection = refresh && view?.selected.id === next.selected.id ? returnSection : section
      setDirty(false)
      update(next, locationSection ?? null)
      close()
      if (small.matches) showNav(false)
      if (refresh && state.current.view) announce('Stand aktualisiert')
    } catch (e) {
      fail(e)
    } finally {
      if (current === request.current) setBusy(false)
    }
  }
  const navigate = (page, section) => open(view.draft.id, page, section)
  async function list(key = system) {
    if (!guard() || state.current.busy) return
    try {
      request.current++
      setData(await api('list'))
      setView(null)
      setSystem(key)
      setDirty(false)
      setError('')
      close()
      history.replaceState({}, '', '/?list&system=' + encodeURIComponent(key))
      document.title = 'Entwürfe · ' + studioName
    } catch (e) {
      fail(e)
    }
  }
  async function act(action, args = {}, msg) {
    if (state.current.busy) return false
    const key = JSON.stringify([action, view?.token, view?.selected.id, args])
    const operation = retry.current?.key === key ? retry.current.op : op()
    setBusy(true)
    setError('')
    try {
      const next = await api(action, {
        op: operation,
        draft: view?.draft.id,
        token: view?.token,
        page: view?.selected.id,
        ...args,
      })
      retry.current = null
      if (action === 'addSystem') {
        setData({ ...next, demo: data.demo, portalOrigin: data.portalOrigin })
        setView(null)
        setSystem(args.system)
        history.replaceState({}, '', '/?list&system=' + encodeURIComponent(args.system))
      } else {
        if (
          action === 'create' ||
          action === 'close' ||
          action === 'reopen' ||
          action === 'integrate' ||
          action === 'publish' ||
          args.deploy
        )
          setData(await api('list'))
        const section = new URLSearchParams(location.search).get('section')
        update(next, action === 'create' ? section : undefined)
      }
      if (next.draft?.followUp) announce('Übernommen. Bitte die neueste Fassung prüfen.')
      else if (msg) announce(msg)
      return true
    } catch (e) {
      retry.current = { op: operation, key }
      if (e.status === 409) newer(true)
      fail(e)
      return false
    } finally {
      setBusy(false)
    }
  }
  if (login) return <Login connect={connect} error={error} />
  if (!data) return <div className="loading">{error || 'Studio wird geöffnet …'}</div>
  const user = data.user
  const shortcut = navigator.platform.includes('Mac') ? '⌘ K' : 'Ctrl K'
  const status = statusFor(view?.selected, version)
  const refresh = () => (view ? open(view.draft.id, view.selected.id, undefined, true) : list())
  const target = view?.versions.target?.page
  // The public return link must never carry a private draft ID or a new section.
  const known = target?.sections.some((s) => s.name === returnSection || s.anchor === returnSection)
  const portal = data.portalOrigin
    ? data.portalOrigin +
      '/handbuch/arve/' +
      (target
        ? '?path=/docs/' +
          view.draft.system +
          '_' +
          target.docsId +
          '&redaktion=1' +
          (returnSection && known ? '&section=' + encodeURIComponent(returnSection) : '')
        : '')
    : null
  const ctx = {
    error,
    data,
    system,
    sys,
    view,
    nav,
    showNav,
    modal,
    setModal,
    close,
    busy,
    act,
    list,
    open,
    navigate,
    announce,
    refresh,
    changed,
    anchor,
    trackSection,
    setDirty,
    dirty,
    guard,
    showVersion,
  }
  return (
    <div className="app" data-status={status} aria-busy={busy}>
      <header className="top">
        {view && (
          <IconButton
            title="Navigation"
            aria-expanded={nav}
            aria-controls="tree"
            onClick={() => showNav(!nav)}
          >
            <PanelLeft />
          </IconButton>
        )}
        <Brand studio onClick={() => list()} />
        <span className="sep" />
        <button className="project" onClick={() => setModal('systems')}>
          <Layers />
          <span>{sys?.title ?? 'Systeme'}</span>
          <ChevronRight />
        </button>
        {view && (
          <>
            <span className="trail">
              <ChevronRight />
              <button onClick={() => list()}>Entwürfe</button>
              <ChevronRight />
              {view.draft.title}
            </span>
          </>
        )}
        <div className="grow" />
        <button
          className="top-search"
          onClick={() => setModal('find')}
          aria-label={'Suchen ' + shortcut}
          aria-keyshortcuts="Control+k Meta+k"
          title="Suchen"
        >
          <Search />
          <span>Suchen </span>
          <kbd>{shortcut}</kbd>
        </button>
        {portal && (
          <a
            className="handbook-return"
            aria-label="Zum Handbuch"
            title="Zum Handbuch"
            referrerPolicy="no-referrer"
            href={portal}
          >
            <BookOpen />
            <span>Zum Handbuch</span>
          </a>
        )}
        <HeaderMenu dialog={modal} onOpen={() => small.matches && showNav(false)}>
          <Menu.Item onClick={refresh} disabled={busy}>
            <RefreshCw className={busy ? 'spin' : ''} />
            Aktualisieren
          </Menu.Item>
          <Menu.Item onClick={() => setModal('systems')}>
            <Layers />
            Design-Systeme
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item onClick={() => setModal('profile')}>
            <span className="avatar" aria-hidden="true">
              {user.name
                .split(' ')
                .map((w) => w[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </span>
            <span>
              Profil und Zugänge<small>{user.name}</small>
            </span>
          </Menu.Item>
        </HeaderMenu>
      </header>
      {error && !modal && (
        <div role="alert" className="banner bad">
          {error}
          <button onClick={() => setError('')}>
            <X /> Schliessen
          </button>
        </div>
      )}
      {changed && view && (
        <div className="banner" role="status">
          Es gibt einen neueren Stand. Deine Eingaben bleiben bis zum Aktualisieren hier.
          <button onClick={refresh}>Jetzt aktualisieren</button>
        </div>
      )}
      {view ? <Workspace key={view.draft.id} {...ctx} /> : <Dashboard {...ctx} />}
      <div className={'live' + (message ? ' visible' : '')} role="status">
        {message && (
          <>
            <Check />
            {message}
          </>
        )}
      </div>
      {modal === 'new' && <NewDraft {...ctx} error={error} />}
      {modal === 'add' && <SystemForm {...ctx} error={error} />}
      {modal === 'find' && <Finder {...ctx} />}
      {modal === 'profile' && (
        <Dialog title="Mein Zugang" close={close}>
          <h3>{user.name}</h3>
          <p>{user.roles.map((r) => roles[r]).join(' · ')}</p>
          {data.demo ? (
            <Notice>
              Lokale Demo mit einer eigenen Kopie des Handbuchs. Änderungen bleiben in diesem Arbeitsbereich.
            </Notice>
          ) : (
            <button
              onClick={async () => {
                if (guard()) {
                  await api('logout')
                  lose()
                }
              }}
            >
              <LogOut />
              Abmelden
            </button>
          )}
          <button onClick={() => list()}>
            <Layers />
            Alle Entwürfe
          </button>
          {sys?.library && (
            <a target="_blank" rel="noopener" href={sys.library}>
              Storybook öffnen <ArrowUpRight />
            </a>
          )}
        </Dialog>
      )}
      {modal === 'systems' && (
        <Dialog title="Design-Systeme" close={close}>
          {data.systems.map((s) => (
            <button className="option" key={s.id} onClick={() => list(s.id)}>
              <Layers />
              {s.title}
              <span className="grow" />
              {s.id === system && <Check />}
            </button>
          ))}
          {user.roles.includes('admin') && (
            <button className="option" onClick={() => setModal('add')}>
              <Plus />
              System anlegen
            </button>
          )}
        </Dialog>
      )}
      {modal && error && !['new', 'add'].includes(modal) && (
        <div className="live visible bad" role="alert">
          {error}
        </div>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')).render(<App />)
