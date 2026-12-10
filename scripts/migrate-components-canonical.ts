/** Map component blocks into canonical template fields in batches. Existing blocks stay as fallback. */
import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import config from '../src/payload.config'

const mappings: Record<string, Record<string, string>> = {
  shadcn: {usage: 'usage', example: 'example', anatomy: 'anatomy', variants: 'variants', states: 'states', labels: 'labels', keyboard: 'keyboard', semantics: 'semantics', sources: 'sources'},
  bootstrap: {usage: 'usage', example: 'example', anatomy: 'anatomy', states: 'states', accessibility: 'semantics'},
}

function textOf(node: any): string {
  if (!node || typeof node !== 'object') return ''
  if (node.type === 'text') return node.text ?? ''
  if (node.type === 'link' || node.type === 'autolink') return (node.children ?? []).map(textOf).join('')
  if (node.type === 'linebreak') return '\n'
  const children = Array.isArray(node.children) ? node.children : []
  if (node.type === 'listitem') return '- ' + children.map(textOf).join('')
  if (node.type === 'list') return children.map(textOf).join('\n') + '\n\n'
  if (node.type === 'heading') return children.map(textOf).join('') + '\n\n'
  return children.map(textOf).join('') + '\n\n'
}
const blockText = (block: any) => textOf(block?.body?.root).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()

const apply = process.argv.includes('--apply')
const limitIndex = process.argv.indexOf('--limit')
const limit = limitIndex > 0 ? Number(process.argv[limitIndex + 1]) : Infinity
const payload = await getPayload({config})
try {
  const changes: {slug: string; system: string; fields: Record<string, string>}[] = []
  const unmapped: {slug: string; blockName: string}[] = []
  for (const [systemSlug, mapping] of Object.entries(mappings)) {
    const system = (await payload.find({collection: 'design-systems', where: {slug: {equals: systemSlug}}, limit: 1, depth: 0})).docs[0]
    assert(system, `System ${systemSlug} fehlt`)
    const pages = (await payload.find({collection: 'pages', where: {and: [{designSystem: {equals: system.id}}, {pageType: {equals: 'component'}}]}, pagination: false, depth: 0, draft: true, sort: 'slug'})).docs as any[]
    for (const page of pages) {
      if (page.slug === 'shadcn-button' || page.slug === 'bootstrap-button') continue
      const fields: Record<string, string> = {}
      for (const block of page.content ?? []) {
        if (!block.blockName) continue
        const target = mapping[block.blockName]
        if (!target) {
          if (block.blockType === 'text') unmapped.push({slug: page.slug, blockName: block.blockName})
          continue
        }
        const text = blockText(block)
        if (text) fields[target] = fields[target] ? fields[target] + '\n\n' + text : text
      }
      if (Object.keys(fields).length) changes.push({slug: page.slug, system: systemSlug, fields})
    }
  }
  const selected = changes.slice(0, limit)
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', candidates: changes.length, selected: selected.length, unmapped, sample: selected.slice(0, 3)}, null, 2))
  if (!apply) process.exit(0)
  const transactionID = await payload.db.beginTransaction()
  assert(transactionID, 'Transaktion erforderlich')
  const req = {transactionID}
  try {
    for (const change of selected) {
      const page = (await payload.find({collection: 'pages', where: {slug: {equals: change.slug}}, limit: 1, depth: 0, draft: true, req})).docs[0] as any
      await payload.update({collection: 'pages', id: page.id, data: {template: {...page.template, component: {...page.template?.component, ...change.fields}}}, draft: false, overrideAccess: true, req})
    }
    await payload.db.commitTransaction(transactionID)
    console.log(JSON.stringify({applied: selected.length}))
  } catch (error) {
    await payload.db.rollbackTransaction(transactionID)
    throw error
  }
} finally {
  await payload.destroy()
}
process.exit(0)
