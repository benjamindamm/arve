/** Moves curated external references out of runtime code into page data. */
import {getPayload} from 'payload'
import config from '../src/payload.config'

const additions: Record<string, {type: string; label: string; url: string}[]> = {
  'shadcn-grundlagen': [
    {type: 'documentation', label: 'shadcn/ui · Theming', url: 'https://ui.shadcn.com/docs/theming'},
    {type: 'documentation', label: 'Atlassian · Foundations', url: 'https://atlassian.design/foundations/'},
  ],
  'shadcn-layout': [{type: 'documentation', label: 'shadcn/ui · Blocks', url: 'https://ui.shadcn.com/blocks'}],
  'shadcn-patterns': [{type: 'documentation', label: 'GOV.UK · Patterns', url: 'https://design-system.service.gov.uk/patterns/'}],
}
const payload = await getPayload({config})
const apply = process.argv.includes('--apply')
try {
  const updates: string[] = []
  for (const [slug, links] of Object.entries(additions)) {
    const page = (await payload.find({collection: 'pages', where: {slug: {equals: slug}}, limit: 1, depth: 0, draft: true})).docs[0] as any
    if (!page) continue
    const existing = (page.externalLinks ?? []) as any[]
    const missing = links.filter(link => !existing.some(row => row.url === link.url))
    if (!missing.length) continue
    updates.push(slug)
    if (apply) await payload.update({collection: 'pages', id: page.id, draft: false, data: {externalLinks: [...existing, ...missing]}})
  }
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', updates, count: updates.length}))
} finally {
  await payload.destroy()
}
process.exit(0)
