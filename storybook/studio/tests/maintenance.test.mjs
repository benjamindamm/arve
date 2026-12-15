import test from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { existsSync, readFileSync, appendFileSync, writeFileSync, symlinkSync, mkdirSync } from 'node:fs'
import { configure } from '../server/config.mjs'
import { backup, cleanup, restore, transfer } from '../server/maintenance.mjs'
import { FileAdapter, atomicFile, hash, id, readJSON, writeJSON, stableTree } from '../server/files.mjs'
import { people, publisher, reviewer, author, seed, page, file, temporary, png } from './helpers.mjs'
import { repository } from './git-helpers.mjs'

async function setup(t) {
  const dir = temporary(t)
  const usersFile = join(dir, 'accounts.json')
  const users = people.map((u) => ({ ...u, tokenHash: hash(u.id + id()) }))
  writeJSON(usersFile, users)
  const managed = { id: 'pilot', kind: 'files', root: join(dir, 'target'), managed: true, title: 'Pilot' }
  new FileAdapter(managed).initialize(seed())
  const config = { project: 'test', home: join(dir, 'private'), usersFile, systems: [managed], editor: true }
  let studio
  const start = async (cfg) => {
    studio?.close()
    studio = (await configure(cfg)).studio
  }
  await start(config)
  t.after(() => studio.close())
  const act = (user, action, data = {}) => studio.dispatch(user, action, { op: id(), ...data })
  const v = await act(author, 'create', { title: 'Test', system: 'pilot', assign: 'reviewer', page })
  const key = v.draft.id
  const work = v.draft.folder
  const open = (who = publisher) => act(who, 'open', { draft: key, refresh: true, page })
  const action = async (who, a, data = {}) =>
    act(who, a, { page, draft: key, token: (await open(who)).token, ...data })
  appendFileSync(join(work, file), '\nGemeinsame Idee\n')
  await action(reviewer, 'clarify', { section: 'notes', text: 'Ungeklärte Frage' })
  await action(reviewer, 'note', { note: 'Private Information' })
  return {
    dir,
    users,
    managed,
    config,
    get studio() {
      return studio
    },
    work,
    start,
    open,
    action,
    key,
  }
}
test('backup and isolated restore preserve unsaved edits, images, assignments and the current access policy', async (t) => {
  const ctx = await setup(t)
  const { dir, users, work, config } = ctx
  await ctx.action(author, 'image', {
    section: 'notes',
    alt: 'Quelle',
    credit: 'Arve',
    rights: true,
    upload: png.toString('base64'),
    name: 'test.png',
  })
  appendFileSync(join(work, 'pattern/start.md'), '\nNoch nicht eingelesen\n')
  const dest = join(dir, 'backup')
  const { checksum } = await backup(ctx.studio, dest)
  const manifest = readFileSync(join(dest, 'backup.json'), 'utf8')
  assert(!manifest.includes(users[0].tokenHash))
  assert(!manifest.includes(work))
  const isolated = {
    ...config,
    home: join(dir, 'recovery'),
    systems: [{ ...ctx.managed, root: join(dir, 'recovered-target') }],
  }
  await assert.rejects(restore(dest, isolated, '0'.repeat(64)), /Prüfsumme/)
  assert(!existsSync(isolated.home))
  await assert.rejects(restore(dest, config, checksum), /neue private/)
  writeJSON(
    config.usersFile,
    users.filter((u) => u.id !== 'reviewer'),
  )
  await restore(dest, isolated, checksum)
  await ctx.start(isolated)
  const v = await ctx.open()
  assert.equal(v.pending, 1)
  assert.equal(v.versions.incoming.images.length, 1)
  assert.equal(v.comments[0].text, 'Ungeklärte Frage')
  assert.deepEqual(ctx.studio.data.personal, {})
  assert(!v.draft.members.includes('reviewer'))
  assert.equal(stableTree(v.draft.folder).stamp, stableTree(work).stamp)
  await assert.rejects(ctx.open(reviewer), /abgelaufen/)
  assert.equal(
    ctx.studio.systems.get('pilot').adapter.target().stamp,
    new FileAdapter(ctx.managed).target().stamp,
  )
})
test('retention dry run, expiry, no deletion of changed external work and no second writer', async (t) => {
  const ctx = await setup(t)
  await assert.rejects(configure({ ...ctx.config, home: join(ctx.dir, 'other') }), /bereits ein Dienst/)
  await ctx.action(author, 'close')
  const now = Date.now() + 50 * 86400000
  assert.equal(cleanup(ctx.studio, { now }).drafts, 1)
  assert(existsSync(ctx.work))
  const old = readFileSync(join(ctx.work, file))
  appendFileSync(join(ctx.work, file), 'extern')
  assert.equal(cleanup(ctx.studio, { now, apply: true }).drafts, 0)
  assert(existsSync(ctx.work))
  assert.deepEqual(ctx.studio.data.personal, {})
  writeFileSync(join(ctx.work, file), old)
  const result = cleanup(ctx.studio, { now, apply: true })
  assert.equal(result.drafts, 1)
  assert(result.blobs > 0 && result.snapshots > 0)
  assert(!existsSync(ctx.work))
  assert.equal(ctx.studio.systems.get('pilot').adapter.target().files.size, seed().size)
})
test('files to Git and back preserve open questions, decisions, identities and original content', async (t) => {
  const ctx = await setup(t)
  const remote = repository(t)
  const git = {
    ...ctx.config,
    systems: [
      {
        kind: 'git',
        id: 'pilot',
        title: 'Pilot',
        remote: remote.remote,
        prefix: remote.prefix,
        target: 'main',
      },
    ],
  }
  const actor = { actor: 'admin', apply: true }
  const v = await ctx.open()
  await ctx.action(reviewer, 'select', { choice: 'take', key: v.changes[0].key })
  const plan = await transfer(ctx.studio, git, 'pilot', { ...actor, apply: false })
  assert.equal(plan.drafts, 1)
  assert.equal(remote.raw('branch', '--list', 'arve/*'), '')
  const changed = join(ctx.dir, 'changed.json')
  writeJSON(
    changed,
    ctx.users.filter((u) => u.id !== 'reviewer'),
  )
  await assert.rejects(transfer(ctx.studio, { ...git, usersFile: changed }, 'pilot', actor), /Rechte/)
  await assert.rejects(transfer(ctx.studio, git, 'pilot', { actor: 'author', apply: true }), /verwaltung/)
  const initial = stableTree(ctx.work).stamp
  await transfer(ctx.studio, git, 'pilot', actor)
  assert.equal(remote.raw('rev-parse', 'main'), remote.start)
  await ctx.start(git)
  const first = await ctx.open(reviewer)
  assert.equal(first.draft.kind, 'git')
  assert.equal(first.versions.incoming.stamp, initial)
  assert.equal(first.changes[0].decision, 'take')
  assert.equal(first.comments[0].text, 'Ungeklärte Frage')
  assert.equal(first.mine[page].note, 'Private Information')
  assert.equal(first.pending, 1)
  const wrong = { ...ctx.managed, root: join(ctx.dir, 'bad') }
  const bad = seed()
  bad.set(file, Buffer.concat([bad.get(file), Buffer.from('Andere Version')]))
  new FileAdapter(wrong).initialize(bad)
  await assert.rejects(transfer(ctx.studio, { ...ctx.config, systems: [wrong] }, 'pilot', actor), /Originale/)
  assert.equal((await ctx.open()).draft.kind, 'git')
  await transfer(ctx.studio, ctx.config, 'pilot', actor)
  await ctx.start(ctx.config)
  const second = await ctx.open()
  assert.equal(second.draft.kind, 'files')
  assert.equal(second.pending, 1)
  assert.equal(second.versions.incoming.stamp, initial)
  assert.notEqual(second.draft.folder, ctx.work)
  assert.equal(stableTree(ctx.work).stamp, initial)
  assert.equal(stableTree(second.draft.folder).stamp, initial)
  assert.match(second.draft.origin, /ohne Versionsverlauf/)
  assert.equal(readJSON(ctx.studio.path).drafts[ctx.key].branch, undefined)
})
test('refuse untracked data in managed releases and linked write destinations before creating directories', (t) => {
  const root = temporary(t)
  const adapter = new FileAdapter({ root: join(root, 'target'), managed: true })
  adapter.initialize(seed())
  writeFileSync(join(adapter.resolve(), 'other.txt'), 'untracked')
  assert.throws(() => adapter.target(), /Unerwartete Datei/)
  const external = join(root, 'elsewhere')
  mkdirSync(external)
  symlinkSync(external, join(root, 'link'))
  assert.throws(() => atomicFile(join(root, 'link', 'sub', 'data'), 'x'), /Verknüpfte/)
  assert(!existsSync(join(external, 'sub')))
})

test('a restored Git project remains bound to the expected recipient and integration rules', async (t) => {
  const ctx = await setup(t)
  const remote = repository(t)
  const system = {
    kind: 'git',
    id: 'pilot',
    title: 'Pilot',
    remote: remote.remote,
    prefix: remote.prefix,
    target: 'main',
  }
  const git = { ...ctx.config, systems: [system] }
  await transfer(ctx.studio, git, 'pilot', { actor: 'admin', apply: true })
  await ctx.start(git)
  const path = join(ctx.dir, 'private-backup')
  const { checksum } = await backup(ctx.studio, path)
  const copy = { ...git, home: join(ctx.dir, 'copy') }
  await assert.rejects(
    restore(path, { ...copy, systems: [{ ...system, mode: 'direct' }] }, checksum),
    /Git-Ziel/,
  )
  await restore(path, copy, checksum)
  await ctx.start(copy)
  const v = await ctx.open(reviewer)
  assert.equal(v.draft.kind, 'git')
  assert.equal(v.pending, 1)
  assert.equal(v.comments[0].text, 'Ungeklärte Frage')
  assert.equal(remote.raw('rev-parse', 'main'), remote.start)
})
