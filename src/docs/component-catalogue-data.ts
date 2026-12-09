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
export function searchCatalogue(entries: Entry[], query: string) {
  const terms = normalizeCatalogue(query).trim().split(/\s+/).filter(Boolean)
  return entries.filter(entry => {
    const meta = effectiveCatalogueMeta(entry)
    const text = normalizeCatalogue([entry.title, entry.slug.replaceAll('-', ' '), entry.summary, meta.description, meta.keywords, meta.group].join(' '))
    return terms.every(term => text.includes(term))
  }).sort((a, b) => a.title.localeCompare(b.title, 'de'))
}
