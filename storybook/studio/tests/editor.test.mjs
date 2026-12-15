import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { readFileSync, appendFileSync } from 'node:fs'
import { fixture, publisher, author, reviewer, page, file, seed, png } from './helpers.mjs'
import { repository } from './git-helpers.mjs'

const payload = {
  section: 'notes',
  name: 'Example.png',
  upload: png.toString('base64'),
  alt: 'Testpunkt',
  credit: 'Studio',
  rights: true,
}
for (const adapter of ['files', 'git']) {
  test(adapter + ' · correction, media, link, stale approval and editor-free integration', async (t) => {
    const repo = adapter === 'git' ? repository(t) : null
    const ctx = fixture(t, { system: repo?.system, editor: true })
    let v = await ctx.run(author, 'create', {
      system: 'pilot',
      title: 'Text und Bild',
      page,
      assign: reviewer.id,
    })
    await assert.rejects(ctx.act(reviewer, 'image', v, payload), /Editor/)
    for (const invalid of [
      { rights: false },
      { alt: '' },
      { upload: 'abcd' },
      { name: 'bad.svg' },
      { credit: '' },
      { name: 'other.jpg' },
    ])
      await assert.rejects(ctx.act(author, 'image', v, { ...payload, ...invalid }))
    v = await ctx.act(author, 'image', v, payload)
    assert.equal(v.versions.incoming.images.length, 1)
    const path = v.versions.incoming.images[0].path
    assert(!(await ctx.system.adapter.target()).files.has(path))
    v = await ctx.approve(v)
    assert(v.ready)
    v = await ctx.act(author, 'edit', v, {
      section: 'notes',
      text: v.versions.incoming.page.sections[0].text + '\n\nEin **wichtiger** [Link](../layout/start.md).',
    })
    assert(!v.ready)
    v = await ctx.approve(v)
    assert(v.ready)
    ctx.restart({ editor: false })
    v = await ctx.open(v)
    assert(v.ready)
    await assert.rejects(ctx.act(author, 'image', v, payload), /Editor/)
    const done = await ctx.act(publisher, 'integrate', v)
    assert.equal(done.draft.state, 'integrated')
    const target = await ctx.system.adapter.target()
    assert.deepEqual(target.files.get(path), png)
    assert.match(target.files.get(file).toString(), /\*\*wichtiger\*\*/)
  })
}
test('same filename, two references · replace and detach only affects this page, original remains intact', async (t) => {
  const ctx = fixture(t, { editor: true })
  const adapter = ctx.system.adapter
  const initial = adapter.target()
  const files = seed()
  files.set('assets/original.png', png)
  for (const name of [file, 'pattern/start.md'])
    files.set(name, Buffer.concat([files.get(name), Buffer.from('\n![Shared](../assets/original.png)\n')]))
  adapter.activate(files, initial.stamp)
  let v = await ctx.run(author, 'create', { system: 'pilot', title: 'Bild', page })
  assert.deepEqual(
    v.versions.incoming.images[0].uses.map((p) => p.id),
    [page, 'pilot-pattern-start'],
  )
  v = await ctx.act(author, 'image', v, { ...payload, index: 0 })
  assert.notEqual(v.versions.incoming.images[0].path, 'assets/original.png')
  assert.equal(v.needed, 1)
  v = await ctx.act(author, 'image', v, { section: 'notes', index: 0, detach: true })
  assert.equal(v.versions.incoming.images.length, 0)
  assert(v.assets.includes('assets/original.png'))
  assert.equal(v.needed, 1)
  assert.equal(v.assets.length, 1)
  assert.equal(readFileSync(join(v.draft.folder, file), 'utf8'), files.get(file).toString())
})
test('the second of two identical images can be detached without touching the first', async (t) => {
  const ctx = fixture(t, { editor: true })
  const adapter = ctx.system.adapter
  const files = seed()
  files.set('assets/original.png', png)
  const image = '![Shared](../assets/original.png)'
  files.set(
    file,
    Buffer.concat([files.get(file), Buffer.from('\n' + image + '\n\nDazwischen.\n\n' + image + '\n')]),
  )
  adapter.activate(files, adapter.target().stamp)
  let v = await ctx.run(author, 'create', { system: 'pilot', title: 'Doppelt', page })
  assert.equal(v.versions.incoming.images.length, 2)
  v = await ctx.act(author, 'image', v, { section: 'notes', index: 1, detach: true })
  assert.equal(v.versions.incoming.images.length, 1)
  assert(v.versions.incoming.page.sections[0].text.endsWith(image + '\n\nDazwischen.'))
})
test('overlapping external update keeps both representations until the conflict is resolved', async (t) => {
  const ctx = fixture(t, { editor: true })
  let v = await ctx.run(author, 'create', { system: 'pilot', title: 'Abgleich', page })
  v = await ctx.act(author, 'edit', v, { text: 'Studio', section: 'notes' })
  appendFileSync(join(v.draft.folder, file), '\nExternal\n')
  v = await ctx.open(v)
  assert.match(v.errors[0], /Externe Änderung/)
  assert.equal(v.stale[0].text, 'Studio')
  assert.match(v.stale[0].now, /External/)
  await assert.rejects(ctx.approve(v), /Externe Änderung/)
  v = await ctx.act(author, 'removeEdit', v, { section: 'notes' })
  assert.equal(v.stale.length, 0)
})

for (const kind of ['files', 'git'])
  test(
    kind +
      ' · reject a new attachment while keeping the text from the same paragraph and leaving its source intact',
    async (t) => {
      const repo = kind === 'git' ? repository(t) : null
      const ctx = fixture(t, { system: repo?.system, editor: true })
      let v = await ctx.run(author, 'create', { system: 'pilot', title: 'Auswahl', page })
      v = await ctx.act(author, 'edit', v, { section: 'notes', text: 'Dieser neue Satz bleibt.' })
      v = await ctx.act(author, 'image', v, payload)
      const path = v.versions.incoming.images[0].path
      if (repo) v = await ctx.act(author, 'sync', v)
      const change = v.changes.find((c) => c.kind === 'placement')
      assert(change)
      v = await ctx.act(publisher, 'select', v, { choice: 'keep', key: change.key })
      assert.equal(v.versions.result.images.length, 0)
      assert.equal(v.versions.incoming.images.length, 1)
      assert.equal(v.versions.result.page.sections[0].text, 'Dieser neue Satz bleibt.')
      const branch = 'arve/draft-' + v.draft.id
      const source = repo?.raw('rev-parse', branch)
      v = await ctx.approve(v)
      await ctx.act(publisher, 'integrate', v)
      const files = (await ctx.system.adapter.target()).files
      assert(!files.has(path))
      assert(files.get(file).includes('Dieser neue Satz bleibt.'))
      if (repo) {
        assert.equal(repo.raw('rev-parse', branch), source)
        assert(repo.raw('ls-tree', '-r', '--name-only', source).includes(path))
        assert(!repo.raw('ls-tree', '-r', '--name-only', 'main').includes(path))
      }
    },
  )
