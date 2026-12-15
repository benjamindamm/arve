import assert from 'node:assert/strict'
import test from 'node:test'
import { join } from 'node:path'
import { appendFileSync, readFileSync, writeFileSync, symlinkSync, rmSync, mkdirSync } from 'node:fs'
import { id, stableTree, exportTree, FileAdapter } from '../server/files.mjs'
import {
  fixture,
  author,
  admin,
  publisher,
  agent,
  reviewer,
  reader,
  page,
  file,
  temporary,
  seed,
  png,
} from './helpers.mjs'

const start = (ctx) =>
  ctx.run(author, 'create', { system: 'pilot', title: 'Erster Entwurf', assign: reviewer.id, page })
function change(view, name = file, suffix = '\nErgänzung\n') {
  appendFileSync(join(view.draft.folder, name), suffix)
}

test('no editor · externally saved files, two roles, restart, partial approval, atomic activation and retry', async (t) => {
  const ctx = fixture(t)
  const { run, act, open, approve, system } = ctx
  const before = system.adapter.target()
  let view = await start(ctx)
  const working = view.draft.folder
  change(view)
  change(view, 'layout/start.md')
  view = await open(view)
  assert.equal(view.needed, 2)
  assert.equal(view.selected.id, page)
  assert.equal(view.statuses, undefined)
  assert.equal(view.selected.status, 'draft')
  view = await act(author, 'request', view)
  assert.equal(view.selected.status, 'review')
  await assert.rejects(act(reviewer, 'approve', view, { seen: view.proof }), /Berechtigung/)
  await assert.rejects(act(author, 'approve', view, { seen: view.proof }), /Berechtigung/)
  view = await approve(view)
  assert.equal(view.selected.status, 'checked')
  assert.equal(view.approved, 1)
  assert(!view.ready)
  await assert.rejects(act(publisher, 'integrate', view), /Freigabe/)
  assert.equal(system.adapter.target().stamp, before.stamp)
  const source = stableTree(working)
  assert(!source.files.get(file).includes('approval:'))
  ctx.restart()
  view = await open(view, { page: 'pilot-layout-start' })
  view = await approve(view)
  assert(view.ready)
  const op = id()
  const done = await act(publisher, 'integrate', view, { op })
  assert.equal(done.draft.state, 'integrated')
  assert.equal((await act(publisher, 'integrate', view, { op })).draft.state, 'integrated')
  assert.equal(stableTree(working).stamp, source.stamp)
  const target = system.adapter.target()
  assert.match(target.files.get(file).toString(), /status: checked\n  approval: apr_/)
  assert.equal(
    (await run(publisher, 'project', { system: 'pilot', page })).rows.find((p) => p.id === page).status,
    'checked',
  )
  const forged = new Map(target.files)
  const from = forged
    .get(file)
    .toString()
    .match(/approval: apr_[\w-]+/)[0]
  forged.set(
    'layout/start.md',
    Buffer.from(
      forged
        .get('layout/start.md')
        .toString()
        .replace(/approval: apr_[\w-]+/, from),
    ),
  )
  system.adapter.activate(forged, target.stamp)
  const rows = (await run(publisher, 'project', { system: 'pilot' })).rows
  assert.equal(rows.find((p) => p.id === 'pilot-layout-start').status, 'clarify')
  assert.equal(rows.find((p) => p.id === page).status, 'checked')
})

test('an actual external change expires a decision, concurrent target changes are never overwritten', async (t) => {
  const ctx = fixture(t)
  let v = await start(ctx)
  change(v)
  v = await ctx.approve(await ctx.open(v))
  change(v)
  await assert.rejects(ctx.act(publisher, 'integrate', v), /aktualisieren/)
  v = await ctx.open(v)
  assert(!v.ready)
  const target = ctx.system.adapter.target()
  const files = new Map(target.files)
  files.set(file, Buffer.concat([files.get(file), Buffer.from('\nEigene Änderung\n')]))
  ctx.system.adapter.activate(files, target.stamp)
  v = await ctx.open(v)
  assert.equal(v.open, 1)
  assert.match(v.changes[0].before, /Eigene Änderung/)
  await assert.rejects(ctx.approve(v), /ausgewählten|Fragen/)
  v = await ctx.act(reviewer, 'select', v, { key: v.changes[0].key, choice: 'take' })
  assert(v.versions.result.page.sections[0].text.includes('Ergänzung'))
  v = await ctx.act(reviewer, 'select', v, { choice: 'reset' })
  assert.equal(v.open, 1)
})
test('comment history, private marks, reassignment and revoked access', async (t) => {
  const ctx = fixture(t)
  let v = await start(ctx)
  change(v)
  v = await ctx.open(v)
  v = await ctx.act(reviewer, 'note', v, { note: 'PRIVATE', marked: true })
  assert.equal(v.mine[page].note, 'PRIVATE')
  assert(!JSON.stringify(await ctx.open(v)).includes('PRIVATE'))
  v = await ctx.act(reviewer, 'clarify', v, { section: 'notes', text: 'Rückfrage', assignee: 'author' })
  assert.equal(v.selected.status, 'clarify')
  await assert.rejects(ctx.approve(v), /Fragen/)
  v = await ctx.act(author, 'comment', v, { text: 'Geklärt', parent: v.comments[0].id })
  v = await ctx.act(reviewer, 'resolve', v, { comment: v.comments[0].id })
  v = await ctx.act(author, 'removeMember', v, { who: 'reviewer' })
  for (const user of [reviewer, reader, agent, admin]) {
    for (const action of ['open', 'poll', 'search']) await assert.rejects(ctx.act(user, action, v), /Zugriff/)
    assert(!JSON.stringify(await ctx.run(user, 'list')).includes('Erster Entwurf'))
  }
  v = await ctx.act(author, 'assign', v, { who: 'agent' })
  v = await ctx.act(agent, 'comment', v, { text: 'Automatisch geprüft' })
  assert(v.comments.at(-1).agent)
  await assert.rejects(ctx.act(agent, 'approve', v, { seen: v.proof }), /Berechtigung/)
})
test('incomplete source, duplicate data, symlink and missing image retain last confirmed version', async (t) => {
  const ctx = fixture(t)
  let v = await start(ctx)
  const path = join(v.draft.folder, file)
  const good = readFileSync(path)
  change(v, file, '\n![Bild](../assets/missing.png)\n')
  v = await ctx.open(v)
  assert.match(v.errors[0], /fehlendes Bild/)
  assert(!v.versions.incoming.page.images)
  mkdirSync(join(v.draft.folder, 'assets'))
  writeFileSync(join(v.draft.folder, 'assets/missing.png'), png)
  v = await ctx.open(v)
  assert.equal(v.errors.length, 0)
  assert(v.versions.incoming.page.images.length)
  writeFileSync(path, good.toString().replace('title:', 'id: double\ntitle:'))
  v = await ctx.open(v)
  assert(v.errors.length)
  rmSync(path)
  symlinkSync(join(ctx.root, 'private/state.json'), path)
  v = await ctx.open(v)
  assert.match(v.errors[0], /Verknüpfungen/)
})
test('unknown basis and uncoordinated targets cannot integrate', async (t) => {
  const root = temporary(t)
  exportTree(join(root, 'original'), seed())
  exportTree(join(root, 'input'), seed())
  const adapter = new FileAdapter({
    root: join(root, 'original'),
    inputs: [{ id: 'external', title: 'External', root: join(root, 'input') }],
  })
  const ctx = fixture(t, { system: { id: 'pilot', title: 'Pilot', adapter } })
  const v = await ctx.run(author, 'create', { system: 'pilot', title: 'Extern', input: 'external' })
  assert.match(v.errors[0], /Ausgangsfassung/)
  assert.equal(v.hasBase, false)
  assert.equal(adapter.capabilities.integrate, false)
  await assert.rejects(ctx.act(publisher, 'integrate', v), /Freigabe/)
})
test('single writer, interrupted swap, recovery after a lost success response', async (t) => {
  const ctx = fixture(t)
  const adapter = ctx.system.adapter
  assert.throws(() => new ctx.studio.constructor(ctx.config), /bereits ein Dienst/)
  const original = adapter.target()
  const files = new Map(original.files)
  files.set(file, Buffer.concat([files.get(file), Buffer.from('\nNeu\n')]))
  assert.throws(
    () =>
      adapter.activate(files, original.stamp, () => {
        throw Error('Stop')
      }),
    /Stop/,
  )
  assert.equal(original.stamp, adapter.target().stamp)
  let v = await start(ctx)
  change(v)
  v = await ctx.approve(await ctx.open(v))
  const integrate = adapter.integrate.bind(adapter)
  adapter.integrate = (input) => {
    integrate(input)
    throw Error('Interrupted')
  }
  const op = id()
  await assert.rejects(ctx.act(publisher, 'integrate', v, { op }), /Interrupted/)
  ctx.restart()
  const again = await ctx.act(publisher, 'integrate', v, { op })
  assert.equal(again.draft.state, 'integrated')
  assert.equal(adapter.target().stamp, v.stamp)
})
test('create third system in browser, role boundaries and changing renderer', async (t) => {
  const ctx = fixture(t)
  await assert.rejects(ctx.run(author, 'addSystem', { system: 'other', title: 'Other' }), /verwaltung/)
  await ctx.run(admin, 'addSystem', { system: 'two', title: 'Second' })
  const list = await ctx.run(admin, 'addSystem', { system: 'three', title: 'Third', profile: 'starter' })
  assert.equal(list.systems.length, 3)
  let v = await start(ctx)
  change(v)
  v = await ctx.approve(await ctx.open(v))
  assert(v.ready)
  ctx.restart({ renderer: 'next-template' })
  v = await ctx.open(v)
  assert(!v.ready)
  assert.equal(v.approved, 0)
  assert.equal((await ctx.run(author, 'list')).systems.length, 3)
})

test('initial and renewed page approvals without a text change only update the selected page header', async (t) => {
  const ctx = fixture(t, { renderer: 'one' })
  const { adapter } = ctx.system
  const before = adapter.target()
  const initial = await ctx.run(author, 'create', {
    title: 'Erstprüfung',
    system: 'pilot',
    page,
    include: true,
  })
  assert.equal(initial.needed, 1)
  assert.equal(initial.changes.length, 0)
  assert.equal(initial.selected.included, true)
  await ctx.act(publisher, 'integrate', await ctx.approve(initial))
  const accepted = adapter.target()
  for (const [path, bytes] of before.files) {
    if (path === file) assert(accepted.files.get(path).includes('status: checked'))
    else assert.deepEqual(accepted.files.get(path), bytes)
  }
  ctx.restart({ renderer: 'two' })
  let next = await start(ctx)
  assert.equal(next.selected.status, 'clarify')
  assert.equal(next.needed, 0)
  await assert.rejects(ctx.act(reviewer, 'includePage', next))
  next = await ctx.act(author, 'includePage', next)
  assert.equal(next.needed, 1)
  next = await ctx.act(author, 'excludePage', next)
  assert.equal(next.needed, 0)
  next = await ctx.act(author, 'includePage', next)
  next = await ctx.approve(next)
  assert.equal(next.selected.status, 'checked')
  await ctx.act(publisher, 'integrate', next)
  const actual = ctx.studio.approvedTarget(ctx.studio.systems.get('pilot'), adapter.target().files)
  assert.equal(actual.pages.length, before.files.size - 1)
  assert.notEqual(accepted.stamp, actual.stamp)
  assert.equal(
    accepted.files.get(file).toString().split('<!--')[1],
    actual.files.get(file).toString().split('<!--')[1],
  )
})
