/** Seed catalogue categories and per-component metadata from the current editorial mapping. */
import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import config from '../src/payload.config'
import {catalogueGroups, catalogueMeta} from '../src/docs/component-catalogue-data'

const bootstrapGroups: Record<string, string> = {
  button: 'write', 'button-group': 'write', 'form-control': 'write', 'input-group': 'write', 'floating-labels': 'write',
  select: 'choose', 'checks-radios': 'choose', range: 'choose',
  card: 'data', badge: 'data', table: 'data', 'list-group': 'data', carousel: 'data',
  alert: 'feedback', toast: 'feedback', progress: 'feedback', placeholders: 'feedback', spinners: 'feedback',
  navbar: 'navigate', breadcrumb: 'navigate', pagination: 'navigate', dropdowns: 'navigate', 'navs-tabs': 'navigate', offcanvas: 'navigate', modal: 'navigate', accordion: 'navigate', collapse: 'navigate', popovers: 'navigate', tooltips: 'navigate', scrollspy: 'navigate',
}
const bootstrapShapes: Record<string, string> = {
  button: 'button', 'button-group': 'button', 'form-control': 'field', select: 'select', 'checks-radios': 'check', range: 'select', 'input-group': 'field', 'floating-labels': 'field',
  card: 'content', badge: 'content', table: 'table', 'list-group': 'content', carousel: 'content',
  alert: 'feedback', toast: 'feedback', progress: 'feedback', placeholders: 'feedback', spinners: 'feedback',
  navbar: 'select', breadcrumb: 'select', pagination: 'select', dropdowns: 'select', 'navs-tabs': 'select', offcanvas: 'dialog', modal: 'dialog', accordion: 'content', collapse: 'content', popovers: 'dialog', tooltips: 'feedback', scrollspy: 'content',
}

const apply = process.argv.includes('--apply')
const payload = await getPayload({config})
try {
  const categories = new Map<string, number>()
  for (const [index, group] of catalogueGroups.entries()) {
    const existing = (await payload.find({collection: 'catalogue-categories', where: {key: {equals: group.id}}, limit: 1, depth: 0})).docs[0]
    const data = {key: group.id, title: group.title, hint: group.hint, order: index + 1}
    const doc = existing ? (apply ? await payload.update({collection: 'catalogue-categories', id: existing.id, data}) : existing) : (apply ? await payload.create({collection: 'catalogue-categories', data}) : {id: index + 1})
    categories.set(group.id, doc.id)
  }
  const changes: {slug: string; group: string; description: string}[] = []
  for (const [systemSlug, fallbackGroup] of [['shadcn', undefined], ['bootstrap', 'other']] as const) {
    const system = (await payload.find({collection: 'design-systems', where: {slug: {equals: systemSlug}}, limit: 1, depth: 0})).docs[0]
    assert(system, `System ${systemSlug} fehlt`)
    const pages = (await payload.find({collection: 'pages', where: {and: [{designSystem: {equals: system.id}}, {pageType: {equals: 'component'}}]}, pagination: false, depth: 0, draft: true, sort: 'slug'})).docs as any[]
    for (const page of pages) {
      const component = page.component ?? page.slug.replace(new RegExp('^' + systemSlug + '-'), '')
      const meta = systemSlug === 'shadcn'
        ? catalogueMeta({slug: component, path: '/systems/shadcn/components/' + component, summary: page.summary ?? undefined})
        : {group: (bootstrapGroups[component] ?? fallbackGroup) as string, description: page.summary ?? '', keywords: component, shape: bootstrapShapes[component] ?? 'content'}
      const group = meta.group === 'other' ? 'other' : meta.group
      const category = categories.get(group) ?? categories.get('other')
      if (!category) continue
      const data = {category, description: meta.description ?? page.summary ?? '', keywords: meta.keywords ?? '', shape: meta.shape ?? 'content'}
      const current = page.catalogue ?? {}
      const same = current.category === category && current.description === data.description && current.keywords === data.keywords && current.shape === data.shape
      if (same) continue
      changes.push({slug: page.slug, group, description: data.description.slice(0, 80)})
      if (apply) await payload.update({collection: 'pages', id: page.id, data: {catalogue: data as any}, draft: false, overrideAccess: true})
    }
  }
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', categories: [...categories.entries()], changes: changes.length, sample: changes.slice(0, 8)}, null, 2))
} finally {
  await payload.destroy()
}
process.exit(0)
