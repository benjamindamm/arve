import assert from 'node:assert/strict'
import { posix } from 'node:path'
import { stringify } from 'yaml'
import { pageStructures, universalSection } from '../../src/docs/page-structure.ts'
import { resolvePageAuthoringSkill } from '../../src/docs/authoring-skill-binding.ts'
import { json, repo } from './paths.mjs'
import { overviewRole, overviewTemplates } from './overview-templates.mjs'

const legacy = json(repo + '/src/docs/layout-legacy.json')
const globals = json(repo + '/src/docs/global-guidance.json')
// One-time import of the reference. New libraries choose their drawing in
// catalogue.shape and do not need this conversion table.
const drawings = json(repo + '/storybook/systems/shadcn/migration-shapes.json')
const slug = (p) => p.slug.replace(/^shadcn-/, '')
export const yaml = (value) => stringify(value, { lineWidth: 110, aliasDuplicateObjects: false })
// A public page can still carry private fields in the CMS and nested arrays.
const fields = {
  searchMetadata: ['guidance', 'patterns', 'synonyms'],
  guidance: ['why', 'scope', 'section', 'synonyms'],
  patterns: ['synonyms', 'patternId', 'relations'],
  relations: ['why', 'scope', 'target', 'section'],
  props: ['part', 'size', 'gapRem', 'iconRem'],
  steps: ['key', 'title', 'description', 'tone', 'next', 'name', 'valueRem', 'usage'],
  modes: ['label', 'paddingRem', 'relatedRem', 'itemRem', 'topicRem'],
  items: ['topic', 'label', 'value', 'help'],
  samples: [
    'label',
    'trigger',
    'before',
    'after',
    'meaning',
    'reduced',
    'duration',
    'startX',
    'startY',
    'endX',
    'endY',
  ],
  pairs: [
    'label',
    'preview',
    'foregroundName',
    'foreground',
    'backgroundName',
    'background',
    'sample',
    'target',
    'context',
  ],
  colors: ['name', 'value'],
  regions: ['role', 'label', 'content', 'actionLabel'],
}
function select(key, value) {
  if (Array.isArray(value)) return value.map((item) => select(key, item))
  if (typeof value !== 'object' || value === null) return value
  assert(Object.hasOwn(fields, key), 'Unerwartete verschachtelte Daten in ' + key)
  return pick(
    value,
    Object.keys(value).filter((k) => fields[key].includes(k)),
  )
}
function pick(object, keys) {
  return Object.fromEntries(keys.filter((k) => object?.[k] != null).map((k) => [k, select(k, object[k])]))
}
const safe = (value) => {
  assert.match(value, /^[a-zA-Z0-9_-]+$/)
  return value
}

function hierarchy(p, pages) {
  const chain = [p]
  while (chain[0].parent) {
    const parent = pages.find((item) => item.slug === chain[0].parent)
    assert(parent && !chain.includes(parent), 'Ungültiger Seitenbaum bei ' + p.slug)
    chain.unshift(parent)
  }
  assert.equal(chain[0].structureRole, 'home')
  return chain.slice(1)
}

function paths(p, pages) {
  const parts = hierarchy(p, pages).map((item) => safe(slug(item)))
  const segments = parts.map((s, i) =>
    i && s.startsWith(parts[i - 1] + '-') ? s.slice(parts[i - 1].length + 1) : s,
  )
  const route = p.component
    ? 'components/' + safe(p.component)
    : p.pathMode === 'flat' && parts.length
      ? parts.at(-1)
      : (p.pathMode === 'chapter' ? segments.slice(-2) : segments).join('/')
  const file = ['chapter', 'subchapter', 'home'].includes(p.structureRole)
    ? [...segments, 'index'].join('/')
    : segments.join('/')
  return { file: file + '.md', path: '/systems/shadcn' + (route ? '/' + route : '') }
}

// Convert only the observed Lexical subset. Unknown markup requires an explicit decision.
function markdown(node, link) {
  const children = (separator = '') => node.children.map((n) => markdown(n, link)).join(separator)
  switch (node.type) {
    case 'root':
      return children('\n\n')
    case 'heading':
      assert.match(node.tag, /^h[2-6]$/)
      return '#'.repeat(Number(node.tag[1])) + ' ' + children()
    case 'paragraph':
      return children()
    case 'text':
      assert(!node.format, 'Unbekannte Textauszeichnung')
      return node.text.replace(/[\\`*[\]<>]/g, '\\$&')
    case 'link':
      return '[' + children() + '](' + link(node.fields.url).replaceAll(')', '%29') + ')'
    case 'list':
      assert.equal(node.tag, 'ul')
      return children('\n')
    case 'listitem':
      return '- ' + children()
    default:
      throw Error('Unbekannter Lexical-Knoten ' + node.type)
  }
}

const properties = {
  study: ['kind', 'title', 'explanation', 'source'],
  presentationCard: ['title', 'summary', 'preview', 'pageSlug'],
  workflowStudy: ['title', 'summary', 'steps', 'caption', 'source'],
  spacingScale: ['title', 'description', 'steps'],
  spacingRelations: ['revision', 'title', 'description', 'referencePx', 'modes', 'items'],
  spacingInset: ['revision', 'title', 'description', 'referencePx', 'outerRem', 'modes', 'items'],
  layoutSpecimen: [
    'title',
    'description',
    'arrangement',
    'containerMaxRem',
    'gapRem',
    'showNarrow',
    'columns',
    'regions',
    'behavior',
    'source',
  ],
  colorPalette: ['title', 'description', 'colors', 'source'],
  contrastComparison: ['title', 'description', 'initiallyVisible', 'pairs', 'source'],
  motionRoles: ['revision', 'title', 'alternativeText', 'samples'],
  motionDuration: [
    'revision',
    'title',
    'alternativeText',
    'slowFactor',
    'startX',
    'startY',
    'endX',
    'endY',
    'samples',
  ],
  motionCurves: ['revision', 'title', 'alternativeText', 'slowFactor', 'duration', 'samples'],
  extensionExample: [
    'packageId',
    'packageVersion',
    'entryId',
    'propsSchemaVersion',
    'props',
    'component',
    'alternativeTitle',
    'alternativeText',
  ],
  externalEmbed: ['title', 'height', 'alternativeText'],
}

function specimen(block) {
  const type = block.blockType
  assert(Object.hasOwn(properties, type), 'Unbekannter Block ' + type)
  const data = { type, ...pick(block, properties[type]) }
  if (type === 'externalEmbed') {
    const file = posix.basename(new URL(block.url).pathname)
    assert.match(file, /^(formen|flaechen|grenzen)\.html$/)
    data.asset = 'formen/' + file
  }
  return data
}

function home(template, pages, links) {
  // The former home renderer supplied the two group names. Preserve the slots
  // explicitly so translating or editing a heading never changes its layout.
  const fallback = { foundations: 'Gestaltungsgrundlagen', collaboration: 'Qualität und Zusammenarbeit' }
  const sections = [template.intro, '<!-- text: home-tasks -->', '## ' + template.startTitle]
  for (const key of ['page', 'flow', 'components', 'foundations', 'collaboration', 'example']) {
    const task = template[key]
    if (key === 'foundations')
      sections.push('<!-- text: home-references -->', '## ' + template.referenceTitle)
    sections.push('<!-- text: home-' + key + ' -->')
    const title = task.title || fallback[key]
    if (title) sections.push('### ' + title)
    if (task.description) sections.push(task.description)
    sections.push(
      [task.primary, task.secondary]
        .filter(Boolean)
        .map((id) => {
          const target = pages.find((p) => p.slug === id)
          assert(target, 'Fehlendes Ziel ' + id)
          return '- [' + target.title + '](' + links(target.path) + ')'
        })
        .join('\n'),
    )
  }
  return sections
}

function document(page, pages, aliases, implementations) {
  const { pageType: type, content, template, file } = page
  const structure = pageStructures.find((s) => s.key === type)
  assert(structure, 'Unbekannter Seitentyp ' + type)
  const skill = resolvePageAuthoringSkill(page, pages)
  const metadata = {
    id: page.slug,
    title: page.homeTemplate?.heading || page.title,
    type,
    role: page.structureRole,
    ...pick(page, [
      'parent',
      'order',
      'chapterRole',
      'pathMode',
      'summary',
      'component',
      'authoringSkillMode',
      'authoringSkill',
      'searchMetadata',
    ]),
    skill: skill.skill,
    skillSource: skill.source,
    path: page.path,
  }
  if (page.presentation?.key) metadata.presentation = pick(page.presentation, ['key', 'version'])
  else if (overviewRole(metadata)) metadata.presentation = overviewTemplates[overviewRole(metadata)]
  if (page.catalogue?.category) {
    metadata.catalogue = pick(page.catalogue, ['category', 'description', 'shape', 'keywords'])
    if (Object.hasOwn(drawings, page.component)) metadata.catalogue.shape = drawings[page.component]
  }
  if (page.contract?.revision) metadata.contract = pick(page.contract, ['component', 'revision', 'library'])
  if (page.externalLinks?.length)
    metadata.sources = page.externalLinks.map((l) => pick(l, ['label', 'url', 'type']))
  if (implementations.length)
    metadata.implementations = implementations.map((i) => ({
      ...pick(i, ['name', 'platform', 'releaseStatus', 'packageName', 'contexts']),
      contract: pick(i.contract, ['revision', 'component', 'library']),
      verification: pick(i.verification, ['scope', 'evidence']),
    }))

  const links = (url) => {
    if (url.startsWith('/handbuch/')) return 'https://benjamindamm.github.io/arve' + url
    if (url.startsWith('/handbook/icons/lucide/')) return url
    if (url.startsWith('#') || /^https?:\/\//.test(url)) return url
    const [route, hash] = url.split('#')
    const path = aliases[route] ?? route
    const target = pages.find((p) => p.path === path)
    assert(target, file + ': unbekannte URL ' + route)
    return posix.relative(posix.dirname(file), target.file) + (hash ? '#' + hash : '')
  }
  const body = [],
    blocks = {},
    used = new Set(),
    excluded = []
  const add = (block) => {
    assert(!used.has(block))
    used.add(block)
    const label =
      block.blockType === 'presentationCard'
        ? 'card-' + block.preview
        : block.blockType === 'study'
          ? 'study-' + block.kind
          : block.blockType === 'externalEmbed'
            ? posix.basename(block.url, '.html')
            : block.blockType === 'text'
              ? 'scope'
              : block.blockType
    const name = safe(block.blockName || label)
    if (block.blockType === 'text') {
      body.push('<!-- text: ' + name + ' -->', markdown(block.body.root, links))
      return
    }
    assert(!Object.hasOwn(blocks, name), 'Doppelter Block ' + name)
    blocks[name] = specimen(block)
    body.push('<!-- block: ' + name + ' -->')
  }

  if (page.structureRole === 'home') body.push(...home(page.homeTemplate, pages, links))
  for (const section of [...structure.sections, universalSection]) {
    const text = section === universalSection ? template?.notes : template?.[type]?.[section.key]
    if (!text?.trim()) continue
    body.push('<!-- section: ' + section.key + ' -->', '## ' + section.label, text.trim())
    for (const block of content.filter((b) => b.sectionKey === section.key)) add(block)
  }
  for (const block of content.filter((b) => !used.has(b))) {
    if (type === 'component' && block.blockType === 'text') {
      assert(template.component[block.blockName], 'Unerwarteter Alttext ' + page.slug + ' ' + block.blockName)
      excluded.push(block.blockName)
    } else if (block.blockName === 'layout-guide') {
      // As in LayoutGuide these mark the presentation, not a visible section.
      assert.equal(block.blockType, 'text')
      excluded.push(block.blockName)
    } else add(block)
  }
  assert.equal(used.size + excluded.length, content.length)
  const source = '---\n' + yaml(metadata) + '---\n\n' + body.join('\n\n').trim() + '\n'
  return { source, blocks, excluded }
}

export function convert(snapshot) {
  const system = snapshot.systems.find((s) => s.system.slug === 'shadcn')
  assert(system)
  const published = system.pages.filter((p) => p._status === 'published' && p.system === system.system.slug)
  const root = '/systems/shadcn/'
  const aliases = {}
  for (const [key, value] of Object.entries(legacy.hrefs)) {
    if (key !== value) aliases[root + key] = root + value
  }
  const pages = [],
    redirects = []
  for (const p of published) {
    const { file, path } = paths(p, published)
    if (p.content[0]?.blockName === 'layout-redirect') {
      assert(
        p.content.length === 1 && p.content[0].blockType === 'text',
        p.slug + ': unerwartete Weiterleitungsdaten',
      )
      assert(aliases[path], 'Fehlende Weiterleitung für ' + path)
      redirects.push(p.slug)
      continue
    }
    assert(!pages.some((q) => q.file === file || q.path === path || q.slug === p.slug))
    pages.push({ ...p, id: p.slug, file, path })
  }
  const outputs = new Map()
  const report = []
  for (const p of pages) {
    const implementations = system.implementations.filter(
      (i) => i.componentPage === p.slug && i._status === 'published',
    )
    let converted
    try {
      converted = document(p, pages, aliases, implementations)
    } catch (error) {
      throw Error(p.slug + ': ' + error.message, { cause: error })
    }
    const { source, blocks, excluded } = converted
    outputs.set(p.file, source)
    if (Object.keys(blocks).length) outputs.set(p.file.replace(/\.md$/, '.yaml'), yaml(blocks))
    report.push({ id: p.slug, file: p.file, total: p.content.length, excluded })
  }
  outputs.set(
    'navigation.yaml',
    yaml({
      aliases,
      // Public task links from src/docs/component-next-steps-data.ts live outside Lexical.
      nextSteps: {
        default: { page: 'shadcn-patterns', label: 'Patterns für die eigene Aufgabe ansehen' },
        button: { page: 'shadcn-formulare-validierung', label: 'Aktionen im Formular gestalten' },
        input: { page: 'shadcn-formulare-validierung', label: 'Eingaben im Formular gestalten' },
        field: { page: 'shadcn-formulare-validierung', label: 'Felder und Validierung gestalten' },
        label: { page: 'shadcn-formulare-validierung', label: 'Felder und Validierung gestalten' },
        select: { page: 'shadcn-suchen-filtern', label: 'Auswahl als Filter gestalten' },
        'native-select': { page: 'shadcn-suchen-filtern', label: 'Auswahl als Filter gestalten' },
        'data-table': { page: 'shadcn-suchen-filtern', label: 'Ergebnislisten gestalten' },
        table: { page: 'shadcn-suchen-filtern', label: 'Ergebnislisten gestalten' },
      },
      guidance: system.system.guidance.map((id) => {
        const entry = globals.entries.find((g) => g.id === id && g.pageScope === 'global')
        assert(entry, 'Unbekannter globaler Leitfaden ' + id)
        return {
          id,
          title: entry.title,
          url: 'https://benjamindamm.github.io/arve/handbuch/wissen/' + entry.slug,
        }
      }),
      categories: snapshot.catalogueCategories
        .filter((c) => pages.some((p) => p.catalogue?.category === c.key))
        .map((c) => pick(c, ['key', 'title', 'hint', 'order'])),
    }),
  )
  return { outputs, report, redirects }
}
