import { useState, useRef, useLayoutEffect, useEffect } from 'react'
import * as UI from '../.bound'
import { useToastManager } from '../.bound/ui/toast'
import { layers as previous } from '../registry/layers'
import { B, Check, Feedback, Sample, Samples } from './common'
import { Save, Info } from 'lucide-react'

const planes = {
  dialog: [UI.Dialog, UI.DialogContent, UI.DialogTitle, UI.DialogDescription],
  sheet: [UI.Sheet, UI.SheetContent, UI.SheetTitle, UI.SheetDescription],
  'alert-dialog': [UI.AlertDialog, UI.AlertDialogContent, UI.AlertDialogTitle, UI.AlertDialogDescription],
}
function Documents({ name, long = false, size = 'default', solo = false }) {
  const alert = name === 'alert-dialog',
    sheet = name === 'sheet'
  const [Root, Content, Title, Description] = planes[name]
  const initial = solo ? ['Sommerfest'] : ['Lageplan', 'Protokoll']
  const [rows, setRows] = useState(initial)
  const [index, choose] = useState(null)
  const [draft, edit] = useState('')
  const [confirmation, ask] = useState(false)
  const [error, fail] = useState(false)
  const [message, notify] = useState('')
  const [failedOnce, attempt] = useState(false)
  const title = useRef(null),
    input = useRef(null),
    cancel = useRef(null),
    next = useRef(null)
  const items = useRef([]),
    empty = useRef(null)
  const destination = useRef(0)
  const dirty = !alert && index !== null && draft !== rows[index]
  const open = (i) => {
    edit(rows[i])
    destination.current = i
    ask(false)
    fail(false)
    notify('')
    choose(i)
  }
  const leave = () => {
    if (confirmation) ask(false)
    else if (dirty) ask(true)
    else choose(null)
  }
  // Closing the question returns to the field, even after repeated Escape.
  useLayoutEffect(() => {
    if (index === null) return
    // Base UI first restores the panel when a focused input disappears.
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => {
        ;(confirmation || alert
          ? cancel.current
          : long && !next.current
            ? title.current
            : input.current
        )?.focus()
        next.current = true
      })
    })
    return () => cancelAnimationFrame(id)
  }, [index, confirmation, alert, long])
  function finish(remove = false) {
    if (alert && long && !failedOnce) {
      fail(true)
      attempt(true)
      return
    }
    const updated = remove
      ? rows.filter((_, i) => index !== i)
      : rows.map((v, i) => (i === index ? draft.trim() : v))
    setRows(updated)
    destination.current = Math.min(updated.length - 1, index)
    notify(remove ? rows[index] + (alert ? ' gelöscht.' : ' archiviert.') : 'Titel gespeichert.')
    choose(null)
  }
  const field = (
    <>
      <UI.Label htmlFor="title">Titel</UI.Label>
      <UI.Input
        ref={input}
        id="title"
        value={draft}
        aria-invalid={!draft.trim()}
        aria-describedby={!draft.trim() ? 'required' : undefined}
        onChange={(e) => edit(e.target.value)}
      />
      {!draft.trim() && (
        <p role="alert" id="required">
          Gib einen Titel ein.
        </p>
      )}
    </>
  )
  const object = solo ? 'Projekt' : 'Unterlage'
  return (
    <>
      {rows.map((v, i) => (
        <div className="between ruled" key={i}>
          <span>{v}</span>
          <B
            ref={(el) => {
              items.current[i] = el
            }}
            onClick={() => {
              next.current = false
              open(i)
            }}
            aria-label={(alert ? 'Löschen' : sheet ? 'Details' : 'Bearbeiten') + ' · ' + v}
          >
            {alert ? 'Löschen …' : sheet ? 'Details' : 'Bearbeiten'}
          </B>
        </div>
      ))}
      {!rows.length && (
        <div className="between">
          <h3 tabIndex={-1} ref={empty}>
            {solo ? 'Keine Projekte' : 'Keine Unterlagen mehr'}
          </h3>
          <B
            onClick={() => {
              setRows(initial)
              notify('')
              attempt(false)
              requestAnimationFrame(() => items.current[0]?.focus())
            }}
          >
            Beispiel zurücksetzen
          </B>
        </div>
      )}
      <Feedback>{message}</Feedback>
      <Root
        open={index !== null}
        onOpenChange={(v) => {
          if (!v) leave()
        }}
      >
        <Content
          style={{
            maxWidth: alert ? (size === 'sm' ? 'min(320px,92vw)' : 'min(424px,92vw)') : 'min(24rem,92vw)',
            padding: 16,
          }}
          {...(alert ? { size } : { showCloseButton: false })}
          initialFocus={alert ? cancel : long ? title : input}
          finalFocus={() => items.current[destination.current] ?? empty.current}
        >
          <Title ref={title} tabIndex={-1}>
            {confirmation
              ? 'Änderungen verwerfen?'
              : alert
                ? object + ' «' + (rows[index] ?? '') + '» löschen?'
                : (rows[index] ?? '') + ' bearbeiten'}
          </Title>
          <Description>
            {confirmation
              ? 'Dein neuer Titel ist noch nicht gespeichert.'
              : alert
                ? 'Das gesamte ' +
                  (solo ? 'Projekt mit allen Dateien' : 'Dokument mit allen Fassungen') +
                  ' geht endgültig verloren.'
                : long
                  ? 'Die Änderung gilt für die Projektübersicht und alle Verweise auf diese Unterlage.'
                  : 'Du kannst den Titel in der Liste ändern.'}
          </Description>
          {confirmation ? (
            <div className="line">
              <B ref={cancel} onClick={() => ask(false)}>
                Weiterbearbeiten
              </B>
              <B variant="destructive" onClick={() => choose(null)}>
                Verwerfen
              </B>
            </div>
          ) : alert ? (
            <>
              {error && <p role="alert">Löschen fehlgeschlagen. Die Unterlage ist noch vorhanden.</p>}
              <div className="line">
                <B ref={cancel} onClick={leave}>
                  Abbrechen
                </B>
                <B variant="destructive" onClick={() => finish(true)}>
                  {error ? 'Erneut löschen' : object + ' löschen'}
                </B>
              </div>
            </>
          ) : (
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault()
                if (draft.trim()) finish()
              }}
            >
              {long && (
                <div className="stack">
                  <p>Projekt · Sommerausstellung</p>
                  <p>Verantwortlich · Nora Keller</p>
                </div>
              )}
              {field}
              {!solo && (
                <div>
                  <B type="button" variant="ghost" disabled={dirty} onClick={() => finish(true)}>
                    Archivieren
                  </B>
                  <p className="hint">
                    {dirty
                      ? 'Speichere den Titel vor dem Archivieren.'
                      : 'Im Archiv bleibt die Unterlage erhalten.'}
                  </p>
                </div>
              )}
              <div className="line">
                <B type="button" onClick={leave}>
                  Abbrechen
                </B>
                <B primary type="submit" disabled={!draft.trim()}>
                  Speichern
                </B>
              </div>
            </form>
          )}
        </Content>
      </Root>
    </>
  )
}

function DocumentCases({ name }) {
  if (name === 'alert-dialog') return <Documents name={name} size="sm" long />
  return <Documents name={name} long solo />
}

function Filters({ long = false }) {
  const choices = long
    ? [
        'Nur offene Aufträge',
        'Diese Woche fällig',
        'Mir zugewiesen',
        'Mit Beleg',
        'Hohe Priorität',
        'Noch ohne Termin',
      ]
    : ['Nur offene Aufträge']
  const [saved, apply] = useState([]),
    [pending, set] = useState([]),
    [open, show] = useState(false)
  const heading = useRef(null)
  const scrolling = useRef(null)
  const lastChange = useRef(null)
  useLayoutEffect(() => {
    const panel = scrolling.current
    const index = lastChange.current
    lastChange.current = null
    if (!panel || index === null) return
    const item = panel.querySelectorAll('label')[index]
    if (!item) return
    const row = item.getBoundingClientRect()
    const box = panel.getBoundingClientRect()
    // Adding the result hint changes the available height after the click.
    // Move only this list and keep the changed filter and its focus ring in view.
    if (row.bottom + 4 > box.bottom) panel.scrollTop += Math.ceil(row.bottom + 4 - box.bottom)
    else if (row.top - 4 < box.top) panel.scrollTop -= Math.ceil(box.top - row.top + 4)
  }, [pending])
  function count(keys) {
    const rows = Array.from({ length: 28 }, (_, i) => [
      i < 12,
      i % 3 === 0,
      i % 2 === 0,
      i % 4 === 0,
      i % 5 === 0,
      i % 3 !== 0,
    ])
    return rows.filter((r) => keys.every((k) => r[k])).length
  }
  const summary = (keys) => count(keys) + ' ' + (count(keys) === 1 ? 'Auftrag' : 'Aufträge')
  return (
    <div className="between">
      <div>
        <h2>{summary(saved)}</h2>
        <small>{saved.map((i) => choices[i]).join(' · ') || 'Alle Aufträge'}</small>
      </div>
      <UI.Drawer
        open={open}
        onOpenChange={(v) => {
          if (v) set(saved)
          show(v)
        }}
        showSwipeHandle
      >
        <UI.DrawerTrigger render={<B />}>Filter öffnen</UI.DrawerTrigger>
        <UI.DrawerContent
          initialFocus={long ? heading : undefined}
          style={{
            maxHeight: '96dvh',
            margin: 'auto',
            maxWidth: 'min(100%,30rem)',
          }}
        >
          <UI.DrawerHeader>
            <UI.DrawerTitle ref={heading} tabIndex={-1}>
              Aufträge filtern
            </UI.DrawerTitle>
            <UI.DrawerDescription>Nur passende Aufträge anzeigen.</UI.DrawerDescription>
          </UI.DrawerHeader>
          <div
            ref={scrolling}
            className="stack"
            style={{
              overflowY: 'auto',
              padding: '8px 16px',
              minHeight: 0,
              touchAction: 'pan-y',
            }}
            data-base-ui-swipe-ignore=""
          >
            {choices.map((s, i) => (
              <Check
                key={s}
                checked={pending.includes(i)}
                set={(v) => {
                  lastChange.current = i
                  set(v ? [...pending, i] : pending.filter((j) => i !== j))
                }}
              >
                {s}
              </Check>
            ))}
          </div>
          {count(pending) === 0 && (
            <div role="status" className="px-4">
              Kein Treffer. Entferne einen Filter.
            </div>
          )}
          <div className="line p-4">
            <B onClick={() => show(false)}>Abbrechen</B>
            <B
              primary
              onClick={() => {
                apply(pending)
                show(false)
              }}
            >
              {summary(pending)} anzeigen
            </B>
          </div>
        </UI.DrawerContent>
      </UI.Drawer>
    </div>
  )
}

function BriefHelp() {
  const [open, show] = useState(false)
  return (
    <div className="between">
      <span>Freigabe ausstehend</span>
      <UI.Popover open={open} onOpenChange={show}>
        <UI.PopoverTrigger render={<B />}>
          <Info aria-hidden />
          Was bedeutet das?
        </UI.PopoverTrigger>
        <UI.PopoverContent align="end" style={{ maxWidth: 'min(17rem,90vw)' }}>
          <UI.PopoverTitle>Freigabe ausstehend</UI.PopoverTitle>
          <p>Das Team prüft den Bericht. Bis zur Freigabe bleibt die letzte Fassung sichtbar.</p>
          <B onClick={() => show(false)}>Schliessen</B>
        </UI.PopoverContent>
      </UI.Popover>
    </div>
  )
}

function Profile({ short = false }) {
  const [open, show] = useState(location.hash === '#profil')
  useEffect(() => {
    const sync = () => show(location.hash === '#profil')
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const who = short ? 'Lea Brunner' : 'Nora Keller',
    job = short ? 'Gestaltung' : 'Projektleitung'
  const target = useRef(null),
    link = useRef(null)
  return (
    <>
      <h2>Kundenportal</h2>
      <p>
        Verantwortlich ·{' '}
        <UI.HoverCard>
          <UI.HoverCardTrigger
            id="person"
            ref={link}
            href="#profil"
            className="profile-link"
            onClick={() => {
              show(true)
              requestAnimationFrame(() => target.current?.focus())
            }}
          >
            {who}
          </UI.HoverCardTrigger>
          <UI.HoverCardContent style={{ maxWidth: 'min(15rem,90vw)' }}>
            <b>{who}</b>
            <p>{job}</p>
          </UI.HoverCardContent>
        </UI.HoverCard>
      </p>
      <section
        id="profil"
        className="profile"
        tabIndex={-1}
        ref={target}
        hidden={!open}
        aria-label={'Profil ' + who}
      >
        <h3>
          {who} · {job}
        </h3>
        <p>Team Digitale Dienste · Bern</p>
        <p>
          {short
            ? 'Entwirft die Formulare im Kundenportal.'
            : 'Koordiniert die Einführung des Kundenportals.'}
        </p>
        <a
          href="#person"
          onClick={() => {
            show(false)
            link.current?.focus()
          }}
        >
          Zurück zum Bericht
        </a>
      </section>
    </>
  )
}
function VisibleSave({ icon = false }) {
  const [note, say] = useState('')
  return (
    <UI.TooltipProvider>
      <div className="between">
        <div>
          <b>Jahresbericht</b>
          <p>Im aktuellen Projekt</p>
        </div>
        <UI.Tooltip>
          <UI.TooltipTrigger
            render={
              <B size={icon ? 'icon' : 'default'} aria-label={icon ? 'Entwurf speichern' : undefined} />
            }
            onClick={() => say('Im Projekt gespeichert.')}
          >
            <Save aria-hidden />
            {!icon && 'Entwurf speichern'}
          </UI.TooltipTrigger>
          <UI.TooltipContent>Nur im aktuellen Projekt sichtbar</UI.TooltipContent>
        </UI.Tooltip>
      </div>
      <Feedback>{note}</Feedback>
    </UI.TooltipProvider>
  )
}
function Menus({ name, limited = false }) {
  const bar = name === 'menubar',
    context = name === 'context-menu'
  const title = context ? 'Quartalsbericht' : 'Monatsbericht'
  const [grid, setGrid] = useState(true),
    [view, setView] = useState('Kompakt')
  const [removed, remove] = useState(false),
    [confirm, ask] = useState(false),
    [note, say] = useState('')
  const trigger = useRef(null),
    cancel = useRef(null),
    reset = useRef(null)
  function request() {
    requestAnimationFrame(() => ask(true))
  }
  function save() {
    say(title + ' im Beispiel gespeichert.')
  }
  const actions = (
    <>
      <UI.DropdownMenuItem disabled={limited} onClick={save}>
        Bericht speichern
      </UI.DropdownMenuItem>
      {!context && (
        <UI.DropdownMenuSub>
          <UI.DropdownMenuSubTrigger>Exportieren</UI.DropdownMenuSubTrigger>
          <UI.DropdownMenuSubContent>
            {['PDF', 'CSV'].map((t) => (
              <UI.DropdownMenuItem key={t} onClick={() => say(t + ' vorbereitet.')}>
                {t}
              </UI.DropdownMenuItem>
            ))}
          </UI.DropdownMenuSubContent>
        </UI.DropdownMenuSub>
      )}
    </>
  )
  const settings = (
    <>
      <UI.DropdownMenuCheckboxItem checked={grid} onCheckedChange={setGrid} closeOnClick={false}>
        Raster anzeigen
      </UI.DropdownMenuCheckboxItem>
      {!context && (
        <UI.DropdownMenuRadioGroup value={view} onValueChange={setView}>
          {['Kompakt', 'Komfortabel'].map((t) => (
            <UI.DropdownMenuRadioItem key={t} value={t}>
              {t}
            </UI.DropdownMenuRadioItem>
          ))}
        </UI.DropdownMenuRadioGroup>
      )}
    </>
  )
  const danger = (
    <>
      <UI.DropdownMenuSeparator />
      <UI.DropdownMenuItem disabled={limited} variant="destructive" onClick={request}>
        Bericht löschen …
      </UI.DropdownMenuItem>
    </>
  )
  const report = (
    <div
      className="rounded-lg border"
      style={{
        padding: view === 'Kompakt' ? 12 : 22,
        background: grid ? 'repeating-linear-gradient(0deg,#fff,#fff 22px,#eee 23px)' : 'white',
      }}
    >
      <h2>{title}</h2>
      <small>
        {grid ? 'Raster eingeblendet' : 'Raster ausgeblendet'}
        {context ? '' : ' · ' + view}
      </small>
    </div>
  )
  return (
    <>
      {removed ? (
        <div className="between">
          <p>Bericht gelöscht.</p>
          <B
            ref={reset}
            onClick={() => {
              remove(false)
              requestAnimationFrame(() => trigger.current?.focus())
            }}
          >
            Beispiel zurücksetzen
          </B>
        </div>
      ) : (
        <>
          {limited && <small>Leserechte · Änderungen sind gesperrt</small>}
          {bar ? (
            <UI.Menubar aria-label="Monatsbericht bearbeiten">
              <UI.MenubarMenu>
                <UI.MenubarTrigger ref={trigger}>Datei</UI.MenubarTrigger>
                <UI.MenubarContent>
                  {actions}
                  {danger}
                </UI.MenubarContent>
              </UI.MenubarMenu>
              <UI.MenubarMenu>
                <UI.MenubarTrigger>Ansicht</UI.MenubarTrigger>
                <UI.MenubarContent>{settings}</UI.MenubarContent>
              </UI.MenubarMenu>
            </UI.Menubar>
          ) : (
            <div>
              <UI.DropdownMenu>
                <UI.DropdownMenuTrigger ref={trigger} render={<B />}>
                  Berichtsaktionen
                </UI.DropdownMenuTrigger>
                <UI.DropdownMenuContent>
                  {actions}
                  {settings}
                  {danger}
                </UI.DropdownMenuContent>
              </UI.DropdownMenu>
            </div>
          )}
          {context ? (
            <UI.ContextMenu>
              <UI.ContextMenuTrigger tabIndex={-1}>{report}</UI.ContextMenuTrigger>
              <UI.ContextMenuContent>
                <UI.ContextMenuItem disabled={limited} onClick={save}>
                  Bericht speichern
                </UI.ContextMenuItem>
                <UI.ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
                  Raster anzeigen
                </UI.ContextMenuCheckboxItem>
                <UI.ContextMenuSeparator />
                <UI.ContextMenuItem variant="destructive" disabled={limited} onClick={request}>
                  Bericht löschen …
                </UI.ContextMenuItem>
              </UI.ContextMenuContent>
            </UI.ContextMenu>
          ) : (
            report
          )}
          <Feedback>{note}</Feedback>
        </>
      )}
      <UI.AlertDialog open={confirm} onOpenChange={ask}>
        <UI.AlertDialogContent initialFocus={cancel} finalFocus={() => reset.current ?? trigger.current}>
          <UI.AlertDialogTitle>{title} löschen?</UI.AlertDialogTitle>
          <UI.AlertDialogDescription>
            Der Bericht und alle Fassungen gehen endgültig verloren.
          </UI.AlertDialogDescription>
          <div className="line">
            <B ref={cancel} onClick={() => ask(false)}>
              Abbrechen
            </B>
            <B
              variant="destructive"
              onClick={() => {
                remove(true)
                ask(false)
                say('')
              }}
            >
              {title} löschen
            </B>
          </div>
        </UI.AlertDialogContent>
      </UI.AlertDialog>
    </>
  )
}
// The fixed notification is rendered through a portal. Measure the actual text
// after wrapping so the iframe also leaves room for Undo at large text sizes.
function NoticeBody({ action }) {
  const content = useRef(null)
  useLayoutEffect(() => {
    const reserve = document.getElementById('live')
    const el = content.current
    const resize = () => reserve.style.setProperty('--notice-space', Math.ceil(el.offsetHeight + 42) + 'px')
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    resize()
    return () => {
      observer.disconnect()
      reserve.style.removeProperty('--notice-space')
    }
  }, [])
  return (
    <UI.ToastContent ref={content}>
      <div>
        <UI.ToastTitle />
        <UI.ToastDescription />
      </div>
      {action && <UI.ToastAction />}
      <UI.ToastClose aria-hidden={false} aria-label="Hinweis schliessen" />
    </UI.ToastContent>
  )
}

function Notices() {
  const { toasts } = useToastManager()
  // F6 has its own return path in Base UI. Entering by Tab also needs a destination
  // when dismissing the last notice would otherwise leave focus on the body.
  const previous = useRef(null)
  function returnOnDismiss(event) {
    const target = previous.current
    const viewport = event.currentTarget
    if (!target) return
    // Let the original close action run, then return before its exit animation
    // carries the focused action off-screen. Respect any other focus change.
    requestAnimationFrame(() => {
      if (!target.isConnected || !document.hasFocus()) return
      if (document.activeElement === document.body || viewport.contains(document.activeElement)) {
        target.focus()
      }
    })
  }
  return (
    <UI.ToastPortal>
      <UI.ToastViewport
        id="archive-notices"
        aria-label="Hinweise"
        onFocusCapture={(event) => {
          const from = event.relatedTarget
          if (from instanceof HTMLElement && !event.currentTarget.contains(from)) previous.current = from
        }}
        onBlurCapture={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
            previous.current = null
        }}
        onKeyDownCapture={(event) => {
          if (event.key === 'Escape') returnOnDismiss(event)
        }}
        onClickCapture={(event) => {
          if (event.target.closest('[data-slot=toast-close]')) returnOnDismiss(event)
        }}
      >
        {toasts.map((toast) => (
          <UI.Toast key={toast.id} toast={toast}>
            <NoticeBody action={!!toast.actionProps} />
          </UI.Toast>
        ))}
      </UI.ToastViewport>
    </UI.ToastPortal>
  )
}
function Note() {
  const { add, close } = useToastManager()
  const [archived, move] = useState(true),
    action = useRef(null)
  useEffect(() => {
    if (!archived) return
    const id = add({
      title: 'Notiz archiviert',
      description: 'Im Archiv verfügbar.',
      timeout: 0,
      actionProps: {
        children: 'Rückgängig',
        onClick: () => {
          move(false)
          requestAnimationFrame(() => action.current?.focus())
        },
      },
    })
    return () => close(id)
  }, [archived, add, close])
  return (
    <>
      <h2>{archived ? 'Archiv' : 'Notizen'}</h2>
      <div className="between">
        Sitzungsnotiz
        <B ref={action} onClick={() => move(!archived)}>
          {archived ? 'Wiederherstellen' : 'Archivieren'}
        </B>
      </div>
    </>
  )
}
function NoticeCase({ batch = false }) {
  return (
    <UI.ToastProvider>
      {batch ? <Batch /> : <Note />}
      <Notices />
    </UI.ToastProvider>
  )
}
function Batch() {
  const manager = useToastManager()
  const [done, set] = useState(false),
    [retry, finish] = useState(false)
  const id = useRef(null),
    heading = useRef(null)
  const direct = () => requestAnimationFrame(() => heading.current?.focus())
  function show(message) {
    if (id.current) manager.close(id.current)
    id.current = manager.add({
      title: message,
      description: 'Unter «Archiv» verfügbar.',
      type: 'success',
    })
  }
  return (
    <div className="stack">
      {!done ? (
        <>
          <h2 tabIndex={-1} ref={heading}>
            Drei Sitzungsnotizen
          </h2>
          <div>
            <B
              onClick={() => {
                show('2 Notizen archiviert')
                set(true)
                direct()
              }}
            >
              Alle archivieren
            </B>
          </div>
        </>
      ) : (
        <>
          <h2
            tabIndex={-1}
            ref={heading}
            data-focus-with="archive-notices"
            aria-describedby={retry ? undefined : 'archive-failed'}
          >
            Archiv
          </h2>
          <p>Kick-off · Entwurf{retry ? ' · Budget' : ''}</p>
          {!retry && (
            <div className="stack">
              <p id="archive-failed">«Budget» konnte nicht archiviert werden.</p>
              <div>
                <B
                  onClick={() => {
                    show('«Budget» archiviert')
                    finish(true)
                    direct()
                  }}
                >
                  Erneut versuchen
                </B>
              </div>
            </div>
          )}
          <div>
            <B
              variant="ghost"
              onClick={() => {
                manager.close(id.current)
                set(false)
                finish(false)
                direct()
              }}
            >
              Archivierung rückgängig machen
            </B>
          </div>
        </>
      )}
    </div>
  )
}
const menu = {
  task: Menus,
  compare: ({ name }) => <Menus name={name} limited />,
}
const edit = { task: Documents, compare: DocumentCases }
export const layers = {
  dialog: edit,
  sheet: edit,
  'alert-dialog': {
    task: () => <Documents name="alert-dialog" solo />,
    compare: DocumentCases,
  },
  drawer: { task: Filters, compare: () => <Filters long /> },
  popover: { task: previous.popover, compare: BriefHelp },
  'context-menu': menu,
  'dropdown-menu': menu,
  menubar: menu,
  tooltip: { task: VisibleSave, compare: () => <VisibleSave icon /> },
  'hover-card': {
    task: Profile,
    compare: () => (
      <Samples>
        <Sample label="Vorschau beim Namen">
          <Profile short />
        </Sample>
        <Sample label="Direkt lesbare Angabe">
          <h2>Kundenportal</h2>
          <p>Lea Brunner · Gestaltung</p>
          <small>Team Digitale Dienste · Bern</small>
        </Sample>
      </Samples>
    ),
  },
  toast: { task: NoticeCase, compare: () => <NoticeCase batch /> },
}
