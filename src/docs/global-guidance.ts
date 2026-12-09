import data from './global-guidance.json'
import {readTemplate} from './page-templates'

export type GlobalGuidanceChapter = {key: string; title: string; summary?: string}
export type GlobalGuidanceEntry = {
  id: string
  slug: string
  title: string
  summary?: string
  pageScope: 'global'
  pageType: string
  authoringSkillMode: string
  chapter: string
  template: unknown
}

const payload = data as {format: number; chapters: GlobalGuidanceChapter[]; entries: GlobalGuidanceEntry[]}

export const guidanceChapters = payload.chapters
export const globalGuidance = payload.entries

export function guidanceChapter(key: string) {
  return guidanceChapters.find(chapter => chapter.key === key)
}

export function guidanceEntries(chapter: string) {
  return globalGuidance.filter(entry => entry.chapter === chapter)
}

export function guidanceBySlug(slug: string) {
  return globalGuidance.find(entry => entry.slug === slug)
}

export function guidanceSections(entry: Pick<GlobalGuidanceEntry, 'pageType' | 'template'>) {
  return readTemplate(entry.pageType, entry.template)
}

/** Curated references keep their stored order; unknown ids are reported for the admin. */
export function guidanceForSystem(designSystem: {guidance?: unknown} | null | undefined) {
  const ids = Array.isArray(designSystem?.guidance) ? designSystem.guidance : []
  return ids.flatMap(id => {
    const entry = globalGuidance.find(candidate => candidate.id === id)
    return entry ? [entry] : []
  })
}

/** Duplicate and unknown ids are rejected rather than silently dropped. */
export function checkGuidanceIds(value: unknown) {
  if (!Array.isArray(value)) return []
  const known = new Set(globalGuidance.map(entry => entry.id))
  const seen = new Set<string>()
  for (const id of value) {
    if (typeof id !== 'string') throw new Error('Arbeitshilfen müssen als ID-Liste gespeichert werden.')
    if (!known.has(id)) throw new Error('Unbekannte Arbeitshilfe: ' + id)
    if (seen.has(id)) throw new Error('Arbeitshilfe doppelt: ' + id)
    seen.add(id)
  }
  return value as string[]
}

export function missingGuidanceIds(designSystem: {guidance?: unknown} | null | undefined) {
  const ids = Array.isArray(designSystem?.guidance) ? designSystem.guidance : []
  return ids.filter(id => typeof id === 'string' && !globalGuidance.some(entry => entry.id === id)) as string[]
}

export function guidancePath(entry: Pick<GlobalGuidanceEntry, 'slug'> | Pick<GlobalGuidanceChapter, 'key'>) {
  return '/handbuch/wissen/' + ('slug' in entry ? entry.slug : entry.key)
}
