/** Pilot migration: map existing component blocks into canonical template fields. */
import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import config from '../src/payload.config'

const mappings: Record<string, Record<string, string>> = {
  'shadcn-button': {usage: 'usage', example: 'example', anatomy: 'anatomy', variants: 'variants', states: 'states', labels: 'labels', keyboard: 'keyboard', semantics: 'semantics', sources: 'sources'},
  'bootstrap-button': {usage: 'usage', example: 'example', variants: 'variants', states: 'states', labels: 'labels'},
}

function textOf(node: any): string {
  if (!node || typeof node !== 'object') return ''
  if (node.type === 'text') return node.text ?? ''
  const children = Array.isArray(node.children) ? node.children : []
  if (node.type === 'listitem') return '- ' + children.map(textOf).join('')
  if (node.type === 'list') return children.map(textOf).join('\n') + '\n\n'
  if (node.type === 'heading') return children.map(textOf).join('') + '\n\n'
  return children.map(textOf).join('') + '\n\n'
}
function blockText(block: any) {
  return textOf(block?.body?.root).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
}

const payload = await getPayload({config})
const apply = process.argv.includes('--apply')
try {
  const changes: {slug: string; fields: Record<string, string>}[] = []
  for (const [slug, mapping] of Object.entries(mappings)) {
    const page = (await payload.find({collection: 'pages', where: {slug: {equals: slug}}, limit: 1, depth: 0, draft: true})).docs[0] as any
    assert(page, `Seite ${slug} fehlt`)
    const fields: Record<string, string> = {}
    for (const block of page.content ?? []) {
      const target = mapping[block.blockName]
      if (!target) continue
      const text = blockText(block)
      if (text) fields[target] = text
    }
    changes.push({slug, fields})
  }
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', changes}, null, 2))
  if (!apply) process.exit(0)
  const transactionID = await payload.db.beginTransaction()
  assert(transactionID, 'Transaktion erforderlich')
  const req = {transactionID}
  try {
    for (const change of changes) {
      const page = (await payload.find({collection: 'pages', where: {slug: {equals: change.slug}}, limit: 1, depth: 0, draft: true, req})).docs[0] as any
      await payload.update({collection: 'pages', id: page.id, data: {template: {...page.template, component: {...page.template?.component, ...change.fields}}}, draft: false, overrideAccess: true, req})
    }
    await payload.db.commitTransaction(transactionID)
    console.log(JSON.stringify({applied: changes.length}))
  } catch (error) {
    await payload.db.rollbackTransaction(transactionID)
    throw error
  }
} finally {
  await payload.destroy()
}
process.exit(0)
