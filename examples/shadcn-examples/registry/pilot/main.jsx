import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { Save } from 'lucide-react'
import {
  Button,
  Checkbox,
  Input,
  Label,
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
} from '../../.bound'
import { forms } from '../forms'
import { useArveExtension } from '../../src/protocol'
import '../../src/index.css'
import '../../.bound/layout.css'
import '../site.css'
import './comparisons.css'

function Panel({ title, children, hint, expanded = false }) {
  return (
    <details className="compare" open={expanded}>
      <summary>{title} vergleichen</summary>
      <div className="specimens">{children}</div>
      {hint && <p className="hint">{hint}</p>}
    </details>
  )
}
function Sample({ title, children }) {
  return (
    <div className="specimen">
      <small>{title}</small>
      <div className="line">{children}</div>
    </div>
  )
}
const variants = {
  default: 'Speichern',
  outline: 'Abbrechen',
  secondary: 'Vorschau',
  ghost: 'Bearbeiten',
  destructive: 'Löschen',
  link: 'Mehr erfahren',
}
function Buttons() {
  const [action, set] = useState('')
  const activate = (label) => () => set(label)
  return (
    <>
      <Panel title="Varianten" expanded>
        {Object.entries(variants).map(([variant, label]) => (
          <Sample title={variant} key={variant}>
            <Button variant={variant} onClick={activate(label)}>
              {label}
            </Button>
          </Sample>
        ))}
      </Panel>
      <Panel title="Grössen">
        {['xs', 'sm', 'default', 'lg'].map((size, i) => {
          const icon = size === 'default' ? 'icon' : 'icon-' + size
          return (
            <Sample key={size} title={size + ' / ' + icon + ' · ' + (24 + i * 4) + ' px'}>
              <Button size={size} onClick={activate('Speichern · ' + size)}>
                Speichern
              </Button>
              <Button
                variant="outline"
                size={icon}
                aria-label={'Speichern · ' + icon}
                onClick={activate('Speichern · ' + icon)}
              >
                <Save />
              </Button>
            </Sample>
          )
        })}
      </Panel>
      <Panel
        title="Zustände"
        hint="Fahre mit der Maus über «Speichern». Wechsle mit Tab zum Button und drücke die Leertaste."
      >
        <Sample title="Aktiv">
          <Button onClick={activate('Speichern')}>Speichern</Button>
        </Sample>
        <Sample title="Deaktiviert">
          <Button disabled>Speichern</Button>
        </Sample>
      </Panel>
      <p role="status" className="hint">
        {action ? 'Im Beispiel ausgelöst · ' + action : 'Alle Aktionen bleiben im Beispiel.'}
      </p>
    </>
  )
}
function Inputs() {
  const [value, set] = useState('Sommerplanung')
  const invalid = value.trim() === 'Sommerplanung'
  return (
    <Panel
      title="Zustände"
      expanded
      hint="Wechsle mit Tab zwischen den Feldern. Ändere den bereits vergebenen Namen, um den Fehler zu beheben."
    >
      {['Leer', 'Ausgefüllt', 'Validierung', 'Deaktiviert'].map((label, i) => (
        <Sample key={label} title={label}>
          <div className="project">
            <Label htmlFor={'project-' + i}>Projektname</Label>
            <Input
              id={'project-' + i}
              disabled={i === 3}
              placeholder="z. B. Herbstplanung"
              {...(i === 2
                ? {
                    value,
                    onChange: (e) => set(e.target.value),
                    'aria-invalid': invalid,
                    'aria-describedby': invalid ? 'duplicate' : undefined,
                  }
                : { defaultValue: i ? 'Sommerplanung' : '' })}
            />
            {i === 2 && invalid && (
              <small id="duplicate" role="alert">
                Dieser Name ist bereits vergeben.
              </small>
            )}
          </div>
        </Sample>
      ))}
    </Panel>
  )
}
function Checks() {
  const [checked, setChecked] = useState([true, false])
  const count = checked.filter(Boolean).length
  const [agreed, setAgreed] = useState(false)
  return (
    <Panel
      title="Zustände"
      expanded
      hint="Mit Tab erreichst du die aktiven Kästchen. Mit der Leertaste änderst du die Auswahl."
    >
      <Sample title="Unabhängige Auswahl">
        <Label>
          <Checkbox />
          Projekt A
        </Label>
        <Label>
          <Checkbox defaultChecked />
          Projekt B
        </Label>
      </Sample>
      <Sample title={count + ' von 2 ausgewählt'}>
        <Label>
          <Checkbox
            indeterminate={count === 1}
            checked={count === 2}
            onCheckedChange={(v) => setChecked([v, v])}
          />
          Alle Projekte
        </Label>
        <div className="line">
          {['A', 'B'].map((name, i) => (
            <Label key={name}>
              <Checkbox
                checked={checked[i]}
                onCheckedChange={(v) => setChecked(checked.map((old, j) => (j === i ? v : old)))}
              />
              {name}
            </Label>
          ))}
        </div>
      </Sample>
      <Sample title="Pflichtfeld">
        <Label>
          <Checkbox
            required
            checked={agreed}
            onCheckedChange={setAgreed}
            aria-invalid={!agreed}
            aria-describedby={!agreed ? 'missing' : undefined}
          />
          Bedingungen akzeptieren
        </Label>
        {!agreed && (
          <small id="missing" role="alert">
            Bitte bestätige die Bedingungen.
          </small>
        )}
      </Sample>
      <Sample title="Deaktiviert">
        <Label>
          <Checkbox disabled defaultChecked />
          Projekt C
        </Label>
      </Sample>
    </Panel>
  )
}
function Shipping({ title, multiple = false, size = 'default', ...props }) {
  return (
    <Sample title={title}>
      <Select multiple={multiple} defaultValue={multiple ? ['Post', 'Express'] : 'Post'} {...props}>
        <SelectTrigger size={size} aria-label={'Versandart · ' + title}>
          <SelectValue placeholder="Auswählen">
            {(v) => (Array.isArray(v) ? v.join(', ') || 'Auswählen' : v)}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {['Post', 'Express', 'Kurier'].map((v) => (
            <SelectItem value={v} key={v}>
              {v}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Sample>
  )
}
function Selects() {
  return (
    <>
      <Panel
        title="Varianten"
        expanded
        hint="Bei der Mehrfachauswahl kannst du mehrere Versandarten kombinieren."
      >
        <Shipping title="Standard" />
        <Shipping title="Kompakt" size="sm" />
        <Shipping title="Mehrfachauswahl" multiple />
      </Panel>
      <Panel
        title="Zustände"
        hint="Öffne die Liste und bewege die Markierung mit den Pfeiltasten. Enter übernimmt die Wahl, Escape behält den bisherigen Wert."
      >
        <Shipping title="Änderbar" />
        <Shipping title="Schreibgeschützt" readOnly />
        <Shipping title="Deaktiviert" disabled />
      </Panel>
    </>
  )
}
const name = new URLSearchParams(location.search).get('entry')
const groups = { button: Buttons, input: Inputs, checkbox: Checks, select: Selects }
function Host() {
  useArveExtension()
  if (!Object.hasOwn(groups, name)) throw Error('Unknown entry ' + name)
  const Example = forms[name],
    Comparisons = groups[name]
  return (
    <>
      <section id="live" data-case={name}>
        <div className="stack">
          <Example name={name} />
        </div>
      </section>
      <section aria-label="Interaktive Vergleiche">
        <Comparisons />
      </section>
    </>
  )
}
createRoot(document.getElementById('root')).render(<Host />)
