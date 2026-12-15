import { createRoot } from 'react-dom/client'
import { useState, useEffect, useRef } from 'react'
import {
  Button,
  Input,
  Label,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '../../.bound'
import { useExampleFocus } from '../../handbook/example-focus'
import { useArveExtension } from '../../src/protocol'
import '../../src/index.css'
import '../../.bound/layout.css'
import '../site.css'
import './interaction.css'

function Recognition() {
  const [subject, edit] = useState('Rückfrage')
  const [saved, save] = useState('')
  return (
    <div className="stack">
      <p>
        Lies zuerst die <a href="#hinweis">Hinweise zum Betreff</a>.
      </p>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault()
          save(subject.trim())
        }}
      >
        <Label htmlFor="subject">Betreff</Label>
        <div className="line">
          <Input
            id="subject"
            value={subject}
            maxLength={60}
            onChange={(e) => {
              edit(e.target.value)
              save('')
            }}
          />
          <Button type="submit" disabled={!subject.trim()}>
            Speichern
          </Button>
        </div>
        <p id="hinweis" tabIndex={-1} className="hint">
          Beschreibe dein Anliegen in wenigen Worten.
        </p>
        <p role="status" className="feedback">
          {saved && 'Im Beispiel gespeichert · ' + saved}
        </p>
      </form>
    </div>
  )
}

function States() {
  const [saved, save] = useState(false)
  return (
    <div className="stack">
      <div className="states">
        {['Bereit', 'Hover', 'Tastaturfokus', 'Gedrückt'].map((label, i) => (
          <div key={label} className="sample">
            <small>{label}</small>
            <div inert data-signal={i}>
              <Button>Speichern</Button>
              <a href="#bericht">Bericht</a>
            </div>
          </div>
        ))}
      </div>
      <div className="line try-states">
        <small>Ausprobieren</small>
        <Button onClick={() => save(true)}>Speichern</Button>
        <a href="#bericht">Bericht</a>
        <span role="status">{saved && 'Gespeichert'}</span>
      </div>
      <p tabIndex={-1} className="hint" id="bericht">
        Bericht · 12 neue Anfragen
      </p>
    </div>
  )
}

function Focus() {
  const [selected, select] = useState(['Fotos'])
  const [ring, position] = useState(null)
  const track = useRef(null)
  function measure() {
    const el = document.activeElement
    if (!track.current?.contains(el)) {
      position(null)
      return
    }
    const box = track.current.getBoundingClientRect(),
      b = el.getBoundingClientRect()
    position({
      left: b.left - box.left - 6,
      top: b.top - box.top - 6,
      width: b.width + 12,
      height: b.height + 12,
    })
  }
  useEffect(() => {
    const observer = new ResizeObserver(measure)
    observer.observe(track.current)
    return () => observer.disconnect()
  }, [])
  const options = ['Fotos', 'Briefe', 'Notizen']
  return (
    <div className="stack">
      <div className="rings">
        {['Hell', 'Dunkel'].map((label) => (
          <div key={label}>
            <div inert>
              <Button variant="outline">Weiter</Button>
            </div>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div
        ref={track}
        className="line focuspath"
        role="group"
        aria-label="Ordner markieren"
        onFocusCapture={measure}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) position(null)
        }}
      >
        {options.map((v) => (
          <Button
            key={v}
            variant="outline"
            aria-pressed={selected.includes(v)}
            onClick={() =>
              select((prev) =>
                prev.includes(v)
                  ? prev.filter((item) => item !== v)
                  : [...prev, v],
              )
            }
          >
            <span aria-hidden="true">{selected.includes(v) ? '✓' : '＋'}</span>
            {v}
          </Button>
        ))}
        {ring && <span className="flight" aria-hidden="true" style={ring} />}
      </div>
      <small role="status">
        Markiert · {selected.join(', ') || 'Keine Ordner'}
      </small>
    </div>
  )
}

function Period() {
  const [value, select] = useState('Monat')
  const [reset, report] = useState(false)
  return (
    <div className="stack">
      <div className="line">
        <a href="#uebersicht">Zur Übersicht</a>
        <a href="#uebersicht" className="strong-link">
          Zur Übersicht →
        </a>
      </div>
      <div className="stack overview" id="uebersicht" tabIndex={-1}>
        <strong id="period">Zeitraum</strong>
        <RadioGroup
          aria-labelledby="period"
          value={value}
          onValueChange={(v) => {
            select(v)
            report(false)
          }}
          className="period"
        >
          {['Monat', 'Quartal', 'Jahr'].map((t) => (
            <Label key={t}>
              <RadioGroupItem value={t} />
              {t}
            </Label>
          ))}
        </RadioGroup>
        <div className="between">
          <span role="status">
            {reset ? 'Zurückgesetzt' : 'Ausgewählt'} · {value}
          </span>
          <Button
            variant="outline"
            onClick={() => {
              select('Monat')
              report(true)
            }}
          >
            Filter zurücksetzen
          </Button>
        </div>
      </div>
    </div>
  )
}

function Rename() {
  const [name, save] = useState('Meine Übersicht')
  const [draft, edit] = useState(name)
  const [open, toggle] = useState(false)
  const [status, report] = useState('')
  const field = useRef(null)
  return (
    <div
      className="stack"
      style={{ minHeight: open ? 310 : undefined, alignContent: 'start' }}
    >
      <div className="between">
        <strong className="name">{name}</strong>
        <Dialog
          open={open}
          onOpenChange={(next) => {
            if (next) {
              edit(name)
              report('')
            } else report('Änderung verworfen.')
            toggle(next)
          }}
        >
          <DialogTrigger render={<Button variant="outline" />}>
            Name bearbeiten
          </DialogTrigger>
          <DialogContent
            className="edit-dialog"
            initialFocus={field}
            showCloseButton={false}
          >
            <DialogTitle>Name bearbeiten</DialogTitle>
            <DialogDescription>
              Mit Escape verwirfst du die Eingabe.
            </DialogDescription>
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault()
                if (!draft.trim()) return
                save(draft.trim())
                report('Name übernommen.')
                toggle(false)
              }}
            >
              <Label htmlFor="name">Name der Übersicht</Label>
              <Input
                ref={field}
                id="name"
                maxLength={60}
                required
                aria-invalid={!draft.trim() || undefined}
                aria-describedby={!draft.trim() ? 'name-error' : undefined}
                value={draft}
                onChange={(e) => edit(e.target.value)}
              />
              <small role="status" id="name-error">
                {!draft.trim() && 'Gib einen Namen ein.'}
              </small>
              <div className="line">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    report('Änderung verworfen.')
                    toggle(false)
                  }}
                >
                  Abbrechen
                </Button>
                <Button type="submit" disabled={!draft.trim()}>
                  Übernehmen
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <small role="status">
        {status || 'Nur in diesem Beispiel gespeichert.'}
      </small>
    </div>
  )
}

function Availability() {
  const [ready, set] = useState(false)
  const [done, confirm] = useState(false)
  return (
    <div className="stack">
      <Label>
        <Checkbox
          checked={ready}
          onCheckedChange={(v) => {
            set(v)
            confirm(false)
          }}
        />
        Angaben vollständig
      </Label>
      <div className="line">
        <Button
          disabled={!ready || done}
          aria-describedby="reason"
          onClick={() => confirm(true)}
        >
          Angaben bestätigen
        </Button>
        <span id="reason" role="status">
          {done
            ? 'Angaben bestätigt.'
            : ready
              ? 'Bereit zum Bestätigen.'
              : 'Vervollständige zuerst die Angaben.'}
        </span>
      </div>
    </div>
  )
}
const entries = {
  recognition: Recognition,
  states: States,
  focus: Focus,
  period: Period,
  rename: Rename,
  availability: Availability,
}
function App() {
  useExampleFocus()
  useArveExtension()
  const Example =
    entries[new URLSearchParams(location.search).get('entry')] ?? Recognition
  return (
    <div className="interaction">
      <Example />
    </div>
  )
}
createRoot(document.getElementById('root')).render(<App />)
