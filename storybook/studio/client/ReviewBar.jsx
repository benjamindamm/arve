import { useSyncExternalStore } from 'react'
import { Menu } from '@base-ui/react/menu'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Image,
  Layers,
  Link2,
  List,
  MessageSquare,
  NotebookPen,
  PenLine,
  SlidersHorizontal,
} from 'lucide-react'
import { IconButton } from './shared'

const landscape = matchMedia('(min-width: 420px) and (max-height: 410px)')
const sideMenu = () => landscape.matches
function onOrientationChange(notify) {
  landscape.addEventListener('change', notify)
  return () => landscape.removeEventListener('change', notify)
}

function Picker({ name, trigger, children, className = '' }) {
  const beside = useSyncExternalStore(onOrientationChange, sideMenu)
  return (
    <Menu.Root>
      <Menu.Trigger className={className} aria-label={name} title={name}>
        {trigger}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Backdrop className="picker-backdrop" />
        <Menu.Positioner
          className="more-position"
          side={beside ? 'left' : 'bottom'}
          align={beside ? 'center' : 'end'}
          sideOffset={6}
          collisionPadding={8}
        >
          <Menu.Popup className="more-menu studio-picker" aria-label={name}>
            {children}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

export function PageTools({
  mode,
  setMode,
  view,
  panel,
  canEdit,
  openPanel,
  simulation,
  setModal,
  focus,
  sync,
  setSync,
}) {
  if (panel === 'editor') return null
  const names = {
    compare: 'Vergleich',
    target: view.targetPublished ? 'Veröffentlicht' : 'Original',
    incoming: 'Entwurf',
    result: 'Ergebnis',
    base: 'Basis',
  }
  const options = view.hasBase
    ? ['compare', 'target', 'incoming', ...(focus?.conflict ? ['base'] : []), 'result']
    : ['target', 'incoming']
  const messages = view.comments.filter((c) => c.page === view.selected.id)
  const tools = [
    [List, 'Änderungen', 'fields', view.changes.length],
    [MessageSquare, 'Gespräch', 'talk', messages.length],
    [Image, 'Bilder', 'images', view.versions.incoming?.images.length],
    [NotebookPen, 'Meine Notizen', 'notes'],
  ]
  return (
    <div className="actions">
      <Picker
        name={'Ansicht · ' + names[mode]}
        className={'view-trigger' + (mode === 'compare' ? ' comparing' : '')}
        trigger={
          <>
            <Columns2 />
            <span>{names[mode]}</span>
            <ChevronDown />
          </>
        }
      >
        {options.map((id) => (
          <Menu.Item key={id} aria-current={id === mode ? 'true' : undefined} onClick={() => setMode(id)}>
            {names[id]}
            {mode === id && <Check />}
          </Menu.Item>
        ))}
        {mode === 'compare' && (
          <>
            <Menu.Separator />
            <Menu.Item onClick={() => setSync(!sync)}>
              <Link2 />
              {sync ? 'Getrennt scrollen' : 'Synchron scrollen'}
            </Menu.Item>
          </>
        )}
      </Picker>
      {canEdit && (
        <IconButton title="Korrigieren" onClick={() => openPanel('editor')}>
          <PenLine />
        </IconButton>
      )}
      {!simulation && (
        <Picker
          name="Werkzeuge"
          className="icon tools-trigger"
          trigger={
            <>
              <SlidersHorizontal />
              {view.selected.questions > 0 && <span className="task-dot" />}
            </>
          }
        >
          {tools.map(([Icon, name, key, count]) => (
            <Menu.Item key={key} onClick={() => openPanel(key)}>
              <Icon />
              {name}
              {count > 0 && <small>{count}</small>}
            </Menu.Item>
          ))}
          <Menu.Separator />
          <Menu.Item onClick={() => setModal('actions')}>
            <Layers />
            Weitere Aktionen
          </Menu.Item>
        </Picker>
      )}
    </div>
  )
}

const compactLabels = {
  'Ergebnis prüfen': 'Ergebnis',
  'Gesamtstand prüfen': 'Gesamtstand',
  'Vorschlag vorbereiten': 'Vorbereiten',
}

// One destination at a time. Never lead people into the approval dialog
// while a decision or a question elsewhere in the draft is outstanding.
function NextAction({
  view,
  sys,
  mode,
  changed,
  busy,
  dirty,
  setModal,
  evaluate,
  navigate,
  next,
  simulation,
  focus,
  ordered,
  goto,
  openPanel,
  active,
  act,
  setMode,
  resultReady,
}) {
  const { access, selected } = view
  if (!active || !access.review || view.errors.length) return null
  const disabled = changed || busy || dirty
  const button = (name, action, blocked = false) => (
    <button className="primary" aria-label={name} onClick={action} disabled={disabled || blocked}>
      {compactLabels[name] ? (
        <>
          <span className="full-action">{name}</span>
          <span className="compact-action">{compactLabels[name]}</span>
        </>
      ) : (
        name
      )}
      <ArrowRight />
    </button>
  )
  if (view.open || view.pending) {
    if (mode !== 'compare') return null
    const waiting = (item) => ['ask', 'open'].includes(item?.decision)
    if (waiting(focus)) return null
    const index = ordered.findIndex(waiting)
    if (index >= 0) return button('Offene Stelle', () => goto(index))
    if (selected.questions) return button('Rückfragen', () => openPanel('talk'))
    const other = view.rows.find((row) => row.status === 'clarify' && row.id !== selected.id)
    return other && button('Offene Seite', () => navigate(other.id))
  }
  if (view.ready && access.publish) {
    return button(
      simulation ? 'Vorschlag vorbereiten' : 'Übernehmen',
      () => (simulation ? act('integrate') : setModal('integrate')),
      !sys.capabilities.integrate,
    )
  }
  if (view.complete && access.publish) return button('Gesamtstand prüfen', evaluate)
  if (next && (!selected.required || selected.status === 'checked'))
    return button('Nächste Seite', () => navigate(next.id))
  if (!selected.required) return null
  if (access.publish)
    return button(
      mode === 'result' ? 'Freigeben' : 'Ergebnis prüfen',
      evaluate,
      mode === 'result' && !resultReady,
    )
  if (mode !== 'result') return button('Ergebnis prüfen', () => setMode('result'))
  return button('Prüfen', evaluate)
}

export function ReviewBar(props) {
  const { focus, view, mode, setMode, position, ordered, openPanel, goto, panel, labels, active } = props
  const compare = mode === 'compare'
  const step = compare && focus
  const multiple = ordered.length > 1
  const title = position + 1 + ' / ' + ordered.length
  return (
    <footer className="resolve">
      {step && (
        <div className="step">
          {multiple && (
            <IconButton title="Vorherige Änderung" onClick={() => goto(position - 1)}>
              <ChevronLeft />
            </IconButton>
          )}
          {multiple && (
            <IconButton title="Nächste Änderung" onClick={() => goto(position + 1)}>
              <ChevronRight />
            </IconButton>
          )}
          <button
            className="change-title"
            aria-live="polite"
            aria-atomic="true"
            aria-expanded={panel === 'fields'}
            title={'Änderungen · ' + focus.label}
            onClick={() => openPanel('fields')}
          >
            <span className="header-sr">Änderungen · </span>
            <List />
            <span>{title}</span>
            <strong>{focus.label}</strong>
          </button>
        </div>
      )}
      {!compare && (
        <button className="back-compare" onClick={() => setMode('compare')}>
          <ArrowLeft />
          Vergleich
        </button>
      )}
      {step && !(active && view.access.review) && <p>{labels[focus.decision]}</p>}
      <NextAction {...props} />
    </footer>
  )
}
