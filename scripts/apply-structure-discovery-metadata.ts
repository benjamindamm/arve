import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import config from '../src/payload.config'
import {legacyGuidance, legacyPatternAliases, legacyPatternRelations} from './content/legacy-discovery'

/**
 * Move the historical reference-only discovery maps into published page metadata.
 * Dry run by default; pass --apply. Run `reference:capture` afterwards.
 */
const apply = process.argv.includes('--apply')
const payload = await getPayload({config})
try {
  const system = (await payload.find({collection: 'design-systems', where: {slug: {equals: 'shadcn'}}, limit: 1, depth: 0, overrideAccess: true})).docs[0]
  assert(system, 'shadcn reference system missing')
  const pages = (await payload.find({collection: 'pages', where: {designSystem: {equals: system.id}}, limit: 500, depth: 0, draft: false, overrideAccess: true, pagination: false})).docs
  const bySection = new Map(pages.map(page => [page.slug.startsWith(system.slug + '-') ? page.slug.slice(system.slug.length + 1) : page.slug, page]))
  const byPage = new Map<number, {page: any; metadata: any}>()
  for (const guidance of legacyGuidance) {
    const page = bySection.get(guidance.slug)
    assert(page, 'guidance page missing: ' + guidance.slug)
    const entry = byPage.get(page.id) ?? {page, metadata: {}}
    const guidanceEntries = [...(entry.metadata.guidance ?? []).filter((item: any) => item.section !== guidance.section), {section: guidance.section, synonyms: [...guidance.synonyms], why: guidance.why, scope: 'rule'}]
    entry.metadata.guidance = guidanceEntries
    byPage.set(page.id, entry)
  }
  const updates: {page: any; metadata: any}[] = [...byPage.values()]
  const patternsPage = bySection.get('patterns')
  assert(patternsPage, 'patterns page missing')
  const patternEntries = Object.entries(legacyPatternAliases).map(([patternId, synonyms]) => ({patternId, synonyms, ...(legacyPatternRelations[patternId] ? {relations: legacyPatternRelations[patternId]} : {})}))
  updates.push({page: patternsPage, metadata: {patterns: patternEntries}})
  if (apply) {
    for (const {page, metadata} of updates) {
      await payload.update({collection: 'pages', id: page.id, depth: 0, draft: false, overrideAccess: true, data: {searchMetadata: metadata, _status: 'published', editorialStatus: 'checked'}})
    }
  }
  console.log(JSON.stringify({mode: apply ? 'applied' : 'dry-run', pages: updates.map(({page, metadata}) => ({slug: page.slug, guidance: metadata.guidance?.length ?? 0, patterns: metadata.patterns?.length ?? 0}))}, null, 1))
} finally {
  await payload.destroy()
}
process.exit(0)
