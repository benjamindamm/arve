import test from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { readFileSync, appendFileSync } from 'node:fs'
import { FileAdapter, writeJSON } from '../server/files.mjs'
import { catalog } from '../../scripts/catalog.mjs'
import { createBook } from '../server/book.mjs'
import { parseHandbook } from '../../scripts/content.mjs'
import { storyURL } from '../../scripts/view-model.mjs'
import { prepareHandbook } from '../../scripts/generate.mjs'
import { author, fixture, page, file, publisher, seed, temporary } from './helpers.mjs'

const storyId = 'komponenten-button--aufgabe'
const selected = { storyId, props: { label: 'Senden' }, version: '2026.12', ref: 'pilot' }
function setup(t) {
  const work = temporary(t)
  const index = join(work, 'index.json')
  writeJSON(index, {
    entries: { [storyId]: { id: storyId, name: 'Aktion', title: 'Komponenten/Button', type: 'story' } },
  })
  const settings = {
    ref: 'pilot',
    url: 'https://library.example.org/ui',
    version: selected.version,
    index,
    controls: { [storyId]: { label: ['Senden', 'Speichern'] } },
  }
  const adapter = new FileAdapter({ root: join(work, 'book'), managed: true })
  adapter.initialize(seed())
  const system = {
    id: 'pilot',
    title: 'Pilot',
    adapter,
    library: catalog(settings),
    reload: () => catalog(settings),
  }
  return { ctx: fixture(t, { system }), adapter, settings, work }
}

test('trial is read-only, explicit story selection persists declarative versioned YAML and a local reference', async (t) => {
  const { ctx, adapter, settings, work } = setup(t)
  let v = await ctx.run(author, 'create', { title: 'Story', system: 'pilot', page })
  const before = adapter.target()
  const trial = storyURL(ctx.system.library, storyId, selected.props)
  const other = storyURL(
    catalog({ ...settings, url: 'https://second.example.org/other', ref: 'second' }),
    storyId,
    selected.props,
  )
  assert.notEqual(new URL(other).origin, new URL(trial).origin)
  assert.equal(new URL(trial).searchParams.get('args'), 'label:Senden')
  assert.equal(adapter.target().stamp, before.stamp)
  for (const bad of [
    { ref: 'other' },
    { version: 'old' },
    { storyId: 'missing' },
    { props: { label: 'unknown' } },
    { props: { href: 'https://other.invalid' } },
  ])
    await assert.rejects(ctx.act(author, 'addStory', v, { ...selected, ...bad }), /Einstellungen/)
  v = await ctx.act(author, 'addStory', v, selected)
  assert.equal(v.versions.incoming.page.sections.at(-1).data.url, trial)
  assert.equal(v.changes.length, 1)
  v = await ctx.act(publisher, 'select', v, { choice: 'keep', key: v.changes[0].key })
  assert.deepEqual(v.errors, [])
  assert.equal(v.needed, 0)
  v = await ctx.act(publisher, 'select', v, { choice: 'take', key: v.changes[0].key })
  ctx.restart()
  v = await ctx.open(v)
  v = await ctx.approve(v)
  await ctx.act(publisher, 'integrate', v)
  const target = adapter.target()
  const yaml = target.files.get('guide/start.yaml').toString()
  assert.match(yaml, /ref: pilot/)
  assert.match(yaml, /label: Senden/)
  assert(!yaml.includes('://'))
  assert(!yaml.includes('iframe'))
  assert.doesNotMatch(readFileSync(v.draft.folder + '/' + file, 'utf8'), /story-/)
  const output = join(work, 'native')
  const book = parseHandbook(target.files)
  prepareHandbook(book, { source: adapter.resolve(), output, library: catalog(settings) })
  const doc = JSON.parse(readFileSync(join(output, 'docs', page + '.json'), 'utf8'))
  assert.equal(doc.sections.at(-1).data.url, trial)
  assert(!doc.editorial)
})

test('a missing example, library release or missing template invalidates approval and preserves source data', async (t) => {
  const { ctx, settings } = setup(t)
  let v = await ctx.run(author, 'create', { title: 'Story', system: 'pilot', page })
  v = await ctx.act(author, 'addStory', v, selected)
  v = await ctx.approve(v)
  assert(v.ready)
  writeJSON(settings.index, { entries: {} })
  await assert.rejects(ctx.act(publisher, 'integrate', v))
  v = await ctx.open(v)
  assert(!v.ready)
  assert.match(v.errors.join(), /Story/)
  assert.equal(v.versions.incoming.page.sections.at(-1).data.props.label, 'Senden')
  const files = seed()
  files.set(
    file,
    Buffer.from(
      files.get(file).toString().replace('---\n', '---\npresentation: {key: removed, version: 4}\n'),
    ),
  )
  assert.match(createBook(files, { id: 'pilot' }).issues.get(page).join(), /Darstellung/)
})
test('private input recovery stays personal, cannot be restored by a different user and expires', async (t) => {
  const { ctx } = setup(t)
  ctx.restart({ editor: true })
  let v = await ctx.run(author, 'create', { title: 'Test', system: 'pilot', page })
  const payload = {
    section: 'notes',
    block: 0,
    value: 'Mein privater Text',
    stamp: v.versions.incoming.stamp,
  }
  await ctx.act(author, 'scratch', v, payload)
  ctx.restart()
  assert(!JSON.stringify(await ctx.open(v)).includes(payload.value))
  v = await ctx.act(author, 'open', v)
  assert.equal(v.mine[page].scratch.value, payload.value)
  appendFileSync(join(v.draft.folder, file), '\nNeue Version\n')
  v = await ctx.act(author, 'open', v, { refresh: true })
  assert.notEqual(v.versions.incoming.stamp, v.mine[page].scratch.stamp)
  assert.equal(ctx.studio.expire(Date.now() + 50 * 86400000), 1)
  assert(!(await ctx.act(author, 'open', v)).mine[page])
})
