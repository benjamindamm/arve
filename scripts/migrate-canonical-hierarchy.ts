/** Preview by default; writes only with --apply. Promotes container pages to subchapters. */
import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import config from '../src/payload.config'

const payload = await getPayload({config})
const apply = process.argv.includes('--apply')
try {
  const systems = (await payload.find({collection: 'design-systems', pagination: false, depth: 0})).docs as any[]
  const updates: {system: string; slug: string; from: string; to: string}[] = []
  for (const system of systems) {
    const pages = (await payload.find({collection: 'pages', where: {designSystem: {equals: system.id}}, pagination: false, depth: 0, draft: true})).docs as any[]
    const byID = new Map(pages.map(page => [page.id, page]))
    const parents = new Set(pages.map(page => typeof page.parent === 'object' ? page.parent?.id : page.parent).filter(Boolean))
    for (const id of parents) {
      const page = byID.get(id as number) as any
      if (!page || (page.structureRole ?? 'page') !== 'page') continue
      const parent = byID.get(typeof page.parent === 'object' ? page.parent?.id : page.parent) as any
      // A container below the layout chapter is a subchapter, never a page with children.
      if (parent?.structureRole === 'chapter' && parent?.chapterRole === 'layout') {
        updates.push({system: system.slug, slug: page.slug, from: 'page', to: 'subchapter'})
      } else {
        throw new Error(`Container page ${page.slug} in ${system.slug} has no canonical position; resolve manually.`)
      }
    }
  }
  if (apply) {
    for (const update of updates) {
      const system = systems.find(candidate => candidate.slug === update.system)
      const page = (await payload.find({collection: 'pages', where: {and: [{designSystem: {equals: system.id}}, {slug: {equals: update.slug}}]}, limit: 1, depth: 0, draft: true})).docs[0] as any
      assert(page, `Page ${update.slug} missing`)
      await payload.update({collection: 'pages', id: page.id, draft: false, data: {structureRole: 'subchapter', chapterRole: 'layout'}})
    }
  }
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', updates, count: updates.length}))
} finally {
  await payload.destroy()
}
process.exit(0)
