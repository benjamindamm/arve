/** Preview by default; writes draft versions only and never publishes. */
import {getPayload} from 'payload'
import config from '../src/payload.config'
import {pageStructures} from '../src/docs/page-structure'

const textOf = (node: any): string => !node ? '' : typeof node.text === 'string' ? node.text : Array.isArray(node.children) ? node.children.map(textOf).join(' ') : ''
const clean = (value: string) => value.replace(/\s+/g, ' ').trim()

const targets: Record<string, string[]> = {
  overview: ['purpose', 'start', 'examples', 'boundaries', 'sources'],
  foundation: ['purpose', 'roles', 'source', 'accessibility'],
  guide: ['task', 'example', 'rules', 'states', 'sources'],
  layout: ['purpose', 'regions', 'grid', 'responsive', 'accessibility'],
  pattern: ['task', 'usage', 'flow', 'states', 'accessibility'],
  component: ['usage', 'example', 'anatomy', 'variants', 'states', 'labels', 'keyboard', 'semantics', 'sources'],
}
function targetFor(pageType: string, name: string): string | null {
  const has = (key: string) => targets[pageType]?.includes(key)
  const match = (pattern: RegExp, candidates: string[]) => candidates.find(has) ?? null
  if (/(source|evidence|links|referenc|quellen|nachweis)/.test(name)) return match(/./, ['sources', 'source'])
  if (/(example|demo|beispiel)/.test(name)) return match(/./, ['example', 'examples', 'start'])
  if (/(rule|check|principle|regel|pruef)/.test(name)) return match(/./, ['rules', 'usage'])
  if (/(state|error|pending|normal|unknown|zustand|limit|grenze)/.test(name)) return match(/./, ['states', 'accessibility', 'boundaries'])
  if (/(region|grid|raster|responsive|umbruch|density|space|abstand|inset|size)/.test(name)) return match(/./, ['regions', 'grid', 'responsive'])
  if (/(label|beschrift)/.test(name)) return match(/./, ['labels'])
  if (/(keyboard|tastatur|fokus)/.test(name)) return match(/./, ['keyboard'])
  if (/(semantic|semantik)/.test(name)) return match(/./, ['semantics'])
  if (/(anatomy|aufbau)/.test(name)) return match(/./, ['anatomy'])
  if (/(variant|variante)/.test(name)) return match(/./, ['variants'])
  if (/(purpose|goal|intro|scope|task|aufgabe|ziel|start|einfuehr|ueberblick)/.test(name)) return match(/./, ['purpose', 'task', 'usage'])
  return null
}

const payload = await getPayload({config})
const apply = process.argv.includes('--apply')
try {
  const systems = (await payload.find({collection: 'design-systems', pagination: false, depth: 0})).docs as any[]
  const planned: {system: string; slug: string; sections: number; notes: number}[] = []
  for (const system of systems) {
    const pages = (await payload.find({collection: 'pages', where: {designSystem: {equals: system.id}}, pagination: false, depth: 0, draft: true})).docs as any[]
    for (const page of pages) {
      const pageType = page.pageType
      if (!targets[pageType]) continue
      const existing = page.template?.[pageType]
      const filled = existing && Object.values(existing).some(value => typeof value === 'string' && value.trim())
      if (filled) continue
      const textBlocks = (page.content ?? []).filter((block: any) => block.blockType === 'text')
      if (!textBlocks.length) continue
      const group: Record<string, string> = {}
      const notes: string[] = []
      let sections = 0
      for (const block of textBlocks) {
        const text = clean(textOf(block.body?.root))
        if (!text) continue
        const target = targetFor(pageType, String(block.blockName ?? ''))
        if (target) { group[target] = [group[target], text].filter(Boolean).join('\n\n'); sections++ }
        else notes.push((block.blockName ? block.blockName + '\n\n' : '') + text)
      }
      if (!sections && !notes.length) continue
      const structure = pageStructures.find(candidate => candidate.key === pageType)!
      for (const section of structure.sections) if (typeof group[section.key] !== 'string') group[section.key] = ''
      const template = {...(page.template ?? {}), [pageType]: group, notes: [page.template?.notes, notes.join('\n\n')].filter(Boolean).join('\n\n')}
      const content = (page.content ?? []).filter((block: any) => block.blockType !== 'text')
      planned.push({system: system.slug, slug: page.slug, sections, notes: notes.length})
      if (apply) await payload.update({collection: 'pages', id: page.id, draft: true, data: {template, content}})
    }
  }
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', pages: planned.length, planned}, null, 1))
} finally {
  await payload.destroy()
}
process.exit(0)
