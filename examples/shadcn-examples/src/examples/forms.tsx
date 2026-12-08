import * as React from 'react'
import {CheckIcon, ChevronDownIcon} from 'lucide-react'

import {Button} from '@/components/ui/button'
import {ButtonGroup} from '@/components/ui/button-group'
import {Input} from '@/components/ui/input'
import {Textarea} from '@/components/ui/textarea'
import {Label} from '@/components/ui/label'
import {Checkbox} from '@/components/ui/checkbox'
import {Switch} from '@/components/ui/switch'
import {Slider} from '@/components/ui/slider'
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group'
import {NativeSelect} from '@/components/ui/native-select'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select'
import {InputGroup, InputGroupAddon} from '@/components/ui/input-group'
import {InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot} from '@/components/ui/input-otp'
import {Field, FieldDescription, FieldError, FieldGroup, FieldLabel} from '@/components/ui/field'
import {ToggleGroup, ToggleGroupItem} from '@/components/ui/toggle-group'
import {Popover, PopoverContent, PopoverTrigger} from '@/components/ui/popover'
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from '@/components/ui/command'
import {Calendar} from '@/components/ui/calendar'
import {Questionnaire} from '@/components/ui/questionnaire'
import type {DemoProps} from './types'
import {text} from './types'

export function ButtonExample({label}: DemoProps) {
  return <div className="flex flex-wrap items-center gap-3"><Button>{text(label, 'Änderungen speichern')}</Button><Button variant="outline">Abbrechen</Button><Button variant="secondary">Entwurf</Button><Button disabled>Deaktiviert</Button></div>
}

export function ButtonGroupExample() {
  return <ButtonGroup><Button variant="outline">Tag</Button><Button variant="outline">Woche</Button><Button variant="outline">Monat</Button></ButtonGroup>
}

export function InputExample({label}: DemoProps) {
  return <div className="grid w-full max-w-sm gap-2"><Label htmlFor="example-input">{text(label, 'Projektname')}</Label><Input id="example-input" placeholder="Projektname" /></div>
}

export function TextareaExample() {
  return <div className="grid w-full max-w-sm gap-2"><Label htmlFor="example-textarea">Nachricht</Label><Textarea id="example-textarea" placeholder="Kurz beschreiben …" /></div>
}

export function InputGroupExample() {
  return <InputGroup className="max-w-sm"><InputGroupAddon>https://</InputGroupAddon><Input className="border-0 shadow-none focus-visible:ring-0" placeholder="firma.ch" aria-label="Website" /></InputGroup>
}

export function InputOtpExample() {
  return <InputOTP maxLength={6}><InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup><InputOTPSeparator /><InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup></InputOTP>
}

export function NativeSelectExample() {
  return <NativeSelect aria-label="Rolle"><option>Autor</option><option>Herausgeber</option><option>Administrator</option></NativeSelect>
}

export function SelectExample() {
  return <Select defaultValue="autor"><SelectTrigger className="w-48"><SelectValue placeholder="Rolle wählen" /></SelectTrigger><SelectContent><SelectItem value="autor">Autor</SelectItem><SelectItem value="herausgeber">Herausgeber</SelectItem><SelectItem value="admin">Administrator</SelectItem></SelectContent></Select>
}

export function CheckboxExample({label}: DemoProps) {
  return <div className="flex items-center gap-2"><Checkbox id="example-checkbox" /><Label htmlFor="example-checkbox">{text(label, 'Projekt-Updates abonnieren')}</Label></div>
}

export function RadioGroupExample() {
  return <RadioGroup defaultValue="standard" className="max-w-sm"><div className="flex items-center gap-2"><RadioGroupItem value="standard" id="r-standard" /><Label htmlFor="r-standard">Standard</Label></div><div className="flex items-center gap-2"><RadioGroupItem value="kompakt" id="r-kompakt" /><Label htmlFor="r-kompakt">Kompakt</Label></div></RadioGroup>
}

export function SwitchExample({label}: DemoProps) {
  return <div className="flex items-center gap-2"><Switch id="example-switch" /><Label htmlFor="example-switch">{text(label, 'Benachrichtigungen')}</Label></div>
}

export function SliderExample() {
  return <div className="w-full max-w-sm"><Slider defaultValue={[40]} max={100} step={1} aria-label="Deckkraft" /></div>
}

export function FieldExample() {
  return <FieldGroup className="max-w-sm"><Field><FieldLabel htmlFor="field-name">Projektname</FieldLabel><Input id="field-name" defaultValue="Jahresbericht" /><FieldDescription>Der Name erscheint in der Übersicht.</FieldDescription></Field><Field data-invalid><FieldLabel htmlFor="field-slug">Kennung</FieldLabel><Input id="field-slug" aria-invalid defaultValue="Jahres bericht" /><FieldError>Nur Kleinbuchstaben und Bindestriche.</FieldError></Field></FieldGroup>
}

export function LabelExample() {
  return <div className="grid gap-2"><Label htmlFor="label-demo">Beschriftung</Label><Input id="label-demo" placeholder="Feld mit Label" /></div>
}

export function ComboboxExample() {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState('')
  const options = ['Button', 'Checkbox', 'Dialog', 'Input', 'Switch']
  return <Popover open={open} onOpenChange={setOpen}><PopoverTrigger asChild><Button variant="outline" role="combobox" aria-expanded={open} className="w-52 justify-between">{value || 'Komponente wählen'}<ChevronDownIcon className="size-4 opacity-50" /></Button></PopoverTrigger><PopoverContent className="w-52 p-0"><Command><CommandInput placeholder="Suchen …" /><CommandList><CommandEmpty>Keine Treffer.</CommandEmpty><CommandGroup>{options.map(option => <CommandItem key={option} value={option} onSelect={current => { setValue(current === value ? '' : current); setOpen(false) }}>{option}{value === option && <CheckIcon className="ml-auto size-4" />}</CommandItem>)}</CommandGroup></CommandList></Command></PopoverContent></Popover>
}

export function CalendarExample() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />
}

export function DatePickerExample() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)
  return <Popover open={open} onOpenChange={setOpen}><PopoverTrigger asChild><Button variant="outline" className="w-56 justify-start">{date ? date.toLocaleDateString('de-CH') : 'Datum wählen'}</Button></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={date} onSelect={day => { setDate(day); setOpen(false) }} /></PopoverContent></Popover>
}

export function ToggleGroupExample() {
  return <ToggleGroup type="single" defaultValue="liste" aria-label="Ansicht"><ToggleGroupItem value="liste" aria-label="Liste">Liste</ToggleGroupItem><ToggleGroupItem value="karten" aria-label="Karten">Karten</ToggleGroupItem><ToggleGroupItem value="tabelle" aria-label="Tabelle">Tabelle</ToggleGroupItem></ToggleGroup>
}

export function QuestionnaireExample() {
  return <Questionnaire question="Wie sollen Beispiele künftig bereitgestellt werden?" options={[{value: 'paket', label: 'Als versioniertes Paket'}, {value: 'inline', label: 'Als lokale Demo'}]} />
}
