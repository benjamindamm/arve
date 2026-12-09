/** Preview by default; writes draft versions only, never publishes. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {getPayload} from 'payload'
import config from '../src/payload.config'
import {validatePageStructure} from '../src/docs/page-structure-validation'
import {pageStructures} from '../src/docs/page-structure'

const files = ['components', 'patterns', 'layouts', 'foundations', 'overviews'].map(group => `scripts/content/bootstrap-rework-${group}-output.json`)
const inputs = ['components', 'patterns', 'layouts', 'foundations', 'overviews'].map(group => `scripts/content/bootstrap-rework-${group}-input.json`)
const skillFor: Record<string, string> = {
  'bootstrap-abstaende': 'arve-spacing-handbook',
  'bootstrap-bewegung': 'arve-animation-handbook',
  'bootstrap-farben': 'arve-color-handbook',
  'bootstrap-form-und-ebenen': 'arve-shape-layers-handbook',
  'bootstrap-icons': 'arve-icons-handbook',
  'bootstrap-interaktion': 'arve-interaction-handbook',
  'bootstrap-typografie': 'arve-typography-handbook',
}
const payload = await getPayload({config})
const apply = process.argv.includes('--apply')
try {
  const expected: {slug: string; pageType: string}[] = []
  for (const file of inputs) {
    const input = JSON.parse(await readFile(file, 'utf8'))
    for (const page of input.pages) expected.push({slug: page.slug, pageType: page.pageType})
  }
  const seen = new Set<string>()
  const pageTypeBySlug = new Map(expected.map(page => [page.slug, page.pageType]))
  const updates: {slug: string; pageType: string; sections: number}[] = []
  for (const file of files) {
    const output = JSON.parse(await readFile(file, 'utf8'))
    for (const page of output.pages ?? []) {
      const pageType = pageTypeBySlug.get(page.slug)
      assert(pageType, 'Unknown slug in output: ' + page.slug)
      assert(!seen.has(page.slug), 'Duplicate page in output: ' + page.slug)
      seen.add(page.slug)
      const raw = page.template ?? {}
      const groupType = Object.keys(raw).find(key => key !== 'notes' && raw[key] && typeof raw[key] === 'object')
      assert(groupType, 'Missing template group for ' + page.slug)
      const template: any = {}
      for (const structure of pageStructures) template[structure.key] = Object.fromEntries(structure.sections.map(section => [section.key, groupType === structure.key ? (raw[structure.key]?.[section.key] ?? '') : '']))
      template.notes = raw.notes ?? ''
      const text = JSON.stringify(template)
      assert(!/shadcn/i.test(text), 'shadcn reference in ' + page.slug)
      assert(!/\/systems\//.test(text), 'System path in ' + page.slug)
      const review = validatePageStructure({pageType: groupType, template})
      assert.deepEqual(review.errors, [], page.slug + ': ' + review.errors.join(' '))
      const sections = Object.values(template[groupType] as Record<string, unknown>).filter(value => typeof value === 'string' && value.trim()).length
      updates.push({slug: page.slug, pageType: groupType, sections})
      if (!apply) continue
      const current = (await payload.find({collection: 'pages', where: {slug: {equals: page.slug}}, limit: 1, depth: 0, draft: true})).docs[0] as any
      assert(current, 'Page not found: ' + page.slug)
      const data: any = {template, ...(groupType !== pageType ? {pageType: groupType} : {}), content: (current.content ?? []).filter((block: any) => block.blockType !== 'text')}
      const skill = skillFor[page.slug]
      if (skill) { data.authoringSkillMode = 'override'; data.authoringSkill = skill }
      await payload.update({collection: 'pages', id: current.id, draft: true, data})
    }
  }
  assert.equal(seen.size, expected.length, 'Output does not cover every page')
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', pages: updates.length, empty: updates.filter(update => update.sections === 0).map(update => update.slug), updates}, null, 1))
} finally {
  await payload.destroy()
}
process.exit(0)
