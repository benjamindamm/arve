import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { renderHandbook } from './render-handbook.mjs'
import { stringify } from 'yaml'
import { frontmatter, parse, parseHandbook, readHandbook } from '../scripts/content.mjs'
import { repo, root } from '../scripts/paths.mjs'
import { createBook, scaffold } from '../studio/server/book.mjs'

const binding = { key: 'arve.foundations-overview', version: '1.0.0' }
const file = 'foundation/index.md'
const previews = ['palette', 'typography', 'spacing', 'shape', 'icons', 'motion', 'themes', 'interaction']
const purpose = '<!-- section: purpose -->\n\n## Zweck und Einstieg\n\nEine Aufgabe wählen.'
const markdown = (header, body) => Buffer.from('---\n' + stringify(header) + '---\n\n' + body + '\n')
const metadata = (files, name) => parse(frontmatter.exec(files.get(name).toString())[1])

function source({ intro = purpose, cards = previews, count = 8, presentation = binding } = {}) {
  const files = scaffold('atlas', 'Atlas')
  const chapter = metadata(files, file)
  const blocks = {}
  for (let i = 0; i < count; i++) {
    const id = 'thema-' + i
    files.set(
      'foundation/' + id + '.md',
      markdown(
        {
          id,
          title: 'Seite ' + i,
          type: 'foundation',
          role: 'page',
          parent: chapter.id,
          order: count - i,
          path: chapter.path + '/' + id,
          skill: null,
          skillSource: 'none',
        },
        'Thema ' + i,
      ),
    )
  }
  const names = cards.map((preview, i) => {
    const name = 'slot-' + i
    blocks[name] = {
      type: 'presentationCard',
      title: 'Titel ' + preview,
      preview,
      summary: 'Eigener Text ' + preview,
      pageSlug: 'thema-' + previews.indexOf(preview),
    }
    return '<!-- block: ' + name + ' -->'
  })
  files.set(
    file,
    markdown({ ...chapter, title: 'Orientierung', presentation }, [intro, ...names].join('\n\n')),
  )
  if (cards.length) files.set('foundation/index.yaml', Buffer.from(stringify(blocks)))
  return files
}

function render(book) {
  const data = book.pages.find((p) => p.chapterRole === 'foundation')
  return renderHandbook(book, data)
}

function checkTopics(html, links) {
  const kinds = [...html.matchAll(/class="fo-preview fo-preview-([a-z]+)"/g)].map((m) => m[1])
  assert.deepEqual(kinds, ['colors', ...previews.slice(1)])
  assert.equal(html.match(/class="fo-card"/g)?.length, 8)
  assert.equal(html.match(/<a [^>]*class="fo-card"/g)?.length ?? 0, links)
  const cardArrows = html.match(/<h2>[^<]+<span aria-hidden="true">→<\/span><\/h2>/g)
  assert.equal(cardArrows?.length ?? 0, links)
  const linksBelow = html.match(/<ul class="directory">([\s\S]*?)<\/ul>/)?.[1] ?? ''
  assert.equal(linksBelow.match(/class="entry-arrow"/g)?.length ?? 0, linksBelow.match(/<a /g)?.length ?? 0)
}

test('the grid has its own place even when it is the only content', () => {
  for (const intro of [purpose, '', '<!-- text: scope -->\n\n## Geltungsbereich']) {
    const html = render(parseHandbook(source({ intro, cards: previews.toReversed() })))
    checkTopics(html, 8)
    assert.doesNotMatch(html, /class="directory"/)
    assert.ok(html.indexOf('Titel palette') < html.indexOf('Titel interaction'))
    assert.ok(html.indexOf('fo-grid') < html.indexOf('Quelle und Stand'))
    if (intro.includes('scope')) assert.ok(html.indexOf('fo-grid') < html.indexOf('Geltungsbereich'))
  }
})

test('the fixed template also works with just the front matter, without relaxing other pages', () => {
  const files = source({ intro: '', cards: [], count: 0 })
  const html = render(parseHandbook(files))
  checkTopics(html, 0)
  assert.doesNotMatch(html, /<section|Zweck und Einstieg|In diesem Kapitel/)
  files.set('index.md', markdown(metadata(files, 'index.md'), ''))
  assert.throws(() => parseHandbook(files), /index.md.*fehlender Text/)
})

test('children alone never pick cards or targets, including an extra page', () => {
  const unassigned = render(parseHandbook(source({ cards: [] })))
  checkTopics(unassigned, 0)
  assert.equal(unassigned.match(/<strong>Seite \d<\/strong>/g)?.length, 8)
  for (const cards of [[], ['icons'], previews]) {
    const html = render(parseHandbook(source({ cards, count: 9 })))
    checkTopics(html, cards.length)
    assert.equal(html.match(/<strong>Seite \d<\/strong>/g)?.length, 9 - cards.length)
    assert.match(html, /In diesem Kapitel/)
    assert.match(html, /Seite 8/)
    if (cards.length) {
      assert.match(html, /Eigener Text icons/)
      assert.match(html, /href="[^"]*seite-4--handbuch"[^>]*class="fo-card"/)
      assert.doesNotMatch(html, />Seite 4</)
    }
  }
})

test('both new profiles bind the same template without manufacturing targets', () => {
  for (const profile of ['empty', 'starter']) {
    const book = createBook(scaffold('atlas', 'Atlas', profile), { id: 'atlas' })
    assert.deepEqual(book.byId.get('atlas-foundation').presentation, { ...binding, order: 'navigation' })
    assert.equal(book.issues.size, 0)
    const html = render(book)
    checkTopics(html, 0)
    assert.doesNotMatch(html, /<a [^>]*class="fo-card"|shadcn/i)
  }
})

test('the order of the source cannot move the introduction, scope, task or example', () => {
  const intro = [
    '<!-- text: overview-example -->\n\nDas Beispiel',
    '<!-- text: overview-task -->\n\nDie Aufgabe',
    '<!-- text: scope -->\n\nDer Geltungsbereich',
    purpose,
  ].join('\n\n')
  const html = render(parseHandbook(source({ intro, count: 9 })))
  const order = [
    'Zweck und Einstieg',
    'fo-grid',
    'Der Geltungsbereich',
    'Die Aufgabe',
    'Das Beispiel',
    'In diesem Kapitel',
    'Quelle und Stand',
  ]
  let last = -1
  for (const name of order) {
    assert.ok(html.indexOf(name) > last, name)
    last = html.indexOf(name)
  }
})

test('a legacy source stays readable without silently passing the Studio check', (t) => {
  const files = source({ cards: [], count: 0, presentation: null })
  const before = files.get(file).toString()
  const warn = t.mock.method(console, 'warn', () => {})
  checkTopics(render(parseHandbook(files)), 0)
  assert.match(warn.mock.calls[0].arguments[0], /foundation\/index.md.*Vorlagenbindung/)
  const book = createBook(files, { id: 'atlas' })
  checkTopics(render(book), 0)
  assert.match(book.issues.get('atlas-foundation')[0], /foundation\/index.md.*Vorlagenbindung/)
  assert.equal(files.get(file).toString(), before)
})

test('misplaced templates and unknown versions identify the source before approval', () => {
  for (const presentation of [
    { ...binding, version: '9.9.9' },
    { ...binding, key: 'arve.color-page' },
    { ...binding, key: 'unknown' },
  ]) {
    const files = source({ presentation })
    const message = /foundation\/index.md.*arve\.foundations-overview@1\.0\.0/
    assert.throws(() => parseHandbook(files), message)
    assert.match(createBook(files, { id: 'atlas' }).issues.get('atlas-foundation')[0], message)
  }
  const files = scaffold('atlas', 'Atlas')
  const path = 'pattern/index.md'
  files.set(path, markdown({ ...metadata(files, path), presentation: binding }, 'Text'))
  assert.throws(() => parseHandbook(files), /pattern\/index.md.*Grundlagenkapitel/)
  assert.match(createBook(files, { id: 'atlas' }).issues.get('atlas-pattern')[0], /pattern\/index.md/)
})

test('missing destinations are inert and explicitly broken references are reported', () => {
  const files = source({ count: 7 })
  assert.throws(() => parseHandbook(files), /foundation\/index.md.*thema-7/)
  const book = createBook(files, { id: 'atlas' })
  assert.match(book.issues.get('atlas-foundation')[0], /foundation\/index.md.*thema-7/)
  checkTopics(render(book), 7)
  const path = 'foundation/index.yaml'
  const cards = parse(files.get(path).toString())
  delete cards['slot-7'].pageSlug
  delete cards['slot-7'].summary
  files.set(path, Buffer.from(stringify(cards)))
  const html = render(parseHandbook(files))
  checkTopics(html, 7)
  assert.match(html, /<div [^>]*class="fo-card"><div class="fo-preview fo-preview-interaction"/)
  assert.match(html, /Titel interaction<\/h2><p>Bedienung/)
  assert.equal(createBook(files, { id: 'atlas' }).issues.size, 0)
})

test('a repeated or unknown topic cannot silently take another place', () => {
  assert.throws(() => parseHandbook(source({ cards: ['motion', 'motion'] })), /doppelt belegt/)
  assert.throws(() => parseHandbook(source({ cards: ['invalid'] })), /Unbekannte Themenvorschau/)
})

test('the source contract examples resolve to the documented slot and the Animation page', () => {
  const doc = readFileSync(join(root, 'studio/format.md'), 'utf8')
    .split('## Grundlagenübersicht\n')[1]
    .split('\n## ')[0]
  const [header, blocks] = [...doc.matchAll(/```yaml\n([\s\S]*?)```/g)].map((m) => parse(m[1]))
  const { pages } = readHandbook()
  const page = pages.find((p) => p.chapterRole === 'foundation')
  assert.deepEqual(header.presentation, page.presentation)
  const motion = blocks['card-motion']
  assert.deepEqual(motion, page.sections.find((s) => s.name === 'card-motion').data)
  assert.equal(pages.find((p) => p.id === motion.pageSlug).title, 'Animation')
  const docs = readFileSync(join(repo, 'docs/contracts/page-presentations.md'), 'utf8')
  const slots = [...docs.matchAll(/^\| \d+ \| (.+?) \| `(\w+)` \|$/gm)].map((m) => m.slice(1))
  assert.deepEqual(
    slots,
    page.sections
      .filter((s) => s.data?.type === 'presentationCard')
      .map(({ data }) => [data.title, data.preview]),
  )
})

test('theme comparisons use the supplied system values and work with a single theme', () => {
  const files = scaffold('fjord', 'Fjord', 'starter')
  const name = 'foundation/start.md'
  files.set(name, markdown(metadata(files, name), '<!-- block: beispiel -->'))
  const theme = { name: 'Sand', surface: '#FFFFEE', text: '#444433' }
  const build = () => {
    files.set('foundation/start.yaml', Buffer.from(stringify({
      beispiel: { type: 'themeComparison', themes: [theme] },
    })))
    const book = parseHandbook(files)
    return renderHandbook(book, book.pages.find(p => p.file === name))
  }
  const html = build()
  assert.match(html, /Sand/)
  assert.match(html, /#FFFFEE/)
  assert.doesNotMatch(html, /Monatsbericht|Merken|Graustufen|#23483C/)
  theme.text = '#FFFFEE'
  assert.match(build(), /zu gering/)
  theme.text = 'invalid'
  assert.throws(build, /Hexwert/)
})

test('theme specimens move to the appropriate topics and use the same source data in both modes', () => {
  const book = readHandbook()
  const page = slug => book.pages.find(p => p.id === 'shadcn-' + slug)
  const html = renderHandbook(book, page('themes-und-zustaende'))
  assert.equal(html.match(/data-state="selectedHover"/g)?.length, 2)
  assert.equal(html.match(/aria-pressed="false"/g)?.length, 2)
  assert.match(html, /Graustufen/)
  assert.doesNotMatch(html, /<details|zu gering|contrast-pair-card/)
  assert(page('barrierefreiheit').sections.some(s => s.name === 'sample-foundations-theme'))
  assert(page('form-und-ebenen').sections.some(s => s.name === 'sample-foundations-layers'))
})

test('type samples follow the supplied roles, families and sizes across systems', () => {
  const book = readHandbook()
  const page = book.pages.find(p => p.id === 'shadcn-typografie')
  const html = renderHandbook(book, page)
  assert.match(html, /tabular-nums/)
  assert.match(html, /proportional-nums/)
  assert.doesNotMatch(html, /Noto Naskh|Arabisch|dir="rtl"/)
  assert.doesNotMatch(html, /<details|Studie Typografie/)
  const files = scaffold('fjord', 'Fjord', 'starter')
  const name = 'foundation/start.md'
  files.set(name, markdown(metadata(files, name), '<!-- block: beispiel -->'))
  const face = {weight: 400, style: 'italic'}
  const data = {
    type: 'typeSpecimen', title: 'Buchschrift',
    families: [{name: 'serif', sample: 'Im Norden', faces: [face]}],
    scale: [{role: 'Vorspann', sample: 'In den Bergen', size: 28, height: 36, ...face}],
  }
  const build = () => {
    files.set('foundation/start.yaml', Buffer.from(stringify({beispiel: data})))
    const other = parseHandbook(files)
    return renderHandbook(other, other.pages.find(p => p.file === name))
  }
  const custom = build()
  assert.match(custom, /Vorspann/)
  assert.match(custom, /font-size:1.75rem/)
  assert.doesNotMatch(custom, /Stadtgarten|Geist Mono|tabular-nums/)
  data.fontRoot = 'fonts'
  face.file = '../extern.ttf'
  assert.throws(build, /Schriftdatei/)
})

test('color and visual states resolve the color skill independently of other foundations', () => {
  const { pages } = readHandbook()
  for (const id of ['shadcn-farben', 'shadcn-themes-und-zustaende']) {
    const page = pages.find(p => p.id === id)
    assert.equal(page.skill, 'arve-color-handbook', id)
    assert.equal(page.skillSource, 'override', id)
  }
  assert.equal(pages.find(p => p.id === 'shadcn-typografie').skill, 'arve-typography-handbook')
})
