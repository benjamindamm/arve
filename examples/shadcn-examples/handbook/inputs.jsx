import { Combobox as ComboPrimitive } from '@base-ui/react/combobox'
import { useRef, useState, useEffect, useId, useLayoutEffect } from 'react'
import * as U from '../.bound'
import { addressError } from './address'
import { Save, Search, Download } from 'lucide-react'
import { B, Feedback, Check, Sample, Samples } from './common'

function InvoiceButton() {
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)
  const busy = status === 'preparing'

  useEffect(() => () => clearTimeout(timer.current), [])

  function preparePdf() {
    if (busy) return
    setStatus('preparing')
    // Simuliert die Wartezeit, ohne eine Rechnung oder Kundendaten zu übertragen.
    timer.current = setTimeout(() => setStatus('ready'), 1250)
  }

  return (
    <>
      <h2>Rechnung · Oktober</h2>
      <div className="line">
        <U.Button aria-disabled={busy} aria-busy={busy} onClick={preparePdf}>
          {busy ? <U.Spinner /> : <Download />}
          {busy ? 'PDF wird erstellt' : 'PDF vorbereiten'}
        </U.Button>
        <U.Button variant="outline" disabled>
          Versenden
        </U.Button>
      </div>
      <small>Für den Versand fehlt die E-Mail-Adresse.</small>
      <div role="status" className="feedback">
        {status === 'ready' && 'Vorschau bereit. Es wurde keine Datei übertragen.'}
      </div>
    </>
  )
}
function Roles() {
  const [result, say] = useState(''),
    [open, ask] = useState(false),
    [removed, set] = useState(false)
  const first = useRef(null),
    next = useRef(null)
  return (
    <>
      <div className="line">
        {Object.entries({
          default: 'Speichern',
          outline: 'Abbrechen',
          secondary: 'Vorschau',
          ghost: 'Bearbeiten',
          link: 'Mehr erfahren',
        }).map(([variant, t]) => (
          <U.Button key={variant} variant={variant} onClick={() => say('Im Beispiel gewählt · ' + t)}>
            {t}
          </U.Button>
        ))}
      </div>
      <div className="between ruled">
        <span>{removed ? 'Entwurf entfernt' : 'Entwurf · Jahresbericht'}</span>
        {removed ? (
          <U.Button
            variant="outline"
            ref={next}
            onClick={() => {
              set(false)
              say('')
            }}
          >
            Beispiel zurücksetzen
          </U.Button>
        ) : (
          <U.Button variant="outline" ref={first} onClick={() => ask(true)}>
            Löschen …
          </U.Button>
        )}
      </div>
      <U.AlertDialog open={open} onOpenChange={ask}>
        <U.AlertDialogContent
          initialFocus={(el) => document.getElementById('keep')}
          finalFocus={() => next.current ?? first.current}
        >
          <U.AlertDialogTitle>Entwurf löschen?</U.AlertDialogTitle>
          <U.AlertDialogDescription>
            Die unveröffentlichten Änderungen am Jahresbericht gehen endgültig verloren.
          </U.AlertDialogDescription>
          <div className="line">
            <U.Button variant="outline" id="keep" onClick={() => ask(false)}>
              Abbrechen
            </U.Button>
            <U.Button
              variant="destructive"
              onClick={() => {
                set(true)
                ask(false)
                say('Entwurf im Beispiel gelöscht.')
              }}
            >
              Entwurf löschen
            </U.Button>
          </div>
        </U.AlertDialogContent>
      </U.AlertDialog>
      <Feedback>{result}</Feedback>
    </>
  )
}
function Sizes() {
  const [result, say] = useState('')
  return (
    <>
      <Samples>
        {['xs', 'sm', 'default', 'lg'].map((size) => {
          const icon = size === 'default' ? 'icon' : 'icon-' + size
          return (
            <Sample label={size + ' · ' + icon} key={size}>
              <div className="line">
                <U.Button size={size} onClick={() => say('Speichern · ' + size)}>
                  Speichern
                </U.Button>
                <U.Button
                  size={icon}
                  aria-label={'Speichern · ' + icon}
                  onClick={() => say('Speichern · ' + icon)}
                >
                  <Save />
                </U.Button>
              </div>
            </Sample>
          )
        })}
      </Samples>
      <Feedback>{result}</Feedback>
    </>
  )
}
function Cluster({ vertical = false }) {
  const [note, say] = useState('')
  return (
    <>
      <h2>Monatsbericht Oktober</h2>
      <U.ButtonGroup aria-label="Monatsbericht bearbeiten" orientation={vertical ? 'vertical' : 'horizontal'}>
        <B onClick={() => say('Entwurf gesichert.')}>Entwurf speichern</B>
        <B onClick={() => say('PDF vorbereitet.')}>PDF exportieren</B>
      </U.ButtonGroup>
      <Feedback>{note}</Feedback>
    </>
  )
}
const characters = new Intl.Segmenter('de-CH', { granularity: 'grapheme' })
function Validate({ project = false }) {
  const id = useId(),
    [value, set] = useState(''),
    [seen, touch] = useState(false),
    [note, say] = useState('')
  const count = project ? Array.from(characters.segment(value)).length : 0
  const error = project
    ? count > 40
      ? count === 41
        ? 'Entferne ein Zeichen.'
        : 'Entferne ' + (count - 40) + ' Zeichen.'
      : !value.trim()
        ? 'Gib einen Projektnamen ein.'
        : value.trim().toLowerCase() === 'sommerplanung'
          ? 'Dieser Name ist bereits vergeben.'
          : ''
    : !/^\d{4}$/.test(value)
      ? 'Gib vier Ziffern ein.'
      : ''
  const invalid = (seen || count > 40) && !!error
  return (
    <form
      className="stack"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        touch(true)
        if (error) return document.getElementById(id).focus()
        say('Übernommen · ' + value.trim())
      }}
    >
      <U.Label htmlFor={id}>{project ? 'Projektname' : 'Postleitzahl'} (Pflichtfeld)</U.Label>
      <small id={id + 'hint'}>{project ? 'Höchstens 40 Zeichen.' : 'Vier Ziffern, zum Beispiel 3011.'}</small>
      <U.Input
        id={id}
        required
        inputMode={project ? 'text' : 'numeric'}
        autoComplete={project ? 'off' : 'postal-code'}
        value={value}
        onChange={(e) => {
          set(e.target.value)
          say('')
        }}
        onBlur={() => touch(true)}
        aria-invalid={invalid}
        aria-describedby={[id + 'hint', project && id + 'count', invalid && id + 'error']
          .filter(Boolean)
          .join(' ')}
      />
      {/* Reserve the current error's height before blur so the tapped submit button stays put. */}
      {invalid ? (
        <U.FieldError key="error" id={id + 'error'}>
          {error}
        </U.FieldError>
      ) : (
        <U.FieldError key="space" role="presentation" aria-hidden="true" className="invisible">
          {error || '\u00a0'}
        </U.FieldError>
      )}
      {project && <small id={id + 'count'}>{count} von 40 Zeichen</small>}
      <div>
        <B primary type="submit">
          Übernehmen
        </B>
      </div>
      <Feedback>{note}</Feedback>
    </form>
  )
}
function InputCases() {
  return (
    <Samples>
      <Sample label="Erste Eingabe">
        <Validate project />
      </Sample>
      <Sample label="Fester Wert">
        <U.Label htmlFor="copy">Projektkennung</U.Label>
        <U.Input id="copy" readOnly value="Bern 04" />
        <U.Label htmlFor="blocked">Kostenstelle</U.Label>
        <U.Input disabled id="blocked" aria-describedby="missing" />
        <small id="missing">Nach Freigabe verfügbar.</small>
      </Sample>
    </Samples>
  )
}
function ProjectName({ value }) {
  const [v, set] = useState(value),
    id = useId()
  const problem = !v.trim()
    ? 'Gib einen Projektnamen ein.'
    : v.trim().toLowerCase() === 'sommerplanung'
      ? 'Dieser Name ist bereits vergeben.'
      : ''
  return (
    <Sample label={'Ausgangswert · ' + value}>
      <U.Label htmlFor={id}>Projektname</U.Label>
      <U.Input
        id={id}
        value={v}
        onChange={(e) => set(e.target.value)}
        aria-invalid={!!problem}
        aria-describedby={id + '-info'}
      />
      <small id={id + '-info'}>{problem || 'Name verfügbar.'}</small>
    </Sample>
  )
}
function InputStates() {
  return (
    <Samples>
      <ProjectName value="Sommerplanung" />
      <ProjectName value="Herbstplanung" />
    </Samples>
  )
}
function Export() {
  const [values, set] = useState(['Tabellen']),
    [saved, save] = useState([])
  return (
    <>
      <fieldset className="stack">
        <legend>Was soll der Export enthalten?</legend>
        <small id="need">Wähle mindestens einen Inhalt.</small>
        {['Tabellen', 'Abbildungen', 'Erläuterungen'].map((t) => (
          <Check
            key={t}
            checked={values.includes(t)}
            set={(v) => set(v ? [...values, t] : values.filter((k) => k !== t))}
          >
            {t}
          </Check>
        ))}
      </fieldset>
      <div>
        <B primary disabled={!values.length} aria-describedby="need" onClick={() => save(values)}>
          Auswahl übernehmen
        </B>
      </div>
      <Feedback>
        {!values.length ? 'Kein Inhalt gewählt. ' : ''}
        {saved.length ? 'Zuletzt übernommen · ' + saved.join(', ') : 'Noch keine Übernahme'}
      </Feedback>
    </>
  )
}
function Projects() {
  const [values, set] = useState([true, false]),
    n = values.filter(Boolean).length
  return (
    <Samples>
      <Sample label={n + ' von 2 ausgewählt'}>
        <U.Label>
          <U.Checkbox
            checked={n === 2}
            indeterminate={n === 1}
            onCheckedChange={() => set([n !== 2, n !== 2])}
          />
          Alle Projekte
        </U.Label>
        {['Alpen', 'See'].map((v, i) => (
          <Check key={v} checked={values[i]} set={(x) => set(values.map((k, j) => (j === i ? x : k)))}>
            {v}
          </Check>
        ))}
      </Sample>
      <Sample label="Gesperrter Eintrag">
        <U.Label>
          <U.Checkbox disabled defaultChecked />
          Archiv
        </U.Label>
        <small>Gehört immer zum Export.</small>
      </Sample>
    </Samples>
  )
}
function Weekly() {
  const [value, set] = useState(false),
    [busy, wait] = useState(false),
    [tried, attempt] = useState(false)
  const [msg, say] = useState('Aus'),
    timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <>
      <U.Label className="tap-row">
        <U.Switch
          checked={value}
          aria-disabled={busy}
          aria-busy={busy}
          aria-describedby="result"
          onCheckedChange={(v) => {
            if (busy) return
            say('Wird gespeichert …')
            wait(true)
            timer.current = setTimeout(() => {
              wait(false)
              if (tried) {
                set(v)
                say(v ? 'Gespeichert · Ein' : 'Gespeichert · Aus')
              } else {
                attempt(true)
                say('Speichern fehlgeschlagen. Bleibt aus. Erneut einschalten?')
              }
            }, 1200)
          }}
        />
        Wochenbericht
      </U.Label>
      <div role="status" id="result">
        {msg}
      </div>
    </>
  )
}
function SwitchCases() {
  return (
    <Samples>
      {['default', 'sm'].map((size, i) => (
        <Sample key={size} label={i ? 'Kompakt · 24 × 14 px' : 'Standard · 32 × 18 px'}>
          <U.Label className="tap-row">
            <U.Switch defaultChecked size={size} />
            Nachrichten
          </U.Label>
          <div>
            <U.Label className="tap-row">
              <U.Switch size={size} disabled aria-describedby={'locked-' + size} />
              Tagesbericht
            </U.Label>
            <p className="hint">
              <span aria-hidden="true">Aus · </span>
              <span id={'locked-' + size}>Nur Admins können ihn ändern.</span>
            </p>
          </div>
        </Sample>
      ))}
    </Samples>
  )
}
function Contact() {
  const [v, set] = useState('lea@'),
    [seen, touch] = useState(true),
    issue = addressError(v),
    invalid = seen && Boolean(issue)
  const Label = U.FieldLabel
  return (
    <U.FieldSet>
      <U.FieldLegend>Kontakt</U.FieldLegend>
      <U.Field data-invalid={invalid || undefined}>
        <Label htmlFor="contact">E-Mail (Pflichtfeld)</Label>
        <U.Input
          id="contact"
          type="email"
          required
          aria-invalid={invalid}
          aria-describedby={invalid ? 'delivery problem' : 'delivery'}
          value={v}
          onBlur={() => touch(true)}
          onChange={(e) => set(e.target.value)}
        />
        <U.FieldDescription id="delivery">Dorthin senden wir die Bestätigung.</U.FieldDescription>
        {invalid && <U.FieldError id="problem">{issue}</U.FieldError>}
      </U.Field>
      <U.Field>
        <Label htmlFor="tel">Telefon (optional)</Label>
        <U.Input type="tel" id="tel" />
      </U.Field>
    </U.FieldSet>
  )
}
function Obligations() {
  return (
    <Samples wide>
      {[true, false].map((most) => (
        <Sample
          label={most ? 'Nur der Zusatz ist freiwillig' : 'Nur die E-Mail ist erforderlich'}
          key={String(most)}
        >
          <U.FieldSet>
            <U.FieldLegend>Lieferkontakt</U.FieldLegend>
            <small>
              {most
                ? 'Alle Angaben ausser den markierten sind Pflicht.'
                : 'Alle Angaben ausser den markierten sind freiwillig.'}
            </small>
            {['Name', 'E-Mail', 'Zusatz'].map((v, i) => {
              const id = 'contact-' + i + most,
                required = most ? i !== 2 : i === 1
              return (
                <U.Field key={id}>
                  <U.FieldLabel htmlFor={id}>
                    {v}
                    {required === most ? '' : required ? ' (Pflichtfeld)' : ' (optional)'}
                  </U.FieldLabel>
                  <U.Input id={id} type={i === 1 ? 'email' : 'text'} required={required} />
                </U.Field>
              )
            })}
          </U.FieldSet>
        </Sample>
      ))}
    </Samples>
  )
}
function SearchGroup() {
  const input = useRef(null),
    [v, set] = useState('Jahresbericht')
  return (
    <>
      <U.Label htmlFor="report">Bericht suchen</U.Label>
      <U.InputGroup>
        <U.InputGroupInput
          ref={input}
          id="report"
          value={v}
          onChange={(e) => set(e.target.value)}
          aria-describedby="area"
        />
        <U.InputGroupAddon aria-hidden>
          <Search />
        </U.InputGroupAddon>
        <U.InputGroupAddon align="inline-end">
          <U.InputGroupButton
            onClick={() => {
              set('')
              input.current.focus()
            }}
          >
            Leeren
          </U.InputGroupButton>
        </U.InputGroupAddon>
      </U.InputGroup>
      <small id="area">Durchsucht die Titel deiner Berichte.</small>
    </>
  )
}
function Amount() {
  const [amount, set] = useState('1a'),
    [checked, check] = useState(true),
    bad = checked && !/^\d+([.,]\d{1,2})?$/.test(amount)
  return (
    <>
      <U.Label htmlFor="amount">Betrag in CHF</U.Label>
      <U.InputGroup>
        <U.InputGroupInput
          id="amount"
          inputMode="decimal"
          value={amount}
          onChange={(e) => {
            check(false)
            set(e.target.value)
          }}
          onBlur={() => check(true)}
          aria-invalid={bad}
          aria-describedby={bad ? 'amount-error' : undefined}
        />
        <U.InputGroupAddon align="inline-end" aria-hidden>
          CHF
        </U.InputGroupAddon>
      </U.InputGroup>
      {bad && <U.FieldError id="amount-error">Gib einen Betrag wie 12.50 ein.</U.FieldError>}
    </>
  )
}
function OTP({ expired = false }) {
  const [v, set] = useState(expired ? '482397' : '482'),
    [message, say] = useState(expired ? 'Dieser Code ist abgelaufen. Fordere einen neuen an.' : '')
  const [stale, reset] = useState(expired),
    focus = useRef()
  const [checked, check] = useState(false)
  const bad = stale || (checked && v.length !== 6)
  return (
    <>
      <U.Label htmlFor="code">Bestätigungscode</U.Label>
      <small id="length">Sechs Ziffern aus der letzten Nachricht</small>
      <U.InputOTP
        id="code"
        ref={focus}
        maxLength={6}
        value={v}
        inputMode="numeric"
        autoComplete="one-time-code"
        aria-invalid={bad}
        aria-describedby={message ? 'length code-message' : 'length'}
        pasteTransformer={(value) => value.replace(/[-\s]/g, '')}
        onPasteCapture={(e) => {
          const digits = e.clipboardData.getData('text').trim().replace(/[-\s]/g, '')
          if (digits.length >= 6) {
            e.preventDefault()
            e.stopPropagation()
            if (/^\d{6}$/.test(digits)) {
              set(digits)
              check(false)
              say('')
            } else {
              say('Füge genau sechs Ziffern ein.')
            }
          }
        }}
        onChange={(t) => {
          if (!stale) {
            check(false)
            set(t.replace(/\D/g, ''))
            say('')
          }
        }}
        disabled={stale}
      >
        <U.InputOTPGroup aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <U.InputOTPSlot key={i} index={i} />
          ))}
        </U.InputOTPGroup>
        <U.InputOTPSeparator aria-hidden="true" />
        <U.InputOTPGroup aria-hidden="true">
          {[3, 4, 5].map((i) => (
            <U.InputOTPSlot key={i} index={i} />
          ))}
        </U.InputOTPGroup>
      </U.InputOTP>
      <div id="code-message" role="status">
        {message}
      </div>
      <div>
        {stale ? (
          <B
            onClick={() => {
              reset(false)
              set('')
              say('Neuer Beispielcode angefordert. Nur der letzte gilt.')
              requestAnimationFrame(() => focus.current?.focus())
            }}
          >
            Neuen Code anfordern
          </B>
        ) : (
          <B
            primary
            onClick={() => {
              check(true)
              say(
                v.length === 6
                  ? 'Alle Stellen belegt. Nur das Format wurde geprüft.'
                  : 'Ergänze die fehlenden Ziffern.',
              )
              if (v.length !== 6) focus.current?.focus()
            }}
          >
            Code prüfen
          </B>
        )}
      </div>
    </>
  )
}
// Base UI supplies two non-visual close actions without a label prop.
// Keep their handlers and tab behaviour. Only localise the default name inside this example.
function nameLocationDismissActions(popup) {
  if (!popup) return
  const input = popup.ownerDocument.getElementById('pickup')
  for (const action of [input?.previousElementSibling, popup.nextElementSibling]) {
    if (action?.matches('[role="button"][aria-label="Dismiss"]')) {
      action.setAttribute('aria-label', 'Trefferliste schliessen')
    }
  }
}

function Location({ auto = false }) {
  const choices = [
    'Bern · Altstadt',
    'Bern · Bahnhof',
    'Bern · Universität',
    'Bern · Zentrum Paul Klee',
    'Basel · Bahnhof',
    'Basel · Messe',
    'Zürich · Bahnhof',
  ]
  const [v, set] = useState(null)
  return (
    <>
      <U.Label htmlFor="pickup">Abholort (Pflichtfeld)</U.Label>
      <small id="pick">
        Ort oder Stadtteil eingeben. {auto ? 'Erster Treffer vormarkiert.' : 'Wähle selbst einen Treffer.'}
      </small>
      <U.Combobox
        items={choices}
        autoHighlight={auto}
        defaultInputValue="Bern"
        value={v}
        onValueChange={set}
        required
      >
        <U.ComboboxInput
          id="pickup"
          aria-label="Abholort (Pflichtfeld)"
          aria-describedby="pick"
          showTrigger={false}
        >
          <U.InputGroupAddon align="inline-end">
            <U.ComboboxTrigger aria-label="Abholorte anzeigen" />
            <ComboPrimitive.Clear render={<U.InputGroupButton />}>Leeren</ComboPrimitive.Clear>
          </U.InputGroupAddon>
        </U.ComboboxInput>
        <U.ComboboxEmpty>Kein Abholort gefunden. Kürze die Suche.</U.ComboboxEmpty>
        <U.ComboboxContent ref={nameLocationDismissActions}>
          <U.ComboboxList>
            {(s) => (
              <U.ComboboxItem key={s} value={s}>
                {s}
              </U.ComboboxItem>
            )}
          </U.ComboboxList>
        </U.ComboboxContent>
      </U.Combobox>
      <Feedback>{v ? 'Gewählt · ' + v : 'Noch kein Abholort gewählt'}</Feedback>
    </>
  )
}
function Region({ empty = false }) {
  const [v, set] = useState(empty ? '' : 'Schweiz'),
    [seen, touch] = useState(false)
  const bad = seen && !v
  return (
    <form
      className="stack"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        touch(true)
        if (!v) document.getElementById('region').focus()
      }}
    >
      <U.Label htmlFor="region">Region (Pflichtfeld)</U.Label>
      <U.NativeSelect
        required
        id="region"
        value={v}
        aria-invalid={bad}
        aria-describedby={bad ? 'regions region-error' : 'regions'}
        onChange={(e) => set(e.target.value)}
      >
        <U.NativeSelectOption value="">Region wählen</U.NativeSelectOption>
        <U.NativeSelectOptGroup label="Europa">
          {['Schweiz', 'Österreich', 'Deutschland'].map((s) => (
            <U.NativeSelectOption key={s} value={s} disabled={s === 'Deutschland'}>
              {s}
            </U.NativeSelectOption>
          ))}
        </U.NativeSelectOptGroup>
        <U.NativeSelectOption value="Vereinigte Staaten">Vereinigte Staaten</U.NativeSelectOption>
      </U.NativeSelect>
      <small id="regions">Deutschland ist derzeit nicht verfügbar.</small>
      {bad && <U.FieldError id="region-error">Wähle eine verfügbare Region.</U.FieldError>}
      <div>
        <B type="submit">Region prüfen</B>
      </div>
      <Feedback>{seen && v ? 'Verfügbar · ' + v : ''}</Feedback>
    </form>
  )
}
function Delivery({ empty = false }) {
  const [v, set] = useState(empty ? null : 'Standardzustellung'),
    [seen, touch] = useState(false)
  return (
    <>
      <U.FieldSet>
        <U.FieldLegend id="shipping-title">
          Wie möchtest du die Lieferung erhalten? (Pflichtfeld)
        </U.FieldLegend>
        <U.RadioGroup
          aria-labelledby="shipping-title"
          aria-required="true"
          aria-invalid={seen && !v}
          aria-describedby={seen && !v ? 'shipping-error' : undefined}
          value={v}
          onValueChange={set}
        >
          {['Standardzustellung', 'Expresszustellung (+ CHF 12)', 'Abholung'].map((t) => (
            <U.Label key={t} className="tap-row">
              <U.RadioGroupItem disabled={!empty && t === 'Abholung'} value={t} />
              {t}
              {!empty && t === 'Abholung' ? ' · Schalter geschlossen' : ''}
            </U.Label>
          ))}
        </U.RadioGroup>
        {seen && !v && <U.FieldError id="shipping-error">Wähle eine Zustellart aus.</U.FieldError>}
      </U.FieldSet>
      {empty && (
        <div>
          <B
            onClick={() => {
              touch(true)
              if (!v) requestAnimationFrame(() => document.querySelector('[role=radio]')?.focus())
            }}
          >
            Auswahl prüfen
          </B>
        </div>
      )}
      <Feedback>
        {v ? (v.startsWith('Express') ? 'Zuschlag · CHF 12' : 'Kein Zuschlag') : 'Noch keine Auswahl'}
      </Feedback>
    </>
  )
}
function SelectCases() {
  return (
    <Samples>
      {['Standard', 'Kompakt', 'Mehrere Kanäle', 'Nur lesen', 'Gesperrt'].map((v, i) => {
        const multiple = i === 2
        return (
          <Sample label={v} key={v}>
            <U.Select
              multiple={multiple}
              defaultValue={multiple ? ['Brief', 'E-Mail'] : 'Brief'}
              disabled={i === 4}
              readOnly={i === 3}
            >
              <U.SelectTrigger size={i === 1 ? 'sm' : 'default'} aria-label={'Zustellung · ' + v}>
                <U.SelectValue placeholder="Auswählen">
                  {(x) => (Array.isArray(x) ? x.join(', ') || 'Auswählen' : x)}
                </U.SelectValue>
              </U.SelectTrigger>
              <U.SelectContent>
                {['Brief', 'E-Mail', 'Kundenportal'].map((t) => (
                  <U.SelectItem key={t} value={t}>
                    {t}
                  </U.SelectItem>
                ))}
              </U.SelectContent>
            </U.Select>
          </Sample>
        )
      })}
    </Samples>
  )
}
function Lost() {
  const [v, set] = useState('Bahnhof · Bern'),
    [updated, refresh] = useState(false)
  return (
    <>
      <U.Label htmlFor="destination">Abholort</U.Label>
      <div className="line">
        <U.Select value={v} onValueChange={set} name="station">
          <U.SelectTrigger id="destination" aria-invalid={!v} aria-describedby={!v ? 'changed' : undefined}>
            <U.SelectValue placeholder="Abholort wählen" />
          </U.SelectTrigger>
          <U.SelectContent>
            {['Bahnhof · Bern', 'Bahnhof · Basel', 'Altstadt · Bern'].slice(updated ? 1 : 0).map((t) => (
              <U.SelectItem key={t} value={t}>
                {t}
              </U.SelectItem>
            ))}
          </U.SelectContent>
        </U.Select>
        <B
          disabled={updated}
          onClick={() => {
            refresh(true)
            if (v === 'Bahnhof · Bern') set(null)
            requestAnimationFrame(() => document.getElementById('destination')?.focus())
          }}
        >
          Orte aktualisieren
        </B>
      </div>
      <div id="changed" role="status">
        {v ? 'Gewählt · ' + v : 'Bahnhof Bern ist entfallen. Wähle einen anderen Ort.'}
      </div>
    </>
  )
}
// This wrapper exposes ARIA on its group. Label the native, focusable
// range input inside the original single-thumb component as well.
function NamedSlider({ name, text, ...props }) {
  const wrap = useRef(null)
  useLayoutEffect(() => {
    const input = wrap.current.querySelector('input[type="range"]')
    input.setAttribute('aria-label', name)
    input.setAttribute('aria-valuetext', text)
  }, [name, text])
  return (
    <div ref={wrap}>
      <U.Slider {...props} />
    </div>
  )
}
function Depth() {
  const [v, set] = useState(40)
  return (
    <>
      <U.Label htmlFor="volume">Lautstärke in Prozent</U.Label>
      <NamedSlider
        name="Lautstärke in Prozent"
        text={v + ' Prozent'}
        value={[v]}
        onValueChange={([x]) => set(x)}
        step={5}
      />
      <div className="between scale-ends">
        <span>0 %</span>
        <span>100 %</span>
      </div>
      <div className="line justify-center">
        <B aria-label="5 Prozentpunkte weniger" onClick={() => set(v - 5)} disabled={v === 0}>
          −
        </B>
        <U.NativeSelect id="volume" value={v} onChange={(e) => set(Number(e.target.value))}>
          {Array.from({ length: 21 }, (_, i) => (
            <U.NativeSelectOption key={i} value={5 * i}>
              {5 * i} %
            </U.NativeSelectOption>
          ))}
        </U.NativeSelect>
        <B aria-label="5 Prozentpunkte mehr" onClick={() => set(v + 5)} disabled={v === 100}>
          +
        </B>
      </div>
    </>
  )
}
function Level() {
  const [v, set] = useState([2]),
    levels = ['Leise', 'Normal', 'Laut']
  return (
    <>
      <h2>Wiedergabe</h2>
      <NamedSlider
        name="Lautstärkestufe"
        text={levels[v[0] - 1] + ', ' + v[0] + ' von 3'}
        min={1}
        max={3}
        value={v}
        onValueChange={set}
      />
      <div className="between">
        {levels.map((x, i) => (
          <B key={x} primary={v[0] === i + 1} aria-pressed={v[0] === i + 1} onClick={() => set([i + 1])}>
            {x}
          </B>
        ))}
      </div>
      <output id="level">
        Stufe {v[0]} von 3 · {levels[v[0] - 1]}
      </output>
    </>
  )
}
function Comment() {
  const [v, set] = useState(
      'Eine kurze Wegbeschreibung bis zum Eingang würde mir bei der nächsten Anreise helfen.',
    ),
    [tried, touch] = useState(false),
    [message, say] = useState('')
  const count = Array.from(characters.segment(v)).length,
    extra = count - 80
  const error =
    extra === 1
      ? 'Kürze den Text um ein Zeichen.'
      : extra > 1
        ? 'Kürze den Text um ' + extra + ' Zeichen.'
        : !v.trim()
          ? 'Schreibe eine Rückmeldung.'
          : ''
  const ref = useRef(null)
  return (
    <>
      <U.Label htmlFor="comment">Was sollen wir verbessern?</U.Label>
      <small id="limit">Höchstens 80 Zeichen</small>
      <U.Textarea
        id="comment"
        ref={ref}
        rows={4}
        value={v}
        onChange={(e) => {
          set(e.target.value)
          say('')
        }}
        aria-invalid={!!error && (tried || extra > 0)}
        aria-describedby={error && (tried || extra > 0) ? 'limit problem' : 'limit count'}
      />
      <div id="count" className="hint">
        {count} von 80 Zeichen
      </div>
      {error && (tried || extra > 0) && (
        <p id="problem" style={{ color: 'var(--destructive)' }}>
          {error}
        </p>
      )}
      <div>
        <B
          primary
          onClick={() => {
            touch(true)
            if (error) {
              requestAnimationFrame(() => ref.current.focus())
            } else say('Rückmeldung in der Vorschau übernommen.')
          }}
        >
          Übernehmen
        </B>
      </div>
      <Feedback>{message}</Feedback>
    </>
  )
}
function Heights() {
  return (
    <Samples>
      {[2, 5].map((n, i) => (
        <Sample key={n} label={i ? 'Längere Antwort' : 'Kurze Angabe'}>
          <U.Label htmlFor={'txt' + i}>{i ? 'Reisebericht' : 'Postadresse'}</U.Label>
          <U.Textarea
            id={'txt' + i}
            rows={n}
            style={{ fieldSizing: 'fixed', minHeight: 0 }}
            defaultValue={i ? 'Der Eingang liegt im Innenhof.' : 'Postfach 15\n3000 Bern'}
          />
        </Sample>
      ))}
    </Samples>
  )
}
function Send() {
  const [send, set] = useState(true),
    [mail, type] = useState('lea@example.ch')
  const [include, select] = useState(true)
  const issue = send ? addressError(mail) : ''
  return (
    <>
      <h2>Monatsbericht</h2>
      <Check checked={include} set={select}>
        Risiken einschliessen
      </Check>
      <Check checked={send} set={set}>
        Per E-Mail senden
      </Check>
      {send && (
        <>
          <U.Label htmlFor="to">Empfängeradresse</U.Label>
          <U.Input
            id="to"
            type="email"
            required
            value={mail}
            onChange={(e) => type(e.target.value)}
            aria-invalid={!!issue}
            aria-describedby={issue ? 'address-issue' : undefined}
          />
          {issue && <U.FieldError id="address-issue">{issue}</U.FieldError>}
        </>
      )}
      <output>
        Vorschau · {include ? 'Mit Risiken' : 'Ohne Risiken'} ·{' '}
        {send ? (issue ? 'Adresse prüfen' : 'An ' + mail.trim()) : 'Kein Versand'}
      </output>
    </>
  )
}
function Agreement({ error = false }) {
  const [v, set] = useState(false)
  const invalid = error && !v
  return (
    <>
      {error && <small>Nach dem ersten Absenden</small>}
      <U.Label className="tap-row" htmlFor="agree">
        <U.Checkbox
          id="agree"
          checked={v}
          onCheckedChange={set}
          aria-invalid={invalid}
          aria-describedby={invalid ? 'need' : undefined}
          required
        />
        Ich akzeptiere die Bedingungen für die Teilnahme am Workshop.
      </U.Label>
      {invalid && <small id="need">Zum Fortfahren ist die Zustimmung nötig.</small>}
      {!error && (
        <>
          <a href="#terms" className="underline">
            Bedingungen lesen
          </a>
          <p id="terms" tabIndex={-1}>
            Bitte melde dich bei Verhinderung rechtzeitig ab.
          </p>
        </>
      )}
    </>
  )
}
function InvoiceName() {
  return (
    <>
      <U.Label className="tap-row" htmlFor="invoice-name">
        Unter welchem Namen sollen wir die Rechnung ausstellen?
      </U.Label>
      <U.Input id="invoice-name" aria-describedby="invoice-note" />
      <small id="invoice-note">Vor- und Nachname oder Firma</small>
    </>
  )
}
function Shipping() {
  const [v, set] = useState('Standard')
  const [notice, announce] = useState('')
  const last = useRef('')
  const price = (value) => (value.startsWith('Express') ? 'Zuschlag · CHF 12' : 'Kein Zuschlag')
  const report = (value) => {
    const label = value.split(' (')[0]
    const summary = 'Versandart. ' + label + '. ' + price(value)
    const message = last.current === summary ? 'Versandart. Aktuell ' + label + '. ' + price(value) : summary
    last.current = message
    announce(message)
  }
  return (
    <>
      <U.Label htmlFor="shipping">Versandart</U.Label>
      <U.Select
        value={v}
        onValueChange={(next) => {
          if (!next || next === v) return
          set(next)
          report(next)
        }}
      >
        <U.SelectTrigger
          id="shipping"
          onFocus={(event) => {
            // Focus from the parent frame may arrive without a spoken label or value.
            if (!event.relatedTarget && parent !== window) report(v)
          }}
          onBlur={() => announce('')}
        >
          <U.SelectValue />
        </U.SelectTrigger>
        <U.SelectContent>
          {['Standard', 'Express (+ CHF 12)', 'Abholung'].map((t) => (
            <U.SelectItem key={t} value={t}>
              {t}
            </U.SelectItem>
          ))}
        </U.SelectContent>
      </U.Select>
      <small id="cost">{price(v)}</small>
      <span role="status" className="sr-only">
        {notice}
      </span>
    </>
  )
}
const questions = [
  {
    name: 'report',
    required: true,
    choices: [{ value: 'Monatsbericht' }, { value: 'Quartalsbericht' }],
  },
  { name: 'parts', choices: [{ value: 'Fortschritt' }, { value: 'Risiken' }] },
  { name: 'email', required: true },
]
function Multi() {
  const [summary, set] = useState(''),
    [step, go] = useState('report'),
    [badAddress, flagAddress] = useState('')
  const address = useRef(null)
  const preview = useRef(null)
  const formId = useId()
  const errorId = useId()
  useLayoutEffect(() => {
    if (badAddress) address.current?.focus()
  }, [badAddress])
  return (
    <>
      <h2>Projektbericht einrichten</h2>
      <U.Questionnaire
        id={formId}
        items={questions}
        item={step}
        onItemChange={(s) => {
          go(s)
          set('')
          flagAddress('')
        }}
        onSubmit={(e) => {
          e.preventDefault()
          const form = new FormData(e.currentTarget)
          // Questionnaire checks whether the question was answered. Check the email format as well.
          const issue = addressError(String(form.get('email') || ''))
          if (issue || !address.current.validity.valid) {
            flagAddress(issue || 'Gib eine gültige E-Mail-Adresse ein.')
            set('')
            return
          }
          set(
            [
              form.get('report'),
              form.getAll('parts').join(', ') || 'Ohne Zusatzinhalte',
              form.get('email'),
            ].join(' · '),
          )
        }}
      >
        <U.QuestionnaireProgress aria-label="Fortschritt">
          Frage {questions.findIndex((q) => q.name === step) + 1} von 3
        </U.QuestionnaireProgress>
        {questions.map(({ name, choices, required }) => (
          <U.QuestionnaireItem
            key={name}
            name={name}
            multiple={name === 'parts'}
            required={required}
            invalid={name === 'email' && !!badAddress}
          >
            <U.QuestionnaireTitle>
              {
                {
                  report: 'Welchen Bericht brauchst du?',
                  parts: 'Welche Zusätze brauchst du?',
                  email: 'An welche E-Mail-Adresse geht der Bericht? (Pflichtfeld)',
                }[name]
              }
            </U.QuestionnaireTitle>
            <U.QuestionnaireChoices>
              {choices ? (
                choices.map(({ value }, i) => (
                  <U.QuestionnaireChoice key={value} value={value} defaultChecked={name === 'report' && !i}>
                    {value}
                  </U.QuestionnaireChoice>
                ))
              ) : (
                <U.QuestionnaireInput
                  ref={address}
                  type="email"
                  autoComplete="email"
                  aria-label="E-Mail-Adresse"
                  aria-required="true"
                  render={(props, state) => (
                    // Keep the form owner stable. A dynamic form="" can lose the first filled value in Firefox ESR.
                    <input {...props} form={formId} aria-describedby={state.invalid ? errorId : undefined} />
                  )}
                  placeholder="name@example.ch"
                  onKeyDown={(e) => {
                    // The primitive handles Enter only for answered questions.
                    if (
                      e.key !== 'Enter' ||
                      e.currentTarget.value.trim() ||
                      e.nativeEvent.isComposing ||
                      e.keyCode === 229 ||
                      e.repeat ||
                      e.ctrlKey ||
                      e.metaKey ||
                      e.altKey ||
                      e.shiftKey
                    )
                      return
                    e.preventDefault()
                    preview.current?.click()
                  }}
                  onChange={() => {
                    set('')
                    flagAddress('')
                  }}
                />
              )}
            </U.QuestionnaireChoices>
            <U.QuestionnaireError id={name === 'email' ? errorId : undefined}>
              {name === 'email'
                ? badAddress || 'Gib eine gültige E-Mail-Adresse ein.'
                : name === 'parts'
                  ? 'Wähle mindestens einen Zusatz oder überspringe diese Frage.'
                  : 'Wähle einen Bericht.'}
            </U.QuestionnaireError>
          </U.QuestionnaireItem>
        ))}
        <U.QuestionnaireActions data-step={step}>
          <U.QuestionnairePrevious>Zurück</U.QuestionnairePrevious>
          <U.QuestionnaireSkip>Überspringen</U.QuestionnaireSkip>
          <U.QuestionnaireNext>Weiter</U.QuestionnaireNext>
          <U.QuestionnaireSubmit
            ref={preview}
            onClickCapture={() => {
              if (step === 'email' && !address.current?.value.trim()) {
                set('')
                flagAddress('Gib eine gültige E-Mail-Adresse ein.')
              }
            }}
          >
            Vorschau erstellen
          </U.QuestionnaireSubmit>
        </U.QuestionnaireActions>
      </U.Questionnaire>
      <Feedback>{summary}</Feedback>
    </>
  )
}
export const inputs = {
  button: { task: InvoiceButton, compare: Roles, states: Sizes },
  'button-group': { task: Cluster, compare: () => <Cluster vertical /> },
  input: { task: Validate, compare: InputCases, states: InputStates },
  checkbox: {
    task: Export,
    compare: Projects,
    states: () => <Agreement error />,
  },
  switch: { task: Weekly, compare: SwitchCases },
  field: { task: Contact, compare: Obligations },
  label: { task: InvoiceName, compare: Agreement },
  'input-group': { task: SearchGroup, compare: Amount },
  'input-otp': { task: OTP, compare: () => <OTP expired /> },
  'native-select': { task: Region, compare: () => <Region empty /> },
  select: { task: Shipping, compare: SelectCases, states: Lost },
  'radio-group': { task: () => <Delivery empty />, compare: Delivery },
  combobox: { task: Location, compare: () => <Location auto /> },
  slider: { task: Depth, compare: Level },
  textarea: { task: Comment, compare: Heights },
  questionnaire: { task: Multi, compare: Send },
}
