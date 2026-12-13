import { Fragment, useState, useRef } from 'react'
import { Switch } from '@base-ui/react/switch'
import { Select } from '@base-ui/react/select'
import { Combobox } from '@base-ui/react/combobox'
import { OTPField } from '@base-ui/react/otp-field'
import { Slider } from '@base-ui/react/slider'
import { B, Check, Icon, Feedback } from './ui'

function Action({ name }) {
  const [disabled, disable] = useState(false),
    [result, set] = useState(''),
    [count, inc] = useState(0)
  const act = (label) => {
    inc(count + 1)
    set(label + ' · Aktivierung ' + (count + 1) + ' im Beispiel')
  }
  if (name === 'button-group')
    return (
      <>
        <h2>Monatsbericht Oktober</h2>
        <small>24 Aufträge abgeschlossen · 3 offen</small>
        <div className="group">
          {['Speichern', 'Exportieren'].map((t) => (
            <B key={t} onClick={() => act(t)}>
              {t}
            </B>
          ))}
        </div>
        <Feedback>{result}</Feedback>
      </>
    )
  return (
    <>
      <div className="line">
        {['Default', 'Outline'].map((variant, i) => (
          <B primary={!i} key={variant} disabled={disabled} onClick={() => act(variant)}>
            Rechnung herunterladen
          </B>
        ))}
      </div>
      <Check checked={disabled} set={disable}>
        Deaktiviert
      </Check>
      <Feedback>{result || 'Die Probe startet keinen Download.'}</Feedback>
    </>
  )
}
function Export() {
  const [values, set] = useState(['Tabellen', 'Erläuterungen']),
    [result, save] = useState('')
  return (
    <>
      <fieldset className="stack">
        <legend>Was soll der Export enthalten?</legend>
        <small>Mehrere Optionen sind möglich.</small>
        {['Tabellen', 'Abbildungen', 'Erläuterungen'].map((v) => (
          <Check
            key={v}
            checked={values.includes(v)}
            set={(checked) => set(checked ? [...values, v] : values.filter((x) => x !== v))}
          >
            {v}
          </Check>
        ))}
      </fieldset>
      <div className="line">
        <B primary disabled={!values.length} onClick={() => save(values.join(', '))}>
          Auswahl übernehmen
        </B>
        <small>Wird beim Absenden übernommen.</small>
      </div>
      <Feedback>{result && 'Übernommen für die Vorschau · ' + result}</Feedback>
    </>
  )
}
function Notifications() {
  const [v, set] = useState(false),
    [lock, disable] = useState(false)
  return (
    <>
      <h2>Nachrichten zu deinem Arbeitsbereich</h2>
      <div className="between card">
        <div>
          <strong id="name">Benachrichtigungen</strong>
          <div id="help" className="hint">
            Nachrichten zu neuen Aufgaben
          </div>
        </div>
        <div className="line">
          <small>{v ? 'Ein' : 'Aus'}</small>
          <Switch.Root
            aria-labelledby="name"
            aria-describedby="help"
            data-slot="switch"
            checked={v}
            onCheckedChange={set}
            disabled={lock}
          >
            <Switch.Thumb data-slot="switch-thumb" />
          </Switch.Root>
        </div>
      </div>
      <Check checked={lock} set={disable}>
        Deaktiviert
      </Check>
    </>
  )
}
function Volume() {
  const [v, set] = useState([40])
  return (
    <Slider.Root className="stack" value={v} onValueChange={set} step={5}>
      <div className="between">
        <Slider.Label>Wiedergabelautstärke</Slider.Label>
        <output>{v[0]} %</output>
      </div>
      <Slider.Control style={{ paddingBlock: 10, touchAction: 'none' }}>
        <Slider.Track style={{ background: '#eee', height: 6, borderRadius: 10 }}>
          <Slider.Indicator style={{ background: '#171717', height: 6, borderRadius: 10 }} />
          <Slider.Thumb
            style={{
              width: 16,
              height: 16,
              borderRadius: 20,
              background: 'white',
              border: '1px solid #222',
              boxShadow: '0 1px 3px #0002',
            }}
            getAriaValueText={(value) => value + ' Prozent'}
          />
        </Slider.Track>
      </Slider.Control>
      <div className="between hint">
        <span>0 %</span>
        <span>Schritte von 5 %</span>
        <span>100 %</span>
      </div>
    </Slider.Root>
  )
}
function Address({ name }) {
  const [file, set] = useState(
      name === 'field' ? 'lea@' : name === 'input' ? 'Jahresbericht' : 'lea@beispiel.ch',
    ),
    [disabled, disable] = useState(false)
  const project = name === 'input',
    invalid = project ? !file.trim() : !/^\S+@[^\s@]+\.\S+$/.test(file)
  return (
    <>
      {!project && <h2>Kontaktangaben</h2>}
      <label>
        {project ? 'Projektname' : name === 'field' ? 'E-Mail-Adresse' : 'E-Mail (Pflichtfeld)'}
        <input
          data-slot="input"
          disabled={disabled}
          type={project ? 'text' : 'email'}
          required
          value={file}
          aria-invalid={invalid}
          aria-describedby={invalid ? 'help error' : 'help'}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <small id="help">
        {project
          ? 'Ein Name, den dein Team wiedererkennt.'
          : 'An diese Adresse senden wir deine Bestätigung.'}
      </small>
      {invalid && (
        <p className="error" role="alert" id="error">
          {project ? 'Gib einen Projektnamen ein.' : 'Ergänze die vollständige Adresse.'}
        </p>
      )}
      {project && (
        <Check checked={disabled} set={disable}>
          Deaktiviert
        </Check>
      )}
      {name === 'label' && (
        <label>
          Telefon (optional)
          <input type="tel" />
        </label>
      )}
    </>
  )
}
function Search() {
  const input = useRef(null),
    [value, set] = useState('Jahresbericht')
  return (
    <>
      <label htmlFor="report">Bericht suchen</label>
      <div className="line joined">
        <Icon name="search" />
        <input
          ref={input}
          id="report"
          type="search"
          aria-describedby="help"
          value={value}
          onChange={(e) => set(e.target.value)}
        />
        <button
          className="chip"
          onClick={() => {
            set('')
            input.current.focus()
          }}
        >
          Leeren
        </button>
      </div>
      <small id="help">Durchsucht die Titel deiner Berichte.</small>
      <label htmlFor="amount">Betrag in CHF</label>
      <div className="line joined">
        <input inputMode="decimal" defaultValue="1250" id="amount" />
        <span aria-hidden="true">CHF</span>
      </div>
    </>
  )
}
function Code() {
  const [value, set] = useState('482'),
    [tested, test] = useState(false)
  return (
    <>
      <h2 id="label">Bestätigungscode</h2>
      <small id="digits">Gib die sechs Ziffern aus deiner Nachricht ein.</small>
      <OTPField.Root
        className="line otp"
        aria-labelledby="label"
        aria-describedby="digits"
        value={value}
        onValueChange={(v) => {
          test(false)
          set(v)
        }}
        length={6}
      >
        {Array.from({ length: 6 }, (_, i) => (
          <Fragment key={i}>
            {i === 3 && <span aria-hidden="true">–</span>}
            <OTPField.Input aria-label={'Ziffer ' + (i + 1) + ' von 6'} />
          </Fragment>
        ))}
      </OTPField.Root>
      <div>
        <B primary onClick={() => test(true)}>
          Code prüfen
        </B>
      </div>
      <Feedback>
        {tested &&
          (value.length === 6
            ? 'Sechs Ziffern eingegeben. Die Probe prüft nur das Format.'
            : 'Ergänze die fehlenden Ziffern.')}
      </Feedback>
    </>
  )
}
function Delivery({ name }) {
  const [value, set] = useState('Standard'),
    [open, toggle] = useState(false)
  if (name === 'native-select')
    return (
      <>
        <label>
          Region
          <select defaultValue="Schweiz" aria-describedby="help">
            <optgroup label="Europa">
              <option>Schweiz</option>
              <option>Österreich</option>
              <option disabled>Deutschland</option>
            </optgroup>
            <option>Vereinigte Staaten</option>
          </select>
        </label>
        <small id="help">Wähle eine verfügbare Region.</small>
      </>
    )
  if (name === 'radio-group')
    return (
      <fieldset className="stack">
        <legend>Wie möchtest du die Lieferung erhalten?</legend>
        {['Standardzustellung', 'Expresszustellung (+ CHF 12)', 'Abholung'].map((t, i) => (
          <label key={t} className="line">
            <input type="radio" name="delivery" defaultChecked={!i} />
            {t}
          </label>
        ))}
      </fieldset>
    )
  if (name === 'combobox')
    return (
      <div className="stack" style={{ paddingBottom: open ? 150 : 0 }}>
        <Combobox.Root
          items={['Bern · Bahnhof', 'Bern · Altstadt', 'Zürich · Zentrum', 'Basel · Bahnhof']}
          defaultInputValue="Bern"
          autoHighlight
          onOpenChange={toggle}
          onValueChange={(v) => set(v || '')}
        >
          <label htmlFor="pickup">Abholort</label>
          <small id="help">Suche eine Stadt und wähle einen Standort aus der Liste.</small>
          <div className="line joined">
            <Combobox.Input id="pickup" aria-describedby="help" />
            <Combobox.Trigger aria-label="Standorte anzeigen">
              <Icon name="down" />
            </Combobox.Trigger>
          </div>
          <Combobox.Portal container={document.getElementById('live')}>
            <Combobox.Positioner side="bottom" sideOffset={4} collisionAvoidance={{ side: 'none' }}>
              <Combobox.Popup className="choices">
                <Combobox.Empty>Kein Abholort gefunden.</Combobox.Empty>
                <Combobox.List>
                  {(t) => (
                    <Combobox.Item key={t} value={t}>
                      {t}
                      <Combobox.ItemIndicator>
                        <Icon name="check" />
                      </Combobox.ItemIndicator>
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
        <Feedback>
          {value === 'Standard' || !value ? 'Noch kein Standort gewählt' : 'Gewählt · ' + value}
        </Feedback>
      </div>
    )
  return (
    <div className="stack" style={{ paddingBottom: open ? 130 : 0 }}>
      <label id="shipping">Versandart</label>
      <Select.Root value={value} onValueChange={set} onOpenChange={toggle}>
        <Select.Trigger className="control between" aria-labelledby="shipping">
          <Select.Value />
          <Icon name="down" />
        </Select.Trigger>
        <Select.Positioner alignItemWithTrigger={false} sideOffset={4} collisionAvoidance={{ side: 'none' }}>
          <Select.Popup className="choices">
            {['Standard', 'Express', 'Abholung'].map((t) => (
              <Select.Item key={t} value={t}>
                <Select.ItemText>{t}</Select.ItemText>
                <Select.ItemIndicator>
                  <Icon name="check" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Root>
      <small>Express kostet CHF 12 zusätzlich.</small>
    </div>
  )
}
function Multi() {
  const [step, go] = useState(1),
    [format, pick] = useState('PDF'),
    [items, set] = useState(['Fortschritt']),
    [email, edit] = useState(''),
    [err, error] = useState('')
  return (
    <>
      <div className="between">
        <h2>Projektbericht einrichten</h2>
        <small>{step < 3 ? 'Frage ' + (step + 1) + ' von 3' : 'Vorschau'}</small>
      </div>
      {step === 0 && (
        <label>
          Berichtsformat
          <select value={format} onChange={(e) => pick(e.target.value)}>
            <option>PDF</option>
            <option>HTML</option>
          </select>
        </label>
      )}
      {step === 1 && (
        <fieldset className="stack">
          <legend>Welche Inhalte brauchst du?</legend>
          <small>Mehrere Antworten möglich. Du kannst diese Frage überspringen.</small>
          {['Fortschritt', 'Risiken'].map((t) => (
            <Check
              key={t}
              checked={items.includes(t)}
              set={(v) => set(v ? [...items, t] : items.filter((x) => x !== t))}
            >
              {t}
            </Check>
          ))}
        </fieldset>
      )}
      {step === 2 && (
        <label>
          Kontaktadresse
          <input type="email" value={email} onChange={(e) => edit(e.target.value)} required />
        </label>
      )}
      {step === 3 && (
        <p role="status">
          Bericht als {format} · {items.join(', ') || 'Ohne Zusatzinhalte'} · {email}
        </p>
      )}
      {err && (
        <p role="alert" className="error">
          {err}
        </p>
      )}
      <div className="between">
        <B
          disabled={step === 0}
          onClick={() => {
            error('')
            go(step - 1)
          }}
        >
          Zurück
        </B>
        {step === 1 && (
          <button
            className="link"
            onClick={() => {
              set([])
              go(2)
            }}
          >
            Überspringen
          </button>
        )}
        {step < 3 && (
          <B
            primary
            onClick={() => {
              if (step === 2 && !/^\S+@\S+\.\S+$/.test(email))
                return error('Gib eine vollständige E-Mail-Adresse ein.')
              error('')
              go(step + 1)
            }}
          >
            {step === 2 ? 'Vorschau erstellen' : 'Weiter'}
          </B>
        )}
      </div>
    </>
  )
}
function Notes() {
  const [value, set] = useState(
      'Die Wegbeschreibung war unklar.\n\nEin Lageplan beim Eingang würde mir helfen.',
    ),
    [sent, save] = useState(false)
  return (
    <>
      <label>
        Was sollen wir verbessern?
        <textarea
          aria-describedby="help"
          value={value}
          onChange={(e) => {
            set(e.target.value)
            save(false)
          }}
        />
      </label>
      <small id="help">Beschreibe die Situation und deinen Vorschlag.</small>
      <div>
        <B primary disabled={!value.trim()} onClick={() => save(true)}>
          Rückmeldung senden
        </B>
      </div>
      <Feedback>{sent && 'Rückmeldung im Beispiel erfasst. Es wurden keine Daten versendet.'}</Feedback>
    </>
  )
}
export const forms = {
  button: Action,
  'button-group': Action,
  checkbox: Export,
  switch: Notifications,
  slider: Volume,
  input: Address,
  field: Address,
  label: Address,
  'input-group': Search,
  'input-otp': Code,
  'radio-group': Delivery,
  'native-select': Delivery,
  select: Delivery,
  combobox: Delivery,
  questionnaire: Multi,
  textarea: Notes,
}
