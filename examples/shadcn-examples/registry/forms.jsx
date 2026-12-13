import {
  Button,
  ButtonGroup,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Label,
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Textarea,
} from '../.bound'
import { useState, useRef } from 'react'
import { B, Check, Feedback } from './ui'
import { SearchIcon } from 'lucide-react'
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
        <ButtonGroup>
          {['Speichern', 'Exportieren'].map((t) => (
            <B key={t} onClick={() => act(t)}>
              {t}
            </B>
          ))}
        </ButtonGroup>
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
          <Switch
            aria-labelledby="name"
            aria-describedby="help"
            data-slot="switch"
            checked={v}
            onCheckedChange={set}
            disabled={lock}
          ></Switch>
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
    <>
      <div className="between">
        <strong id="volume">Wiedergabelautstärke</strong>
        <output>{v[0]} %</output>
      </div>
      <Slider aria-labelledby="volume" value={v} onValueChange={set} step={5} />
      <div className="between hint">
        <span>0 %</span>
        <span>100 %</span>
      </div>
    </>
  )
}
function Address({ name }) {
  const project = name === 'input',
    [file, set] = useState(project ? 'Jahresbericht' : name === 'field' ? 'lea@' : 'lea@beispiel.ch'),
    [disabled, lock] = useState(false)
  const invalid = project ? !file.trim() : !/^\S+@[^\s@]+\.\S+$/.test(file)
  return (
    <FieldSet>
      {!project && <FieldLegend>Kontaktangaben</FieldLegend>}
      <Field data-invalid={invalid || undefined}>
        <FieldLabel htmlFor="entry">
          {project ? 'Projektname' : name === 'field' ? 'E-Mail-Adresse' : 'E-Mail (Pflichtfeld)'}
        </FieldLabel>
        <Input
          id="entry"
          required
          type={project ? 'text' : 'email'}
          disabled={disabled}
          value={file}
          onChange={(e) => set(e.target.value)}
          aria-invalid={invalid}
          aria-describedby={invalid ? 'help error' : 'help'}
        />
        <FieldDescription id="help">
          {project
            ? 'Ein Name, den dein Team wiedererkennt.'
            : 'An diese Adresse senden wir deine Bestätigung.'}
        </FieldDescription>
        {invalid && (
          <FieldError id="error">
            {project ? 'Gib einen Projektnamen ein.' : 'Ergänze die vollständige Adresse.'}
          </FieldError>
        )}
      </Field>
      {project && (
        <Check checked={disabled} set={lock}>
          Deaktiviert
        </Check>
      )}
      {name === 'label' && (
        <Field>
          <Label htmlFor="phone">Telefon (optional)</Label>
          <Input type="tel" id="phone" />
        </Field>
      )}
    </FieldSet>
  )
}
function Search() {
  const input = useRef(null),
    [value, set] = useState('Jahresbericht')
  return (
    <>
      <Label htmlFor="report">Bericht suchen</Label>
      <InputGroup>
        <InputGroupInput
          id="report"
          ref={input}
          value={value}
          onChange={(e) => set(e.target.value)}
          aria-describedby="help"
        />
        <InputGroupAddon>
          <SearchIcon size={16} />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            onClick={() => {
              set('')
              input.current.focus()
            }}
          >
            Leeren
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <small id="help">Durchsucht die Titel deiner Berichte.</small>
      <Label htmlFor="amount">Betrag in CHF</Label>
      <InputGroup>
        <InputGroupInput id="amount" inputMode="decimal" defaultValue="1250" />
        <InputGroupAddon align="inline-end">CHF</InputGroupAddon>
      </InputGroup>
    </>
  )
}
function Code() {
  const [value, set] = useState('482'),
    [tested, test] = useState(false)
  return (
    <>
      <Label htmlFor="code">Bestätigungscode</Label>
      <small>Gib die sechs Ziffern aus deiner Nachricht ein.</small>
      <InputOTP
        id="code"
        maxLength={6}
        value={value}
        onChange={(s) => {
          set(s.replace(/\D/g, ''))
          test(false)
        }}
      >
        <InputOTPGroup>
          {[0, 1, 2].map((i) => (
            <InputOTPSlot index={i} key={i} />
          ))}
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          {[3, 4, 5].map((i) => (
            <InputOTPSlot index={i} key={i} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <div>
        <Button onClick={() => test(true)}>Code prüfen</Button>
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
  const [value, set] = useState('')
  if (name === 'radio-group')
    return (
      <FieldSet>
        <FieldLegend>Wie möchtest du die Lieferung erhalten?</FieldLegend>
        <RadioGroup defaultValue="Standardzustellung">
          {['Standardzustellung', 'Expresszustellung (+ CHF 12)', 'Abholung'].map((t) => (
            <Label key={t} className="line">
              <RadioGroupItem value={t} />
              {t}
            </Label>
          ))}
        </RadioGroup>
      </FieldSet>
    )
  if (name === 'native-select')
    return (
      <>
        <Label htmlFor="region">Region</Label>
        <NativeSelect id="region" defaultValue="Schweiz">
          <NativeSelectOptGroup label="Europa">
            {['Schweiz', 'Österreich', 'Deutschland'].map((t) => (
              <NativeSelectOption value={t} key={t} disabled={t === 'Deutschland'}>
                {t}
              </NativeSelectOption>
            ))}
          </NativeSelectOptGroup>
          <NativeSelectOption value="USA">Vereinigte Staaten</NativeSelectOption>
        </NativeSelect>
        <small>Wähle eine verfügbare Region.</small>
      </>
    )
  if (name === 'combobox')
    return (
      <>
        <Label htmlFor="pickup">Abholort</Label>
        <Combobox
          items={['Bern · Bahnhof', 'Bern · Altstadt', 'Zürich · Zentrum', 'Basel · Bahnhof']}
          autoHighlight
          defaultInputValue="Bern"
          onValueChange={set}
        >
          <ComboboxInput id="pickup" />
          <ComboboxContent>
            <ComboboxEmpty>Keine Treffer</ComboboxEmpty>
            <ComboboxList>
              {(t) => (
                <ComboboxItem key={t} value={t}>
                  {t}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Feedback>{value && 'Gewählt · ' + value}</Feedback>
      </>
    )
  return (
    <>
      <Label htmlFor="shipping">Versandart</Label>
      <Select defaultValue="Standard">
        <SelectTrigger id="shipping">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {['Standard', 'Express', 'Abholung'].map((t) => (
            <SelectItem key={t} value={t}>
              {t}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <small>Express kostet CHF 12 zusätzlich.</small>
    </>
  )
}
const questions = [
  { name: 'report', choices: [{ value: 'Monatsbericht' }, { value: 'Quartalsbericht' }] },
  { name: 'parts', choices: [{ value: 'Fortschritt' }, { value: 'Risiken' }] },
  { name: 'email', required: true },
]
function Multi() {
  const [summary, set] = useState(''),
    [step, go] = useState('parts')
  return (
    <>
      <h2>Projektbericht einrichten</h2>
      <Questionnaire
        items={questions}
        item={step}
        onItemChange={(s) => {
          go(s)
          set('')
        }}
        onSubmit={(e) => {
          e.preventDefault()
          const form = new FormData(e.currentTarget)
          set(form.getAll('parts').join(', ') || 'Ohne Zusatzinhalte')
        }}
      >
        <QuestionnaireProgress>
          Frage {questions.findIndex((q) => q.name === step) + 1} von 3
        </QuestionnaireProgress>
        {questions.map(({ name, choices, required }) => (
          <QuestionnaireItem key={name} name={name} multiple={name === 'parts'} required={required}>
            <QuestionnaireTitle>
              {
                {
                  report: 'Welchen Bericht brauchst du?',
                  parts: 'Welche Inhalte brauchst du?',
                  email: 'Wohin geht der Bericht?',
                }[name]
              }
            </QuestionnaireTitle>
            <QuestionnaireChoices>
              {choices ? (
                choices.map(({ value }, i) => (
                  <QuestionnaireChoice key={value} value={value} defaultChecked={!i}>
                    {value}
                  </QuestionnaireChoice>
                ))
              ) : (
                <QuestionnaireInput type="email" aria-label="E-Mail" placeholder="name@example.ch" />
              )}
            </QuestionnaireChoices>
            <QuestionnaireError>Gib eine E-Mail-Adresse ein.</QuestionnaireError>
          </QuestionnaireItem>
        ))}
        <QuestionnaireActions>
          <QuestionnairePrevious>Zurück</QuestionnairePrevious>
          <QuestionnaireSkip>Überspringen</QuestionnaireSkip>
          <QuestionnaireNext>Weiter</QuestionnaireNext>
          <QuestionnaireSubmit>Vorschau erstellen</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
      <Feedback>{summary}</Feedback>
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
        <Textarea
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
