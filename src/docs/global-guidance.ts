import data from './global-guidance.json'
import { readTemplate } from './page-templates'

import type { GuidanceDemoKey } from './guidance-demos'

export type GuidanceBlock =
  | { type: 'demo'; kind: GuidanceDemoKey }
  | { type: 'code'; value: string }
  | { type: 'steps'; items: string[] }
  | { type: 'links'; items: string[][] }
  | { type: 'table'; rows: string[][] }

export type GlobalGuidanceChapter = {
  key: string
  title: string
  summary?: string
}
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
  blocks?: Partial<Record<string, GuidanceBlock[]>>
}

const payload = data as {
  format: number
  chapters: GlobalGuidanceChapter[]
  entries: GlobalGuidanceEntry[]
}

export const guidanceChapters = payload.chapters
export const globalGuidance = payload.entries

export function guidanceChapter(key: string) {
  return guidanceChapters.find((chapter) => chapter.key === key)
}

export function guidanceEntries(chapter: string) {
  return globalGuidance.filter((entry) => entry.chapter === chapter)
}

export function guidanceBySlug(slug: string) {
  return globalGuidance.find((entry) => entry.slug === slug)
}

// Include structured content in the text representation used by search and MCP.
export function guidanceSections(entry: Pick<GlobalGuidanceEntry, 'pageType' | 'template' | 'blocks'>) {
  return readTemplate(entry.pageType, entry.template).map((section) => {
    const lines = (entry.blocks?.[section.key] ?? []).flatMap((block) => {
      switch (block.type) {
        case 'steps':
          return block.items
        case 'code':
          return [block.value]
        case 'table':
          return block.rows.map((row) => row.join(' · '))
        case 'links':
          return block.items.map(([label, target]) => label + ' → ' + guidanceLink(target))
        case 'demo':
          return []
      }
    })
    return { ...section, text: [section.text, ...lines].join('\n') }
  })
}

/** Curated references keep their stored order; unknown ids are reported for the admin. */
export function guidanceForSystem(designSystem: { guidance?: unknown } | null | undefined) {
  const ids = Array.isArray(designSystem?.guidance) ? designSystem.guidance : []
  return ids.flatMap((id) => {
    const entry = globalGuidance.find((candidate) => candidate.id === id)
    return entry ? [entry] : []
  })
}

/** Duplicate and unknown ids are rejected rather than silently dropped. */
export function checkGuidanceIds(value: unknown) {
  if (!Array.isArray(value)) return []
  const known = new Set(globalGuidance.map((entry) => entry.id))
  const seen = new Set<string>()
  for (const id of value) {
    if (typeof id !== 'string') throw new Error('Arbeitshilfen müssen als ID-Liste gespeichert werden.')
    if (!known.has(id)) throw new Error('Unbekannte Arbeitshilfe: ' + id)
    if (seen.has(id)) throw new Error('Arbeitshilfe doppelt: ' + id)
    seen.add(id)
  }
  return value as string[]
}

export function missingGuidanceIds(designSystem: { guidance?: unknown } | null | undefined) {
  const ids = Array.isArray(designSystem?.guidance) ? designSystem.guidance : []
  return ids.filter(
    (id) => typeof id === 'string' && !globalGuidance.some((entry) => entry.id === id),
  ) as string[]
}

export function guidancePath(entry: Pick<GlobalGuidanceEntry, 'slug'> | Pick<GlobalGuidanceChapter, 'key'>) {
  return '/handbuch/wissen/' + ('slug' in entry ? entry.slug : entry.key)
}

export function guidanceLink(target: string) {
  return target.startsWith('#') ? target : '/handbuch/wissen/' + target
}
