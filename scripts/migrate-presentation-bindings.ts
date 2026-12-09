/** Preview by default; binds editorial presentation descriptors as data, never as code. */
import {getPayload} from 'payload'
import config from '../src/payload.config'

const payload = await getPayload({config})
const apply = process.argv.includes('--apply')
const bindings = [
  {key: 'arve.pattern-catalog', version: '1.0.0'},
  {key: 'arve.color-page', version: '1.0.0'},
  {key: 'arve.content-layout-label-value', version: '1.0.0'},
  {key: 'arve.content-layout-form-layout', version: '1.0.0'},
  {key: 'arve.content-layout-card-header', version: '1.0.0'},
]
try {
  const systems = (await payload.find({collection: 'design-systems', pagination: false, depth: 0})).docs as any[]
  const updates: {system: string; slug: string; key: string}[] = []
  for (const system of systems) {
    const pages = (await payload.find({collection: 'pages', where: {designSystem: {equals: system.id}}, pagination: false, depth: 0, draft: true})).docs as any[]
    const byID = new Map(pages.map(page => [page.id, page]))
    for (const page of pages) {
      const contentLayoutBinding = typeof page.presentation?.key === 'string' && page.presentation.key.startsWith('arve.content-layout-')
      if (page.presentation?.key && !contentLayoutBinding) continue
      const parent = byID.get(typeof page.parent === 'object' ? page.parent?.id : page.parent) as any
      const hasColorContent = (page.content ?? []).some((block: any) => typeof block.blockName === 'string' && block.blockName.startsWith('col-'))
      if (page.chapterRole === 'pattern' && page.structureRole === 'chapter') updates.push({system: system.slug, slug: page.slug, key: 'arve.pattern-catalog'})
      else if (hasColorContent && page.slug.endsWith('-farben')) updates.push({system: system.slug, slug: page.slug, key: 'arve.color-page'})
      else if (parent?.slug?.endsWith('-content-layouts')) {
        const layout = [['-section-header', 'card-header'], ['-form-layout', 'form-layout'], ['-label-value', 'label-value']].find(([suffix]) => page.slug.endsWith(suffix))?.[1]
        if (layout) updates.push({system: system.slug, slug: page.slug, key: 'arve.content-layout-' + layout})
      }
    }
  }
  if (apply) {
    for (const update of updates) {
      const system = systems.find(candidate => candidate.slug === update.system)
      const page = (await payload.find({collection: 'pages', where: {and: [{designSystem: {equals: system.id}}, {slug: {equals: update.slug}}]}, limit: 1, depth: 0, draft: true})).docs[0] as any
      const binding = bindings.find(candidate => candidate.key === update.key)!
      await payload.update({collection: 'pages', id: page.id, draft: false, data: {presentation: binding}})
    }
  }
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', updates, count: updates.length}))
} finally {
  await payload.destroy()
}
process.exit(0)
