/** Reference content for the second design system. Preview by default; never overwrites differing content without --update. */
import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import {postgresAdapter} from '@payloadcms/db-postgres'
import config from '../src/payload.config'
import {markdownToLexical} from './content/markdown-lexical'
import {bootstrapFoundations} from './content/bootstrap-foundations'
import {bootstrapComponents} from './content/bootstrap-components'
import {bootstrapHubs, bootstrapOverview, bootstrapPatterns} from './content/bootstrap-patterns'
import {bootstrapComponentsExtra} from './content/bootstrap-components-extra'
import type {ContentPage} from './content/page-content'

const system = {
  name: 'Bootstrap',
  slug: 'bootstrap',
  description: 'Zweite Referenz ohne UI Contracts: Bootstrap 5.3.9 mit gebündelten Beispielen.',
  theme: 'blue' as const,
  componentRelease: {
    version: '5.3.9',
    libraries: [{library: 'Bootstrap', platform: 'Web · CSS + Vanilla JS', version: '5.3.9'}],
  },
}
const packageId = 'dev.arve.bootstrap-examples'
const packageVersion = '1.0.0'

const pages: ContentPage[] = [bootstrapOverview, ...bootstrapFoundations, ...bootstrapHubs, ...bootstrapComponents, ...bootstrapComponentsExtra, ...bootstrapPatterns]
const parentOf = (page: ContentPage) => {
  if (page.slug === bootstrapOverview.slug) return undefined
  if (bootstrapHubs.some(hub => hub.slug === page.slug)) return bootstrapOverview.slug
  if (page.pageType === 'component') return 'bootstrap-komponenten'
  if (page.pageType === 'pattern') return 'bootstrap-patterns'
  if (page.pageType === 'layout') return 'bootstrap-layouts'
  return bootstrapOverview.slug
}
const orderOf = (page: ContentPage) => {
  const groups = [bootstrapOverview, ...bootstrapHubs, ...bootstrapFoundations, ...bootstrapComponents, ...bootstrapComponentsExtra, ...bootstrapPatterns]
  return groups.indexOf(page) + 1
}

function content(page: ContentPage) {
  const blocks: any[] = page.blocks.map(block => ({blockType: 'text', blockName: block.name, body: markdownToLexical(block.md)}))
  if (page.example) {
    blocks.push({
      blockType: 'extensionExample',
      packageId,
      packageVersion,
      entryId: page.example,
      propsSchemaVersion: 1,
      props: {},
      alternativeTitle: 'Bootstrap-Beispiel',
      alternativeText: `Beispiel für ${page.title}. Die Textalternative beschreibt die gezeigte Komponente, wenn die Beispielorigin nicht erreichbar ist.`,
    })
  }
  return blocks
}

const clean = (value: any): any => Array.isArray(value)
  ? value.map(clean)
  : value && typeof value === 'object'
    ? Object.fromEntries(Object.entries(value).filter(([key]) => !['id', 'blockId', 'createdAt', 'updatedAt'].includes(key)).map(([key, item]) => [key, clean(item)]).filter(([, item]) => item != null))
    : value

function pageData(page: ContentPage) {
  return {
    title: page.title,
    system: system.slug,
    pageType: page.pageType,
    slug: page.slug,
    summary: page.summary,
    order: orderOf(page),
    editorialStatus: 'checked' as const,
    ...(page.synonyms?.length ? {searchMetadata: {synonyms: page.synonyms}} : {}),
    ...(page.component ? {component: page.component} : {}),
    content: content(page),
    _status: 'published' as const,
  }
}

const c = await config
c.db = {...postgresAdapter({pool: {connectionString: process.env.DATABASE_URI}, push: false}), allowIDOnCreate: false, name: 'postgres'}
const payload = await getPayload({config: c})
const apply = process.argv.includes('--apply')
const update = process.argv.includes('--update')
try {
  const existing = (await payload.find({collection: 'design-systems', where: {slug: {equals: system.slug}}, limit: 1, depth: 0})).docs[0]
  const report: any = {mode: apply ? 'apply' : 'preview', system: existing ? 'unchanged' : 'create', pages: {create: 0, unchanged: 0, update: 0, conflict: 0}}
  const ids = new Map<string, number>()
  const missing: ContentPage[] = []
  const changed: ContentPage[] = []
  for (const page of pages) {
    const current = (await payload.find({collection: 'pages', where: {slug: {equals: page.slug}}, limit: 1, depth: 0, draft: true})).docs[0]
    if (!current) { missing.push(page); report.pages.create++; continue }
    if (current.designSystem !== existing?.id) throw new Error(`Slug ${page.slug} belongs to another system`)
    ids.set(page.slug, current.id)
    const wanted = clean(pageData(page))
    if (JSON.stringify(clean(current.content)) === JSON.stringify(wanted.content) && JSON.stringify(clean(current.searchMetadata ?? {})) === JSON.stringify(wanted.searchMetadata ?? {})) report.pages.unchanged++
    else if (update) { changed.push(page); report.pages.update++ }
    else report.pages.conflict++
  }
  if (report.pages.conflict) throw new Error(`${report.pages.conflict} pages differ; inspect or use --update explicitly.`)
  console.log(JSON.stringify({...report, slugs: pages.map(page => page.slug)}, null, 1))
  if (!apply) process.exit(0)

  const transactionID = await payload.db.beginTransaction()
  assert(transactionID, 'Transactions required')
  const req = {transactionID}
  try {
    let systemID = existing?.id
    if (!systemID) systemID = (await payload.create({collection: 'design-systems', data: {name: system.name, slug: system.slug, description: system.description, theme: system.theme, componentRelease: system.componentRelease}, req})).id
    else await payload.update({collection: 'design-systems', id: systemID, data: {componentRelease: system.componentRelease}, req})
    for (const page of missing) {
      const created = await payload.create({collection: 'pages', data: {...pageData(page), designSystem: systemID}, draft: false, req})
      ids.set(page.slug, created.id)
    }
    for (const page of changed) { const id = ids.get(page.slug); assert(id, 'Missing page ' + page.slug); await payload.update({collection: 'pages', id, data: {...pageData(page), designSystem: systemID}, draft: false, req}) }
    for (const page of pages) {
      const parent = parentOf(page)
      if (!parent) continue
      const parentID = ids.get(parent)
      assert(parentID, `Missing parent ${parent}`)
      const id = ids.get(page.slug)
      assert(id, `Missing page ${page.slug}`)
      await payload.update({collection: 'pages', id, data: {parent: parentID}, req})
    }
    const home = ids.get(bootstrapOverview.slug)
    assert(home, 'Overview page required')
    await payload.update({collection: 'design-systems', id: systemID, data: {home}, req})
    await payload.db.commitTransaction(transactionID)
    console.log(JSON.stringify({applied: system.slug, pages: pages.length, home: bootstrapOverview.slug}))
  } catch (error) {
    await payload.db.rollbackTransaction(transactionID)
    throw error
  }
} finally {
  await payload.destroy()
}
process.exit(0)
