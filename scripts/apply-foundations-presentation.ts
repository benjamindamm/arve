import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import config from '../src/payload.config'
import {pagePath} from '../src/docs/systems'

/**
 * Pilot: bind the shadcn foundations page to arve.foundations-overview@1.0.0 and
 * derive explicit presentationCard blocks from the existing study/link pairs.
 * Dry run by default; pass --apply. Run `reference:capture` afterwards.
 */
const apply = process.argv.includes('--apply')
const previewByKind: Record<string, string> = {colors: 'palette', typography: 'typography', spacing: 'spacing', shape: 'shape', icons: 'icons', motion: 'motion', themes: 'themes', interaction: 'interaction'}

type Node = {text?: string; children?: Node[]; type?: string; fields?: {url?: string}}
const text = (node: Node): string => node.text ?? (node.children ?? []).map(text).join('')
const firstLink = (node: Node): string | undefined => {
  if (node.type === 'link' && node.fields?.url) return node.fields.url
  for (const child of node.children ?? []) { const url = firstLink(child); if (url) return url }
  return undefined
}
const paragraph = (node: Node | undefined) => node ? text(node).trim() : ''

const payload = await getPayload({config})
try {
  const system = (await payload.find({collection: 'design-systems', where: {slug: {equals: 'shadcn'}}, limit: 1, depth: 0, overrideAccess: true})).docs[0]
  assert(system, 'shadcn reference system missing')
  const pages = (await payload.find({collection: 'pages', where: {designSystem: {equals: system.id}}, limit: 500, depth: 0, draft: false, overrideAccess: true, pagination: false})).docs
  const byPath = new Map(pages.map(candidate => [pagePath(system.slug, candidate, pages), candidate.slug]))
  const page = pages.find(candidate => candidate.slug === 'shadcn-grundlagen')
  assert(page, 'foundations page missing')
  const content = structuredClone(page.content ?? []) as any[]
  const withoutCards = content.filter(block => block.blockType !== 'presentationCard')
  const cards: any[] = []
  withoutCards.forEach((block, index) => {
    if (block.blockType !== 'study' || block.kind === 'overview') return
    const next = withoutCards[index + 1]
    const href = next?.blockType === 'text' ? firstLink(next.body.root) : undefined
    const pageSlug = href ? byPath.get(href) : undefined
    if (!pageSlug) return
    const summary = next?.blockType === 'text' ? paragraph(next.body.root.children[1]) : ''
    cards.push({blockType: 'presentationCard', title: block.title, summary, preview: previewByKind[block.kind] ?? 'palette', pageSlug})
  })
  const interaction = withoutCards.find(block => block.blockType === 'text' && block.blockName === 'interaction-overview')
  if (interaction?.blockType === 'text') {
    const href = firstLink(interaction.body.root)
    const pageSlug = href ? byPath.get(href) : undefined
    if (pageSlug) cards.push({blockType: 'presentationCard', title: paragraph(interaction.body.root.children[0]), summary: paragraph(interaction.body.root.children[1]), preview: 'interaction', pageSlug})
  }
  assert.equal(cards.length, 8, 'expected eight explicit presentation cards')
  const next = {...page, presentation: {key: 'arve.foundations-overview', version: '1.0.0'}, content: [...cards, ...withoutCards]}
  if (apply) {
    await payload.update({
      collection: 'pages',
      id: page.id,
      depth: 0,
      draft: false,
      overrideAccess: true,
      data: {presentation: next.presentation, content: next.content, _status: 'published', editorialStatus: 'checked'},
    })
  }
  console.log(JSON.stringify({mode: apply ? 'applied' : 'dry-run', page: page.slug, binding: next.presentation, cards: cards.map(card => ({title: card.title, preview: card.preview, pageSlug: card.pageSlug, summary: card.summary.slice(0, 60)}))}, null, 1))
} finally {
  await payload.destroy()
}
process.exit(0)
