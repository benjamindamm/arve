import type { Entry } from './published-documentation'

export const catalogueGroups = [
  { id: 'choose', title: 'Werte auswählen', hint: 'Land, Datum, Optionen' },
  { id: 'write', title: 'Eingaben & Aktionen', hint: 'Formular, Text, Auslösen' },
  { id: 'data', title: 'Daten darstellen', hint: 'Tabelle, Diagramm, Inhalte' },
  { id: 'feedback', title: 'Rückmeldung geben', hint: 'Fehler, Laden, Bestätigen' },
  { id: 'navigate', title: 'Orientieren & öffnen', hint: 'Navigation, Menüs, Ebenen' },
  { id: 'talk', title: 'Gespräche gestalten', hint: 'Nachricht, Anhang, Verlauf' },
] as const
export type CatalogueGroup = typeof catalogueGroups[number]['id'] | 'other'
export type CatalogueMeta = { group: CatalogueGroup; description: string; keywords?: string; shape?: string }
export function effectiveCatalogueMeta(entry: Pick<Entry, 'slug' | 'path' | 'summary'> & {catalogue?: any}): CatalogueMeta {
  const stored = entry.catalogue
  if (!stored) return catalogueMeta(entry)
  return {
    group: (typeof stored.category === 'string' ? stored.category : stored.category?.key) ?? stored.group ?? 'other',
    description: stored.description || entry.summary || 'Beschreibung und Beispiele ansehen.',
    keywords: stored.keywords ?? undefined,
    shape: stored.shape ?? 'content',
  }
}

export function catalogueMeta(entry: Pick<Entry, 'slug' | 'path' | 'summary'>): CatalogueMeta {
  return {group: 'other', description: entry.summary || 'Beschreibung und Beispiele ansehen.', shape: 'content'}
}
export function normalizeCatalogue(value: string) {
  return value.toLocaleLowerCase('de').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ß', 'ss')
}
export type CatalogueEntry = Entry & { linkLabels?: string[] }

/** A heading may introduce a component by its use instead of its name. Only exact local targets count. */
export function labelCatalogue(entries: Entry[], intro: readonly unknown[]): CatalogueEntry[] {
  type Node = {type?: string; text?: string; fields?: {url?: string}; children?: Node[]}
  const labels = new Map<string, string[]>()
  const label = (node: Node): string => node.text ?? node.children?.map(label).join('') ?? ''
  function visit(node?: Node) {
    if (!node) return
    if (node.type === 'link' && node.fields?.url) {
      const path = node.fields.url.split(/[?#]/)[0]
      const text = label(node).trim()
      if (text) labels.set(path, [...(labels.get(path) ?? []), text])
    }
    node.children?.forEach(visit)
  }
  for (const block of intro) visit((block as {body?: {root?: Node}})?.body?.root)
  return entries.map(entry => labels.has(entry.path) ? { ...entry, linkLabels: labels.get(entry.path) } : entry)
}

export function searchCatalogue(entries: CatalogueEntry[], query: string) {
  const terms = normalizeCatalogue(query).trim().split(/\s+/).filter(Boolean)
  return entries.filter(entry => {
    const meta = effectiveCatalogueMeta(entry)
    const text = normalizeCatalogue([entry.title, entry.slug.replaceAll('-', ' '), entry.summary, meta.description, meta.keywords, meta.group, ...(entry.linkLabels ?? [])].join(' '))
    return terms.every(term => text.includes(term))
  }).sort((a, b) => a.title.localeCompare(b.title, 'de'))
}

/** Curated suggestions are useful only when the same words return entries in this group. */
export function catalogueHint(entries: CatalogueEntry[], group: string, hint: string) {
  const members = entries.filter(entry => effectiveCatalogueMeta(entry).group === group)
  const suggestions = hint.split(',').map(value => value.trim()).filter(Boolean)
    .filter(value => searchCatalogue(members, value).length > 0)
  return suggestions.join(', ') || members.slice(0, 2).map(entry => entry.title).join(', ')
}
