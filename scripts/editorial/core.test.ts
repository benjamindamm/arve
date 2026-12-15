import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import ts from 'typescript'
import { transition, contentHash } from '../../src/editorial/publication'
import { hasSystemRole } from '../../src/editorial/roles'
import { reviewStamp } from '../../src/editorial/review-stamp'

function checkImports(file: string, visited = new Set<string>()) {
  if (visited.has(file)) return
  visited.add(file)
  const imports = ts.preProcessFile(readFileSync(file, 'utf8'), true, true).importedFiles
  for (const { fileName: name } of imports) {
    if (name === 'node:crypto') continue
    assert(name.startsWith('.') && !name.includes('payload-types'), file + ' imports ' + name)
    const path = resolve(dirname(file), name)
    const child = ['', '.ts', '.tsx', '/index.ts', '.js', '.mjs']
      .map((s) => path + s)
      .find((p) => existsSync(p) && /\.[cm]?[jt]sx?$/.test(p))
    assert(child, 'Unknown dependency ' + name)
    checkImports(child, visited)
  }
}

test('domain, diff and action imports remain CMS-free including re-exports', () => {
  for (const name of readdirSync('src/editorial').filter((n) => n.endsWith('.ts')))
    checkImports(resolve('src/editorial', name))
  for (const name of ['model', 'action']) checkImports(resolve('src/docs/review', name + '.ts'))
  assert.throws(() => checkImports(resolve('src/access/permissions.ts')), /imports payload/)
})

test('role and publication rules work without CMS and ignore supplied review evidence', () => {
  const actor = { collection: 'users', memberships: [{ role: 'author', designSystem: 1 }] }
  assert(hasSystemRole(actor, 1, 'author'))
  assert(!hasSystemRole(actor, 1, 'publisher'))
  assert(!hasSystemRole(actor, 2, 'author'))
  const original = { title: 'Draft', pageType: 'guide', _status: 'draft', editorialStatus: 'review' }
  const options = {
    actor: 'editor',
    now: '2026-01-01',
    restoring: false,
    intent: { draft: true, operation: 'update', reviewRequested: true },
    publisher: true,
  }
  const review = { editorialStatus: 'checked' }
  assert.throws(() => transition('pages', original, review, { ...options, publisher: false }), /Herausgeber/)
  const approved = { ...original, ...transition('pages', original, review, options) }
  assert.equal(approved.publication.reviewedHash, contentHash('pages', original))
  assert.equal(
    transition('pages', approved, { title: 'Updated', publication: approved.publication }, options)
      .publication.reviewedHash,
    null,
  )
  assert.equal(transition('pages', approved, {}, { ...options, restoring: true }).editorialStatus, 'draft')
  assert.throws(
    () => transition('pages', approved, { title: 'Changed', _status: 'published' }, options),
    /noch nicht freigegeben/,
  )
})

test('a content-only fingerprint misses renderer and CSS changes', () => {
  const input = [
    'today',
    { version: 'public' },
    { version: 'draft', examples: [{ url: '/pkg/1' }] },
    '/guide',
    [[12, '/target']],
  ] as const
  const stamp = (release: string, change = {}) => {
    const [date, published, draft, path, links] = input
    const data = { date, published, draft, path, links: links.map((pair) => [...pair]), ...change }
    return reviewStamp(release, data.date, data.published, data.draft, data.path, data.links)
  }
  const previous = stamp('build-1')
  assert.equal(previous, stamp('build-1'))
  const base = { build: 'build-1', renderer: '1', css: '1', inputs: input }
  const withoutBuild = (release: typeof base) => JSON.stringify(release.inputs)
  for (const next of [
    { ...base, build: 'rebuild' },
    { ...base, renderer: '2', build: 'renderer-change' },
    { ...base, css: '2', build: 'css-change' },
  ]) {
    assert.equal(withoutBuild(base), withoutBuild(next))
    assert.notEqual(previous, stamp(next.build))
  }
  for (const change of [
    { date: 'tomorrow' },
    { published: { version: 'new' } },
    { draft: { ...input[2], version: 'new' } },
    { draft: { ...input[2], examples: [{ url: '/pkg/2' }] } },
    { path: '/new' },
    { links: [[12, '/moved']] },
  ]) {
    assert.notEqual(previous, stamp('build-1', change))
  }
  assert.throws(() => stamp(' '))
})
