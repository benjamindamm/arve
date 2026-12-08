'use client'

import {useEffect, useState} from 'react'
import {useAuth, useConfig, useDocumentInfo, useField} from '@payloadcms/ui'
import './contract-upload.css'

type AssetFile = {path: string; sha256: string; size: number; encoding: string; mime: string}
type AssetSet = {
  id: number
  label: string
  component: string
  revision: string
  status: 'complete' | 'draft' | 'unstructured' | string
  fileCount: number
  totalBytes: number
  note: string | null
  basedOn: number | null
  createdAt: string
  files: AssetFile[]
}
type Options = {page: {id: number; title: string; component: string; contractAssets: number | null}; sets: AssetSet[]}
type Selected = {file: File; path: string}
type FieldKey = 'interface' | 'tokens' | 'css' | 'behavior' | 'accessibility' | 'other'

const fields: {key: FieldKey; label: string; names: string[]; multiple: boolean; help: string}[] = [
  {key: 'interface', label: 'Technisches Interface', names: ['interface.json'], multiple: false, help: 'CEM: Properties, Typen und Events.'},
  {key: 'tokens', label: 'Visuelles Design · Tokens', names: ['tokens.json'], multiple: false, help: 'DTCG: Farben, Abstände und Schrift.'},
  {key: 'css', label: 'Visuelles Design · Layout-CSS', names: ['layout.css'], multiple: false, help: 'CSS für Layout und Darstellung.'},
  {key: 'behavior', label: 'UX-Verhalten', names: ['behavior.scxml'], multiple: false, help: 'SCXML: Zustände, Aktionen und Übergänge.'},
  {key: 'accessibility', label: 'Accessibility', names: ['accessibility.html', 'accessibility.rules.json'], multiple: true, help: 'HTML/ARIA; die Regeln sind optional.'},
  {key: 'other', label: 'Weitere Dateien', names: [], multiple: true, help: 'Vorschau, README, Stories und UX-Belege.'},
]
const reserved = new Set(['interface.json', 'tokens.json', 'layout.css', 'behavior.scxml', 'accessibility.html', 'accessibility.rules.json', 'component.json'])
const emptyFields = (): Record<FieldKey, File[]> => ({interface: [], tokens: [], css: [], behavior: [], accessibility: [], other: []})

const statusLabel = (status: string) => status === 'complete' ? 'Vollständige Struktur' : status === 'draft' ? 'Entwurf' : 'Ohne Contract-Struktur'
const sizeLabel = (bytes: number) => bytes < 1024 ? bytes + ' B' : bytes < 1024 * 1024 ? (bytes / 1024).toFixed(1) + ' KB' : (bytes / (1024 * 1024)).toFixed(1) + ' MB'
const shortRevision = (revision: string) => revision.slice(0, 12)

async function responseError(response: Response) {
  try {
    const body = await response.json()
    return body?.errors?.[0]?.message ?? body?.message ?? 'Der Upload ist fehlgeschlagen.'
  } catch { return 'Der Upload ist fehlgeschlagen.' }
}

export function ContractUpload() {
  const {user} = useAuth()
  const {id} = useDocumentInfo()
  const {config} = useConfig()
  const assets = useField<number | {id: number} | null>({path: 'contractAssets'})
  const [options, setOptions] = useState<Options | null>(null)
  const [values, setValues] = useState<Record<FieldKey, File[]>>(emptyFields)
  const [selected, setSelected] = useState<Selected[]>([])
  const [mode, setMode] = useState<'merge' | 'replace'>('merge')
  const [note, setNote] = useState('')
  const [result, setResult] = useState<{set: AssetSet; warnings: string[]; reused: boolean} | null>(null)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0)
  const administrator = (user as any)?.collection === 'users' && (user as any)?.isAdministrator === true
  const pageID = id == null ? undefined : String(id)
  const pinned = typeof assets.value === 'object' && assets.value ? assets.value.id : assets.value

  useEffect(() => {
    if (!administrator || !pageID) { setLoading(false); return }
    const controller = new AbortController()
    setLoading(true); setError('')
    fetch(`${config.routes.api}/contract-assets/options?page=${encodeURIComponent(pageID)}`, {signal: controller.signal, credentials: 'same-origin'})
      .then(async response => { if (!response.ok) throw Error(await responseError(response)); return response.json() })
      .then(setOptions)
      .catch(value => { if (value.name !== 'AbortError') setError(value.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [administrator, pageID, refresh, config.routes.api])

  if (!administrator) return <section className="contract-upload" aria-label="Contract-Dateien">
    <h3>Contract-Dateien · Datenbank</h3>
    <p>Nur Administratoren können Contract-Dateien hochladen oder ersetzen.</p>
  </section>

  if (!pageID) return <section className="contract-upload" aria-label="Contract-Dateien">
    <h3>Contract-Dateien · Datenbank</h3>
    <p>Bitte die Komponentenseite zuerst speichern. Danach können Dateien hochgeladen werden.</p>
  </section>

  const chooseField = (key: FieldKey, list: FileList | null) => {
    setError(''); setResult(null)
    const definition = fields.find(field => field.key === key)!
    const files = Array.from(list ?? [])
    for (const file of files) {
      if (key === 'other' && reserved.has(file.name)) { setError(file.name + ' gehört in das feste Feld und nicht zu «Weitere Dateien».'); return }
      if (key !== 'other' && !definition.names.includes(file.name)) { setError('Feld «' + definition.label + '» erwartet ' + definition.names.join(' oder ') + '.'); return }
    }
    setValues(current => ({...current, [key]: definition.multiple ? [...current[key], ...files] : files.slice(0, 1)}))
  }

  const clearField = (key: FieldKey) => setValues(current => ({...current, [key]: []}))

  const chooseAdvanced = (list: FileList | null, folder: boolean) => {
    setError(''); setResult(null)
    const next: Selected[] = []
    const seen = new Set<string>()
    for (const file of Array.from(list ?? [])) {
      const relative = folder ? String((file as any).webkitRelativePath || file.name) : file.name
      const pathName = folder ? relative.split('/').slice(1).join('/') : relative
      if (!pathName) { setSelected([]); setError('Bitte einen Komponentenordner auswählen, nicht nur den übergeordneten Ordner.'); return }
      if (seen.has(pathName)) { setSelected([]); setError('Doppelter Dateipfad: ' + pathName); return }
      seen.add(pathName); next.push({file, path: pathName})
    }
    setSelected(next)
  }

  const send = async (body: FormData) => {
    setUploading(true); setError(''); setResult(null)
    try {
      const response = await fetch(`${config.routes.api}/contract-assets/upload?page=${encodeURIComponent(pageID)}`, {method: 'POST', body, credentials: 'same-origin'})
      if (!response.ok) throw Error(await responseError(response))
      const payload = await response.json()
      setResult({set: payload.set, warnings: payload.warnings ?? [], reused: payload.mode === 'reused'})
      setValues(emptyFields()); setSelected([]); setNote(''); setRefresh(value => value + 1)
    } catch (value) { setError(value instanceof Error ? value.message : 'Der Upload ist fehlgeschlagen.') }
    finally { setUploading(false) }
  }

  const fieldEntries = fields.flatMap(field => values[field.key].map(file => ({field: field.key, file, path: file.name})))

  const uploadFields = async () => {
    if (!fieldEntries.length) { setError('Bitte mindestens eine Datei auswählen.'); return }
    const body = new FormData()
    body.append('paths', JSON.stringify(fieldEntries.map(entry => entry.path)))
    body.append('fields', JSON.stringify(fieldEntries.map(entry => entry.field)))
    body.append('mode', mode)
    if (note.trim()) body.append('note', note.trim())
    for (const entry of fieldEntries) body.append('files', entry.file, entry.file.name)
    await send(body)
  }

  const uploadAdvanced = async () => {
    if (!selected.length) { setError('Bitte mindestens eine Datei auswählen.'); return }
    const body = new FormData()
    body.append('paths', JSON.stringify(selected.map(item => item.path)))
    body.append('mode', mode)
    if (note.trim()) body.append('note', note.trim())
    for (const item of selected) body.append('files', item.file, item.file.name)
    await send(body)
  }

  const use = (set: AssetSet) => { assets.setValue(set.id); setError('') }
  const current = (options?.sets ?? []).find(set => set.id === pinned)

  return <section className="contract-upload" aria-label="Contract-Dateien">
    <h3>Contract-Dateien · Datenbank</h3>
    <p>Die vier ui-contracts-Domänen haben feste Felder. <code>component.json</code> wird beim Speichern aus den vorhandenen Dateien erzeugt; ein Feld-Upload führt mit dem aktuellen Satz zusammen. Der Upload ändert die Seite nicht automatisch.</p>
    {error && <p className="contract-upload-error" role="alert">{error}</p>}
    {loading ? <p role="status">Contract-Dateien laden …</p> : <>
      {current ? <div className="contract-upload-current">
        <strong>Aktuell auf dieser Seite:</strong> {statusLabel(current.status)} · {current.fileCount} Dateien · {sizeLabel(current.totalBytes)} · <code title={current.revision}>{shortRevision(current.revision)}</code>
      </div> : <p>Noch kein eigener Contract-Dateisatz mit dieser Seite verknüpft.</p>}

      <div className="contract-upload-form">
        <div className="contract-upload-fields">
          {fields.map(field => <div className="contract-upload-field" key={field.key}>
            <label className="contract-upload-label" htmlFor={'contract-field-' + field.key}>{field.label}</label>
            <input
              id={'contract-field-' + field.key}
              type="file"
              multiple={field.multiple}
              accept={field.key === 'other' ? undefined : field.names.map(name => '.' + name.split('.').pop()).join(',')}
              onChange={event => { chooseField(field.key, event.target.files); event.target.value = '' }}
            />
            <small>{field.names.length ? 'Erwartet: ' + field.names.join(', ') + '. ' : ''}{field.help}</small>
            {!!values[field.key].length && <ul className="contract-upload-chosen">
              {values[field.key].map(file => <li key={file.name + file.size}><code>{file.name}</code><span>{sizeLabel(file.size)}</span></li>)}
              <li><button type="button" className="contract-upload-clear" onClick={() => clearField(field.key)}>Auswahl leeren</button></li>
            </ul>}
          </div>)}
        </div>
        <label className="contract-upload-mode">Verhalten
          <select value={mode} onChange={event => setMode(event.target.value as 'merge' | 'replace')}>
            <option value="merge">Mit aktuellem Stand zusammenführen</option>
            <option value="replace">Nur diese Dateien</option>
          </select>
        </label>
        <label className="contract-upload-note">Notiz (optional)
          <textarea value={note} maxLength={2000} rows={2} onChange={event => setNote(event.target.value)} placeholder="Was ändert sich an den Contract-Dateien?"/>
        </label>
        <button type="button" className="contract-upload-submit" disabled={!fieldEntries.length || uploading} onClick={uploadFields}>{uploading ? 'Wird hochgeladen …' : 'Dateisatz anlegen'}</button>

        <details className="contract-upload-advanced">
          <summary>Erweitert: ganzer Ordner oder einzelne freie Dateien</summary>
          <p className="contract-upload-help">Für Bestandsfälle ohne feste Felder. <code>component.json</code> wird dabei nicht erzeugt.</p>
          <div className="contract-upload-pickers">
            <label className="contract-upload-button">Dateien wählen<input type="file" multiple onChange={event => chooseAdvanced(event.target.files, false)} /></label>
            <label className="contract-upload-button">Komponentenordner wählen<input type="file" multiple {...({webkitdirectory: ''} as any)} onChange={event => chooseAdvanced(event.target.files, true)} /></label>
            {!!selected.length && <button type="button" className="contract-upload-clear" onClick={() => setSelected([])}>Auswahl leeren</button>}
          </div>
          {!!selected.length && <details open className="contract-upload-files"><summary>{selected.length} Dateien ausgewählt</summary><ul>{selected.map(item => <li key={item.path}><code>{item.path}</code><span>{sizeLabel(item.file.size)}</span></li>)}</ul></details>}
          <button type="button" className="contract-upload-submit" disabled={!selected.length || uploading} onClick={uploadAdvanced}>Freie Dateien hochladen</button>
        </details>
      </div>

      {result && <div className="contract-upload-result" role="status">
        <p><strong>{result.reused ? 'Dieser Dateistand existiert bereits.' : 'Neuer Dateisatz angelegt.'}</strong> {result.set.fileCount} Dateien · {sizeLabel(result.set.totalBytes)} · <code title={result.set.revision}>{shortRevision(result.set.revision)}</code></p>
        {!!result.warnings.length && <ul className="contract-upload-warnings">{result.warnings.map(warning => <li key={warning}>{warning}</li>)}</ul>}
        {result.set.id !== pinned && <button type="button" className="contract-upload-use" onClick={() => use(result.set)}>Auf dieser Seite verwenden</button>}
        <p className="contract-upload-help">„Auf dieser Seite verwenden“ setzt die Verknüpfung im Formular. Erst Speichern und Veröffentlichen machen sie wirksam.</p>
      </div>}

      <details className="contract-upload-history" open={!current}>
        <summary>Frühere Dateisätze dieser Seite ({options?.sets.length ?? 0})</summary>
        {!options?.sets.length ? <p>Noch keine Dateisätze.</p> : <ul>{options.sets.map(set => <li key={set.id} className={set.id === pinned ? 'is-current' : ''}>
          <div><strong>{statusLabel(set.status)}</strong> · {set.fileCount} Dateien · {sizeLabel(set.totalBytes)} · <code title={set.revision}>{shortRevision(set.revision)}</code> · {new Date(set.createdAt).toLocaleString('de-CH')}</div>
          {set.note && <p>{set.note}</p>}
          <details><summary>Dateien anzeigen</summary><ul>{set.files.map(file => <li key={file.path}><code>{file.path}</code><span>{sizeLabel(file.size)}</span></li>)}</ul></details>
          {set.id === pinned ? <span className="contract-upload-current-label">Auf dieser Seite verwendet</span> : <button type="button" className="contract-upload-use" onClick={() => use(set)}>Auf dieser Seite verwenden</button>}
        </li>)}</ul>}
      </details>
    </>}
  </section>
}
