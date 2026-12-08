'use client'

import {useEffect, useId, useState} from 'react'
import {ReactSelect, useConfig, useField} from '@payloadcms/ui'
import type {UIFieldClientProps} from 'payload'
import './extension-picker.css'

type PropsSchema = any
type EntryOption = {id: string; title: string; description?: string; propsSchemaVersion: number; propsSchema: PropsSchema}
type PackageOption = {id: string; version: string; framework: {name: string; version: string}; library?: {name: string; version: string}; entries: EntryOption[]}
type Choice = {value: string; label: string}

function Select({label, value, options, disabled, onChange}: {label: string; value: string; options: Choice[]; disabled?: boolean; onChange: (value: string) => void}) {
  const id = useId()
  const selected = options.find(option => option.value === value)
  return <div className="field-type select extension-picker-field">
    <label className="field-label" htmlFor={id}>{label}</label>
    <ReactSelect inputId={id} value={selected ?? (value ? {value, label: value} : [])} placeholder="Auswählen …" options={options} disabled={disabled} isClearable={false} isSearchable onChange={(option: any) => onChange(typeof option?.value === 'string' ? option.value : '')}/>
  </div>
}

function typeLabel(schema: PropsSchema): string {
  if (!schema || typeof schema !== 'object') return 'unbekannt'
  if (schema.type === 'string') return `Text (max. ${schema.maxLength})`
  if (schema.type === 'number') return `Zahl${schema.min != null || schema.max != null ? ` (${schema.min ?? '−∞'}…${schema.max ?? '∞'})` : ''}`
  if (schema.type === 'boolean') return 'Ja/Nein'
  if (schema.type === 'enum') return `Auswahl: ${schema.values.join(', ')}`
  if (schema.type === 'array') return `Liste von ${typeLabel(schema.items)}`
  if (schema.type === 'object') return 'Objekt'
  return String(schema.type ?? 'unbekannt')
}

function SchemaSummary({schema}: {schema: PropsSchema}) {
  if (!schema || typeof schema !== 'object') return <p>Kein Props-Schema verfügbar.</p>
  if (schema.type !== 'object') return <p><code>{typeLabel(schema)}</code></p>
  const required = new Set<string>(Array.isArray(schema.required) ? schema.required : [])
  const properties = Object.entries(schema.properties ?? {})
  if (!properties.length) return <p>Der Eintrag erwartet keine Props.</p>
  return <div className="extension-picker-schema">
    <h4>Erlaubte Props</h4>
    <ul>{properties.map(([name, child]) => <li key={name}><code>{name}</code>{required.has(name) ? ' · Pflicht' : ' · optional'} · {typeLabel(child)}</li>)}</ul>
    <p>Unbekannte Felder, falsche Typen und grössere Werte lehnt der Server beim Speichern ab.</p>
  </div>
}

export function ExtensionPicker(props: UIFieldClientProps) {
  const {config} = useConfig()
  const base = props.path.replace(/\.extensionPicker$/, '')
  const pathFor = (name: string) => `${base}.${name}`
  const packageId = useField<string>({path: pathFor('packageId')})
  const packageVersion = useField<string>({path: pathFor('packageVersion')})
  const entryId = useField<string>({path: pathFor('entryId')})
  const schemaVersion = useField<number>({path: pathFor('propsSchemaVersion')})
  const [packages, setPackages] = useState<PackageOption[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true); setError('')
    fetch(`${config.routes.api}/extension-packages/options`, {signal: controller.signal, credentials: 'same-origin'})
      .then(async response => {
        if (!response.ok) throw Error('Die registrierten Beispielpakete konnten nicht geladen werden.')
        return response.json()
      })
      .then(value => setPackages(Array.isArray(value.packages) ? value.packages : []))
      .catch(value => { if (value.name !== 'AbortError') setError(value.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [config.routes.api])

  const selectedPackage = packages.find(item => item.id === packageId.value && item.version === packageVersion.value)
  const selectedEntry = selectedPackage?.entries.find(item => item.id === entryId.value)
  const unavailable = Boolean(packageId.value) && !selectedPackage
  const missingEntry = Boolean(selectedPackage && entryId.value && !selectedEntry)
  const packageChoices = packages.map(item => ({value: `${item.id}@${item.version}`, label: `${item.id} @ ${item.version}`}))
  const entryChoices = selectedPackage?.entries.map(item => ({value: item.id, label: `${item.title} · ${item.id}`})) ?? []

  const choosePackage = (value: string) => {
    const split = value.lastIndexOf('@')
    if (split <= 0) return
    packageId.setValue(value.slice(0, split))
    packageVersion.setValue(value.slice(split + 1))
    entryId.setValue('')
    schemaVersion.setValue(0)
  }
  const chooseEntry = (value: string) => {
    entryId.setValue(value)
    const entry = selectedPackage?.entries.find(item => item.id === value)
    schemaVersion.setValue(entry?.propsSchemaVersion ?? 0)
  }

  return <section className="extension-picker" aria-label="Externes Beispiel auswählen">
    <h3>Externes Beispiel · registriertes Paket</h3>
    <p>Die Auswahl schreibt nur Paket-ID, exakte Version, Eintrag und Props-Schema-Version in den Block. Render-URLs bleiben im registrierten Manifest.</p>
    {loading ? <p role="status">Beispielpakete laden …</p> : error ? <p className="extension-picker-error" role="alert">{error}</p> : !packages.length ? <p>Für dieses System sind noch keine Beispielpakete registriert.</p> : <>
      <div className="extension-picker-fields">
        <Select label="Paket und Version" value={selectedPackage ? `${selectedPackage.id}@${selectedPackage.version}` : ''} options={packageChoices} onChange={choosePackage}/>
        <Select label="Eintrag" value={selectedEntry?.id ?? ''} options={entryChoices} disabled={!selectedPackage} onChange={chooseEntry}/>
      </div>
      {unavailable && <p className="extension-picker-warning">Das aktuelle Paket <code>{packageId.value}@{packageVersion.value}</code> ist nicht installiert. Die Bindung bleibt erhalten, bis eine neue Auswahl getroffen wird.</p>}
      {missingEntry && <p className="extension-picker-warning">Der aktuelle Eintrag <code>{entryId.value}</code> ist in diesem Paket nicht vorhanden. Die Bindung bleibt erhalten, bis eine neue Auswahl getroffen wird.</p>}
      {selectedPackage && <div className="extension-picker-current">
        <p><strong>{selectedPackage.id} @ {selectedPackage.version}</strong> · {selectedPackage.framework.name} {selectedPackage.framework.version}{selectedPackage.library ? ` · ${selectedPackage.library.name} ${selectedPackage.library.version}` : ''}</p>
        {selectedEntry ? <>
          <p>{selectedEntry.description ?? selectedEntry.title}</p>
          <p>Props-Schema-Version <code>{selectedEntry.propsSchemaVersion}</code></p>
          <SchemaSummary schema={selectedEntry.propsSchema}/>
        </> : <p>Bitte einen Eintrag wählen.</p>}
      </div>}
    </>}
  </section>
}
