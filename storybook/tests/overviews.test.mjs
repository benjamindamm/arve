import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { stringify } from 'yaml'
import { frontmatter, parse, parseHandbook, readHandbook } from '../scripts/content.mjs'
import { overviewRole, overviewTemplates, templateId } from '../scripts/overview-templates.mjs'
import { repo, root } from '../scripts/paths.mjs'
import { createBook, scaffold } from '../studio/server/book.mjs'
import { exportTree } from '../studio/server/files.mjs'
import { renderHandbook } from './render-handbook.mjs'

function change(files, name, patch, map = (s) => s) {
  const original = files.get(name).toString()
  const [header, raw] = frontmatter.exec(original)
  const head = stringify({ ...parse(raw), ...patch })
  files.set(name, Buffer.from('---\n' + head + '---\n' + map(original.slice(header.length))))
}
const byFile = (book, path) => book.pages.find((p) => p.file === path)
const render = (book, path = 'index.md') => renderHandbook(book, byFile(book, path))
const keys = {
  home: 'arve.system-home',
  foundation: 'arve.foundations-overview',
  layout: 'arve.layout-overview',
  pattern: 'arve.pattern-catalog',
  guide: 'arve.guide-overview',
  component: 'arve.component-catalogue',
}

test('the reference and both new profiles explicitly bind the same six templates', () => {
  assert.deepEqual(Object.keys(overviewTemplates).sort(), Object.keys(keys).sort())
  for (const [book, count] of [
    [readHandbook(), 10],
    [parseHandbook(scaffold('fjord', 'Fjord')), 6],
    [parseHandbook(scaffold('meer', 'Meer', 'starter')), 10],
  ]) {
    const overviews = book.pages.filter(overviewRole)
    assert.equal(overviews.length, count)
    assert.deepEqual(new Set(overviews.map(overviewRole)), new Set(Object.keys(keys)))
    for (const p of overviews) {
      const role = overviewRole(p)
      assert.deepEqual(p.presentation, { key: keys[role], version: '1.0.0' }, p.file)
      assert(renderHandbook(book, p).includes('data-template="' + templateId(p.presentation) + '"'), p.file)
    }
  }
})

test('two new systems have neutral, complete starts, with and without sample content', () => {
  for (const [id, profile] of [
    ['fjord', 'empty'],
    ['meer', 'starter'],
  ]) {
    const files = scaffold(id, 'Eigenes Handbuch', profile)
    const book = createBook(files, { id })
    assert.equal(book.issues.size, 0)
    const html = render(book)
    assert.equal(html.match(/data-icon=/g)?.length, profile === 'starter' ? 11 : 5)
    assert.equal(html.match(/class="home-topics"/g)?.length, 1)
    assert.doesNotMatch(html, /shadcn|Projektpilot|Datenvisualisierung/i)
    assert.match(files.get('navigation.yaml').toString(), /Agenten.*Vorlage/i)
    assert.equal(html.includes('class="home-tasks"'), profile === 'starter')
    for (const file of ['component/index.md', 'pattern/index.md']) {
      const chapter = render(book, file)
      assert.doesNotMatch(chapter, /type="search"|0 von 0|Zurücksetzen/)
      assert.equal(chapter.includes('noch keine Unterseiten'), profile === 'empty')
      assert.equal(chapter.includes('Erste Schritte'), profile === 'starter')
    }
  }
})

test('the authoring contract and the instructions travelling with each profile name the same templates', () => {
  const contract = readFileSync(join(repo, 'docs/contracts/overview-templates.md'), 'utf8')
  for (const profile of ['empty', 'starter']) {
    const hints = scaffold('see', 'See', profile).get('navigation.yaml').toString()
    for (const [role, binding] of Object.entries(overviewTemplates)) {
      assert(hints.includes(role + ' → ' + templateId(binding)), role)
      assert(contract.includes('`' + templateId(binding) + '`'), role)
    }
    for (const name of [
      'home-tasks',
      'home-references',
      'home-collaboration',
      'guide-links',
      'guide-sketch-sections',
    ]) {
      assert(hints.includes(name) && contract.includes(name), name)
    }
  }
})

test('renamed chapters, file paths, labels and reordered slots keep the semantic links and icons', () => {
  const files = scaffold('fluss', 'Fluss', 'starter')
  change(files, 'guide/index.md', { title: 'Werkzeuge', order: 1, path: '/systems/fluss/hilfe' })
  files.set('hilfe/index.md', files.get('guide/index.md'))
  files.delete('guide/index.md')
  change(files, 'index.md', {}, (s) => {
    const [intro, ...sections] = s
      .replace('guide/index.md', 'hilfe/index.md')
      .replace('Eine Seite planen', 'Unsere erste Aufgabe')
      .split(/(?=<!-- text: )/)
    return [intro, ...sections.reverse()].map((v) => v.trim()).join('\n\n')
  })
  const book = parseHandbook(files)
  const html = render(book)
  assert(html.indexOf('Unsere erste Aufgabe') < html.indexOf('Einen Ablauf gestalten'))
  assert(html.indexOf('Einen Ablauf gestalten') < html.indexOf('Einen Baustein wählen'))
  const directory = html.split('class="home-topics"')[1]
  assert(directory.indexOf('Werkzeuge') < directory.indexOf('Grundlagen'))
  assert.match(directory, /werkzeuge-[^"]*--handbuch".*?data-icon="chapter".*?>Werkzeuge</)
  assert.doesNotMatch(html, /shadcn|Projektpilot|class="chapter-pages"/)
})

test('the directory only supplements curated choices, including when Markdown has no introduction', () => {
  const files = scaffold('fluss', 'Fluss', 'starter')
  change(
    files,
    'layout/index.md',
    {},
    () =>
      '\n<!-- text: guide-links -->\n\n## Ziele\n\n- [Aufgaben](page-types/index.md)\n\n<!-- text: extra -->\n\nAuch [im Text](examples/index.md) erwähnt.',
  )
  const html = render(parseHandbook(files), 'layout/index.md')
  assert.equal(html.match(/>Aufgaben</g)?.length, 1)
  const directory = html.split('class="chapter-pages"')[1].split('</ul>')[0]
  assert.equal(directory.match(/<a /g)?.length, 4)
  assert.doesNotMatch(directory, /Seitenaufgaben/)
  assert.match(directory, /Beispiele/)
  assert.match(directory, /Erste Schritte/)
})

test('older unbound Markdown remains readable while incompatible explicit bindings fail in Docs and Studio', () => {
  const id = 'fluss'
  for (const [file, patch, expected] of [
    ['index.md', { presentation: false }, /Übersichtsvorlage/],
    ['index.md', { presentation: overviewTemplates.component }, /arve.system-home@1.0.0/],
    [
      'pattern/index.md',
      { presentation: { ...overviewTemplates.pattern, version: '2.0.0' } },
      /arve.pattern-catalog@1.0.0/,
    ],
    ['layout/examples/index.md', { presentation: overviewTemplates.guide }, /arve.layout-overview/],
    ['guide/start.md', { presentation: overviewTemplates.home }, /Fachseite/],
  ]) {
    const files = scaffold(id, 'Fluss', 'starter')
    change(files, file, patch)
    assert.throws(() => parseHandbook(files), expected)
    const book = createBook(files, { id })
    assert.match(book.issues.get(byFile(book, file).id).join(), expected)
  }
  const files = scaffold(id, 'Fluss', 'starter')
  change(
    files,
    'index.md',
    { presentation: undefined },
    () => '\nEigene Einleitung\n\n## Hinweise\n\nBeibehalten.',
  )
  const html = render(parseHandbook(files))
  assert.match(html, /arve.system-home@1\.0\.0/)
  assert.match(html, /Eigene Einleitung/)
  assert.match(html, /Beibehalten/)
  assert.equal(html.match(/data-icon=/g).length, 5)
  assert.doesNotMatch(html, /home-tasks|home-references/)
})

test('reserved slot errors are actionable before the next review', () => {
  for (const [file, changeBody, expected] of [
    ['index.md', (s) => s.replace('home-flow', 'home-flwo'), /home-flwo/],
    ['index.md', (s) => s.replace('### Einen Ablauf', '## Einen Ablauf'), /home-flow.*###/],
    ['layout/examples/index.md', () => '\n<!-- text: guide-sketch-unknown -->\n\n## Entwurf', /Layoutskizze/],
  ]) {
    const files = scaffold('fluss', 'Fluss', 'starter')
    change(files, file, {}, changeBody)
    assert.throws(() => parseHandbook(files), expected)
    const book = createBook(files, { id: 'fluss' })
    assert.match(book.issues.get(byFile(book, file).id).join(), expected)
  }
  const files = scaffold('fluss', 'Fluss', 'starter')
  change(files, 'index.md', { presentation: undefined }, (s) => s.replace('home-example', 'home-exmaple'))
  assert.throws(() => parseHandbook(files), /home-exmaple/)
})

test('the agent can distinguish explicit bindings from legacy defaults using the read-only CLI', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'arve-template-check-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const files = scaffold('fluss', 'Fluss', 'starter')
  change(files, 'guide/index.md', { presentation: undefined })
  const source = join(dir, 'content')
  exportTree(source, files)
  const result = JSON.parse(
    execFileSync(process.execPath, [join(root, 'studio/admin.mjs'), 'validate', source], {
      encoding: 'utf8',
    }),
  )
  assert.equal(result.overviews.length, 10)
  assert.deepEqual(
    result.overviews.filter((p) => !p.explicit),
    [{ file: 'guide/index.md', template: 'arve.guide-overview@1.0.0', explicit: false }],
  )
})
