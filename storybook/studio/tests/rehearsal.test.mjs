import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'
import { crc32, deflateSync } from 'node:zlib'
import { repository } from './git-helpers.mjs'
import { fixture, author, reviewer, publisher, file, page, png, seed } from './helpers.mjs'
import { revision, stableTree } from '../server/files.mjs'

// Two deterministic one-pixel test fixtures, different bytes at the same path.
function alternatePixel() {
  const bytes = deflateSync(Buffer.from([0, 255, 255]))
  const size = Buffer.alloc(4),
    crc = Buffer.alloc(4)
  size.writeUInt32BE(bytes.length)
  const data = Buffer.concat([Buffer.from('IDAT'), bytes])
  crc.writeUInt32BE(crc32(data))
  return Buffer.concat([png.subarray(0, 33), size, data, crc, png.subarray(-12)])
}
const picture = 'assets/speichern.png'
const second = 'foundation/start.md'
const secondId = 'pilot-foundation-start'
for (const kind of ['files', 'git'])
  test(
    kind +
      ' · third wording, changes during a review, shared image and independent approval without an editor',
    async (t) => {
      const initial = seed()
      initial.set(picture, png)
      for (const path of [file, second])
        initial.set(
          path,
          Buffer.concat([initial.get(path), Buffer.from('\n![Speichern](../' + picture + ' "Team")\n')]),
        )
      const original = initial.get(file).toString()
      const label = (text) => Buffer.from(original.replace('Welche Aufgabe unterstützt diese Seite?', text))
      const repo = kind === 'git' ? repository(t, { files: initial }) : null
      const ctx = fixture(t, { system: repo?.system })
      const { adapter } = ctx.system
      if (!repo) adapter.activate(initial, adapter.target().stamp)
      let v = await ctx.run(author, 'create', {
        system: 'pilot',
        page,
        assign: reviewer.id,
        title: 'Gemeinsame Beschriftung',
      })
      const draft = ctx.studio.data.drafts[v.draft.id]
      assert.equal(ctx.studio.editor, false)
      const branch = 'arve/draft-' + draft.id
      const dir = repo?.content ?? v.draft.folder
      // A concurrent original, independent from the writer's branch/copy.
      if (repo) {
        repo.git('switch', 'main')
        writeFileSync(join(dir, file), label('Speichern'))
        repo.send('Teamentscheidung', 'main')
        repo.git('switch', 'incoming')
      } else {
        adapter.activate(new Map(initial).set(file, label('Speichern')), revision(initial))
      }
      const target = await adapter.target()
      const save = (text) => {
        writeFileSync(join(dir, file), label(text))
        if (repo) repo.send(text, branch)
      }
      writeFileSync(join(dir, picture), alternatePixel())
      writeFileSync(
        join(dir, second),
        initial
          .get(second)
          .toString()
          .replace('Welche Aufgabe unterstützt diese Seite?', 'Genug Abstand für Touch.'),
      )
      save('Jetzt sichern')
      v = await ctx.open(v)
      assert.equal(v.open, 1)
      assert.equal(v.versions.incoming.images[0].uses.length, 2)
      const image = v.changes.find((c) => c.kind === 'image').key
      const first = v.changes.find((c) => c.conflict).key
      v = await ctx.act(reviewer, 'select', v, { key: image, choice: 'keep' })
      v = await ctx.act(reviewer, 'select', v, { key: first, choice: 'ask' })
      v = await ctx.act(reviewer, 'comment', v, {
        section: 'notes',
        task: true,
        assignee: author.id,
        text: 'Bitte das Objekt nennen.',
      })
      assert.equal(v.pending, 1)
      save('Entwurf speichern')
      await assert.rejects(ctx.act(reviewer, 'select', v, { key: first, choice: 'take' }), /neueren Stand/)
      v = await ctx.open(v)
      assert.equal(v.changes.find((c) => c.key === image).decision, 'keep')
      assert.equal(v.changes.find((c) => c.conflict).decision, 'open')
      v = await ctx.act(reviewer, 'select', v, { key: v.changes.find((c) => c.conflict).key, choice: 'take' })
      v = await ctx.act(reviewer, 'resolve', v, { comment: v.comments[0].id })
      v = await ctx.approve(v)
      assert.equal(v.approved, 1)
      assert.equal(v.needed, 2)
      assert.equal(v.selected.status, 'checked')
      assert.equal(v.selected.proposed, 'draft')
      assert.equal((await adapter.target()).stamp, target.stamp)
      const unchanged = stableTree(dir).stamp
      ctx.restart()
      v = await ctx.approve(await ctx.open(v, { page: secondId }))
      assert(v.ready)
      v = await ctx.act(publisher, 'integrate', v)
      assert.equal(v.draft.state, 'integrated')
      const result = await adapter.target()
      assert(result.files.get(picture).equals(png))
      assert(result.files.get(file).includes('Entwurf speichern'))
      assert(result.files.get(second).includes('Genug Abstand'))
      assert.equal(stableTree(dir).stamp, unchanged)
      if (repo) assert.equal(repo.raw('rev-parse', branch), repo.git('rev-parse', 'HEAD'))
      // A byte change to the shared file revokes both page proofs.
      if (repo) {
        repo.git('fetch', 'origin')
        repo.git('switch', '-c', 'new-picture', 'origin/main')
        writeFileSync(join(dir, picture), alternatePixel())
        repo.send('Bild ersetzt', 'main')
      } else adapter.activate(new Map(result.files).set(picture, alternatePixel()), result.stamp)
      const rows = (await ctx.run(publisher, 'project', { system: 'pilot' })).rows
      for (const id of [page, secondId]) assert.equal(rows.find((r) => r.id === id).status, 'clarify')
      assert(readFileSync(join(dir, picture)).equals(alternatePixel()))
    },
  )
