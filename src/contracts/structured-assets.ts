import type {AssetFileInput} from './page-assets'

/** The prescribed ui-contracts file types, one admin field per domain. */
export const contractFieldKeys = ['interface', 'tokens', 'css', 'behavior', 'accessibility', 'other'] as const
export type ContractFieldKey = (typeof contractFieldKeys)[number]

export const contractFields: Record<ContractFieldKey, {label: string; files: string[]; multiple: boolean; help: string}> = {
  interface: {label: 'Technisches Interface', files: ['interface.json'], multiple: false, help: 'CEM: Properties, Typen und Events.'},
  tokens: {label: 'Visuelles Design · Tokens', files: ['tokens.json'], multiple: false, help: 'DTCG: Farben, Abstände und Schrift.'},
  css: {label: 'Visuelles Design · Layout-CSS', files: ['layout.css'], multiple: false, help: 'CSS für Layout und Darstellung.'},
  behavior: {label: 'UX-Verhalten', files: ['behavior.scxml'], multiple: false, help: 'SCXML: Zustände, Aktionen und Übergänge.'},
  accessibility: {label: 'Accessibility', files: ['accessibility.html', 'accessibility.rules.json'], multiple: true, help: 'HTML/ARIA, optional ergänzt durch die Regeln.'},
  other: {label: 'Weitere Dateien', files: [], multiple: true, help: 'Vorschau, README, Stories und UX-Belege.'},
}

const domainFiles = new Set(['interface.json', 'tokens.json', 'layout.css', 'behavior.scxml', 'accessibility.html', 'accessibility.rules.json', 'component.json'])
const requiredFiles = ['interface.json', 'tokens.json', 'layout.css', 'behavior.scxml', 'accessibility.html'] as const

export function isContractField(value: unknown): value is ContractFieldKey {
  return typeof value === 'string' && (contractFieldKeys as readonly string[]).includes(value)
}

/** Domain fields are root files with prescribed names; additional files keep their relative path. */
export function validateContractFieldFile(field: ContractFieldKey, path: string) {
  const name = path.split('/').pop() ?? ''
  if (field === 'other') {
    if (!path || path.includes('\\') || path.startsWith('/') || path.split('/').some(part => !part || part === '.' || part === '..')) throw new Error('Ungültiger Dateipfad: ' + path)
    if (domainFiles.has(name)) throw new Error(name + ' gehört in das feste Feld und nicht zu «Weitere Dateien».')
    return path
  }
  if (path !== name) throw new Error('Feld «' + contractFields[field].label + '» erwartet eine Datei ohne Unterordner.')
  if (!contractFields[field].files.includes(name)) throw new Error('Feld «' + contractFields[field].label + '» akzeptiert nur ' + contractFields[field].files.join(' oder ') + '.')
  return name
}

export type FieldUpload = {field: ContractFieldKey; path: string; bytes: Uint8Array}

/** Validate the field mapping and return uploads with their stored paths. */
export function validateFieldUploads(uploads: FieldUpload[]) {
  if (!uploads.length) throw new Error('Bitte mindestens eine Datei auswählen.')
  const seen = new Set<string>()
  return uploads.map(upload => {
    const stored = validateContractFieldFile(upload.field, upload.path)
    if (seen.has(stored)) throw new Error('Doppelter Dateipfad: ' + stored)
    seen.add(stored)
    if (!upload.bytes.length) throw new Error('Leere Datei: ' + stored)
    return {path: stored, bytes: upload.bytes} satisfies AssetFileInput
  })
}

export type ComponentStructure = {status: 'complete' | 'draft'; domains: Record<string, unknown>; ux?: string; stories?: string}

/** Generate component.json from the files that are actually present in the set. */
export function componentManifest(paths: readonly string[]): ComponentStructure {
  const present = new Set(paths)
  const domains: Record<string, unknown> = {}
  if (present.has('interface.json')) domains.interface = 'interface.json'
  const visual: Record<string, string> = {}
  if (present.has('tokens.json')) visual.tokens = 'tokens.json'
  if (present.has('layout.css')) visual.css = 'layout.css'
  if (Object.keys(visual).length) domains.visual = visual
  if (present.has('behavior.scxml')) domains.behavior = 'behavior.scxml'
  if (present.has('accessibility.html')) {
    domains.accessibility = present.has('accessibility.rules.json')
      ? {html: 'accessibility.html', rules: 'accessibility.rules.json'}
      : 'accessibility.html'
  }
  const complete = requiredFiles.every(file => present.has(file))
  return {
    status: complete ? 'complete' : 'draft',
    domains,
    ...(present.has('ux.json') ? {ux: 'ux.json'} : {}),
    ...(present.has('stories.json') ? {stories: 'stories.json'} : {}),
  }
}

export function componentManifestBytes(structure: ComponentStructure) {
  return Buffer.from(JSON.stringify(structure, null, 2) + '\n')
}
