import { useState, useRef } from 'react'
import { B, Check, Icon, Feedback } from './ui'
import { Menu } from '@base-ui/react/menu'
import { Menubar } from '@base-ui/react/menubar'
function Modal({ name }) {
  const alert = name === 'alert-dialog',
    drawer = name === 'drawer',
    sheet = name === 'sheet',
    pop = name === 'popover'
  const [project, rename] = useState(
    alert ? 'Sommerfest' : pop ? 'Wochenbericht' : sheet ? 'Gartenplanung' : 'Sommerausstellung',
  )
  const [draft, edit] = useState(project),
    [filter, apply] = useState(null),
    [checked, set] = useState(true),
    [active, toggle] = useState(false),
    [deleted, remove] = useState(false)
  const ref = useRef(null),
    trigger = useRef(null),
    start = useRef(0)
  const label = alert
    ? 'Projekt löschen'
    : drawer
      ? 'Filter öffnen'
      : sheet
        ? 'Projekt bearbeiten'
        : pop
          ? 'Projektname ändern'
          : 'Projekt umbenennen'
  function open() {
    edit(project)
    set(filter ?? true)
    toggle(true)
    if (!pop) ref.current.showModal()
    requestAnimationFrame(() => ref.current.querySelector(alert ? 'button' : 'input')?.focus())
  }
  function close() {
    if (!pop) ref.current.close()
    toggle(false)
    trigger.current.focus()
  }
  function confirm(e) {
    e.preventDefault()
    if (alert) remove(true)
    else if (drawer) apply(checked)
    else rename(draft.trim())
    close()
  }
  if (deleted)
    return (
      <div className="between" role="status">
        Projekt im Beispiel gelöscht.<B onClick={() => remove(false)}>Zurücksetzen</B>
      </div>
    )
  const Layer = pop ? 'div' : 'dialog'
  return (
    <div style={{ minHeight: active && !pop ? 300 : undefined }} className="stack">
      <div className="card between">
        <div>
          <small>{drawer ? 'Auftragsliste' : 'Projektübersicht'}</small>
          <h2>{drawer ? (filter ? '12 offene Aufträge' : '28 Aufträge') : project}</h2>
        </div>
        <button
          ref={trigger}
          aria-haspopup="dialog"
          className={'cn-button cn-button-variant-' + (alert ? 'destructive' : 'outline')}
          onClick={active ? close : open}
        >
          {label}
        </button>
      </div>
      <Layer
        ref={ref}
        hidden={pop && !active}
        className={'layer ' + name}
        role={alert ? 'alertdialog' : 'dialog'}
        aria-labelledby="heading"
        aria-describedby={alert || pop ? 'description' : undefined}
        onCancel={() => toggle(false)}
        onKeyDown={(e) => {
          if (pop && e.key === 'Escape') close()
        }}
        onClick={(e) => {
          if (!pop && !alert && e.target === ref.current) close()
        }}
      >
        <form className="stack" onSubmit={confirm}>
          {drawer && (
            <div
              aria-hidden="true"
              className="handle"
              onPointerDown={(e) => {
                start.current = e.clientY
                e.target.setPointerCapture(e.pointerId)
              }}
              onPointerUp={(e) => {
                if (e.clientY - start.current > 36) close()
              }}
            />
          )}
          <div className="between">
            <h2 id="heading">
              {alert
                ? 'Projekt Sommerfest löschen?'
                : drawer
                  ? 'Aufträge filtern'
                  : pop
                    ? 'Projektname'
                    : label}
            </h2>
            {!alert && !drawer && !pop && (
              <button aria-label="Schliessen" type="button" className="chip" onClick={close}>
                <Icon name="close" />
              </button>
            )}
          </div>
          {alert ? (
            <p id="description">
              Das Projekt und seine Dateien werden endgültig gelöscht. Diese Handlung kann nicht rückgängig
              gemacht werden.
            </p>
          ) : drawer ? (
            <Check checked={checked} set={set}>
              Nur offene Aufträge
            </Check>
          ) : (
            <>
              {pop && <small id="description">Gib dem Projekt einen neuen Namen.</small>}
              <label>
                {pop ? 'Name' : 'Projektname'}
                <input
                  aria-invalid={!draft.trim()}
                  aria-describedby={draft.trim() ? undefined : 'empty-name'}
                  value={draft}
                  required
                  onChange={(e) => edit(e.target.value)}
                />
              </label>
              {!draft.trim() && (
                <small id="empty-name" role="alert" className="error">
                  Gib einen Projektnamen ein.
                </small>
              )}
            </>
          )}
          <div className="line" style={{ justifyContent: 'end' }}>
            <B type="button" onClick={close}>
              {drawer || pop ? 'Schliessen' : 'Abbrechen'}
            </B>
            <button
              type="submit"
              disabled={!draft.trim()}
              className={'cn-button cn-button-variant-' + (alert ? 'destructive' : 'default')}
            >
              {alert
                ? 'Projekt löschen'
                : drawer
                  ? (checked ? 12 : 28) + ' Aufträge anzeigen'
                  : sheet
                    ? 'Änderungen speichern'
                    : 'Speichern'}
            </button>
          </div>
        </form>
      </Layer>
    </div>
  )
}
function ReportMenu({ name }) {
  const bar = name === 'menubar',
    context = name === 'context-menu'
  const [grid, check] = useState(true),
    [view, set] = useState('Kompakt'),
    [note, say] = useState(''),
    [open, show] = useState(''),
    [confirm, ask] = useState(false)
  const trigger = useRef(null)
  const item = (title) => (
    <Menu.Item onClick={() => say(title + ' · Im Beispiel ausgeführt')}>{title}</Menu.Item>
  )
  const popup = (children) => (
    <Menu.Portal>
      <Menu.Positioner sideOffset={4} collisionAvoidance={{ side: 'none' }}>
        <Menu.Popup className="report-menu">{children}</Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  )
  const group = (title) => (
    <Menu.Root key={title} onOpenChange={(v) => show((prev) => (v ? title : prev === title ? '' : prev))}>
      <Menu.Trigger
        ref={title === 'Datei' ? trigger : undefined}
        className={bar ? 'chip' : 'cn-button cn-button-variant-outline'}
      >
        {bar ? title : context ? 'Berichtsaktionen' : 'Berichtaktionen'} {!bar && <Icon name="down" />}
      </Menu.Trigger>
      {popup(
        <>
          {title === 'Bearbeiten'
            ? item('Titel bearbeiten')
            : title !== 'Ansicht' && (
                <>
                  {item('Bericht speichern')}
                  {!context && (
                    <Menu.SubmenuRoot>
                      <Menu.SubmenuTrigger>
                        Exportieren
                        <Icon name="right" />
                      </Menu.SubmenuTrigger>
                      {popup(
                        <>
                          {item('PDF')}
                          {item('CSV')}
                        </>,
                      )}
                    </Menu.SubmenuRoot>
                  )}
                </>
              )}
          {(!bar || title === 'Ansicht') && (
            <>
              <Menu.CheckboxItem checked={grid} onCheckedChange={check} closeOnClick={false}>
                Raster anzeigen
                <Menu.CheckboxItemIndicator>
                  <Icon name="check" />
                </Menu.CheckboxItemIndicator>
              </Menu.CheckboxItem>
              {!context && (
                <Menu.RadioGroup value={view} onValueChange={set}>
                  {['Kompakt', 'Komfortabel'].map((v) => (
                    <Menu.RadioItem value={v} key={v}>
                      {v}
                      <Menu.RadioItemIndicator>
                        <span aria-hidden="true">●</span>
                      </Menu.RadioItemIndicator>
                    </Menu.RadioItem>
                  ))}
                </Menu.RadioGroup>
              )}
            </>
          )}
          {title === 'Datei' && (
            <>
              <Menu.Separator />
              <Menu.Item className="error" onClick={() => ask(true)}>
                Bericht löschen
              </Menu.Item>
            </>
          )}
        </>,
      )}
    </Menu.Root>
  )
  return (
    <div
      className="stack"
      style={{ minHeight: open ? 365 : 0 }}
      onContextMenu={(e) => {
        if (context) {
          e.preventDefault()
          trigger.current.click()
        }
      }}
      onKeyDown={(e) => {
        if (context && (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10'))) {
          e.preventDefault()
          trigger.current.click()
        }
      }}
    >
      {bar ? (
        <Menubar className="line">{['Datei', 'Bearbeiten', 'Ansicht'].map(group)}</Menubar>
      ) : (
        <div>{group('Datei')}</div>
      )}
      <div
        className="card stack"
        style={{
          background: grid
            ? 'repeating-linear-gradient(0deg,#fff,#fff 23px,#f5f5f5 23px,#f5f5f5 24px)'
            : 'white',
          padding: view === 'Kompakt' ? 14 : 24,
        }}
      >
        <h2>{context ? 'Quartalsbericht' : 'Monatsbericht'}</h2>
        <small>
          {grid ? 'Raster eingeblendet' : 'Raster ausgeblendet'} · {view}
        </small>
      </div>
      {confirm && (
        <div className="between">
          <b>Bericht löschen?</b>
          <B onClick={() => ask(false)}>Abbrechen</B>
          <B
            onClick={() => {
              ask(false)
              say('Löschen im Beispiel bestätigt')
            }}
          >
            Bestätigen
          </B>
        </div>
      )}
      <Feedback>{note}</Feedback>
    </div>
  )
}
function Hint({ name }) {
  const [open, set] = useState(false),
    [result, save] = useState(false)
  const props = {
    onMouseEnter: () => set(true),
    onMouseLeave: () => set(false),
    onFocus: () => set(true),
    onBlur: () => set(false),
    onKeyDown: (e) => {
      if (e.key === 'Escape') set(false)
    },
  }
  if (name === 'tooltip')
    return (
      <div className="card stack" style={{ paddingTop: 50, position: 'relative' }}>
        <div className="between">
          <b>Jahresbericht</b>
          <button
            {...props}
            className="control"
            style={{ width: 'auto' }}
            aria-label="Dokument speichern"
            onClick={() => save(true)}
          >
            <Icon name="save" />
          </button>
        </div>
        {open && (
          <div className="tag dark" role="tooltip" style={{ position: 'absolute', right: 12, top: 12 }}>
            Dokument speichern
          </div>
        )}
        <small>Speichert im aktuellen Projekt.</small>
        <Feedback>{result && 'Speichern im Beispiel bestätigt'}</Feedback>
      </div>
    )
  return (
    <div className="card stack">
      <h2>Kundenportal</h2>
      <p>
        Verantwortlich ·{' '}
        <a
          {...props}
          href="#profil"
          onClick={(e) => {
            e.preventDefault()
            save(!result)
            set(false)
          }}
        >
          Nora Keller
        </a>
      </p>
      {(open || result) && (
        <div id="profil" className="muted">
          <div className="line">
            <span className="round">NK</span>
            <b>Nora Keller</b>
            <small>Projektleitung</small>
          </div>
          <p>Koordiniert die Einführung des Kundenportals.</p>
          {result && <p>Team · Digitale Dienste</p>}
        </div>
      )}
    </div>
  )
}
function Toast() {
  const [archived, move] = useState(true),
    [visible, show] = useState(true)
  function change(v) {
    move(v)
    show(v)
  }
  return (
    <>
      <h2>{archived ? 'Archiv' : 'Notizen'}</h2>
      <div className="between">
        <span>Sitzungsnotiz</span>
        <B onClick={() => change(!archived)}>{archived ? 'Wiederherstellen' : 'Archivieren'}</B>
      </div>
      {visible && (
        <div className="card between">
          <div role="status">
            <b>Notiz archiviert</b>
            <div className="hint">Im Archiv verfügbar.</div>
          </div>
          <B onClick={() => change(false)}>Rückgängig</B>
          <button className="chip" aria-label="Schliessen" onClick={() => show(false)}>
            <Icon name="close" />
          </button>
        </div>
      )}
    </>
  )
}
export const layers = {
  dialog: Modal,
  'alert-dialog': Modal,
  drawer: Modal,
  popover: Modal,
  sheet: Modal,
  'hover-card': Hint,
  tooltip: Hint,
  toast: Toast,
  'context-menu': ReportMenu,
  'dropdown-menu': ReportMenu,
  menubar: ReportMenu,
}
