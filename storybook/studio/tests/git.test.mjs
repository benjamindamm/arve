import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { writeFileSync, readFileSync } from 'node:fs'
import { fixture, author, publisher, page, file } from './helpers.mjs'
import { repository } from './git-helpers.mjs'
import { id } from '../server/files.mjs'
const create = (ctx, input = 'incoming') =>
  ctx.run(author, 'create', { title: 'Vorschlag', page, input, system: 'pilot' })

test('existing branch · file selection, scope, history, rejection, separate proposal, no checkout changes', async (t) => {
  const repo = repository(t)
  repo.change()
  repo.change('Rejected', 'layout/start.md')
  writeFileSync(join(repo.cwd, 'code.txt'), 'out of scope')
  const head = repo.send('Two changes')
  writeFileSync(join(repo.cwd, 'unrelated'), 'mine')
  const ctx = fixture(t, { system: repo.system })
  let v = await create(ctx)
  assert.equal(v.needed, 2)
  assert.match(v.draft.external, /1 weitere/)
  const history = await ctx.act(author, 'history', v)
  assert.equal(history.length, 2)
  assert.equal(history[1].id, repo.start)
  v = await ctx.open(v, { page: 'pilot-layout-start' })
  v = await ctx.act(publisher, 'select', v, { choice: 'keep' })
  v = await ctx.open(v, { page })
  v = await ctx.approve(v)
  assert(v.ready)
  v = await ctx.act(publisher, 'integrate', v)
  assert.equal(v.draft.status, 'Übernommen')
  assert.equal(repo.raw('rev-parse', 'incoming'), head)
  assert.equal(repo.git('rev-parse', 'HEAD'), head)
  assert.equal(repo.raw('show', 'main:code.txt'), 'unrelated')
  assert(!repo.raw('show', 'main:' + repo.prefix + '/layout/start.md').includes('Rejected'))
  assert.match(repo.raw('show', 'main:' + repo.prefix + '/' + file), /External/)
  assert.equal(repo.raw('branch', '--list', 'arve/review-*').split('\n').length, 1)
  assert.equal(readFileSync(join(repo.cwd, 'unrelated'), 'utf8'), 'mine')
})

test('selective restore and new edits never overwrite other sections, disappeared branch stays gone', async (t) => {
  const repo = repository(t)
  repo.change()
  repo.change('Must stay', 'layout/start.md')
  repo.send('Later')
  const ctx = fixture(t, { system: repo.system })
  let v = await create(ctx)
  v = await ctx.act(author, 'restore', v, { version: repo.start })
  assert.doesNotMatch(v.versions.incoming.page.sections[0].text, /External/)
  assert.equal(v.needed, 1)
  assert.equal(v.rows.find((p) => p.id === 'pilot-layout-start').required, true)
  v = await ctx.act(author, 'discardRestore', v)
  assert.equal(v.needed, 2)
  repo.git('push', 'origin', ':incoming')
  v = await ctx.open(v)
  assert.match(v.errors[0], /extern entfernt/)
  assert(!repo.raw('branch', '--list', 'incoming'))
})
test('external Git updates, rejected stale write, repeated saves and lost push response', async (t) => {
  const repo = repository(t)
  repo.change()
  repo.send('Initial edit')
  const ctx = fixture(t, { system: repo.system, editor: true })
  let v = await create(ctx)
  const adapter = repo.adapter
  const original = adapter.run.bind(adapter)
  v = await ctx.act(author, 'edit', v, { section: 'notes', text: 'My correction' })
  repo.change('Parallel', 'layout/start.md')
  repo.send('Parallel change')
  await assert.rejects(ctx.act(author, 'sync', v), /neueren Stand/)
  v = await ctx.open(v)
  const op = id()
  let interrupted = 0
  adapter.run = async (args, opt) => {
    const result = await original(args, opt)
    if (args[0] === 'push' && !interrupted++) throw Error('Response lost')
    return result
  }
  const result = await ctx.act(author, 'sync', v, { op })
  assert.equal(result.edits.length, 0)
  const hash = repo.raw('rev-parse', 'incoming')
  assert.match(repo.raw('show', 'incoming:' + repo.prefix + '/' + file), /My correction/)
  await ctx.act(author, 'sync', v, { op })
  assert.equal(repo.raw('rev-parse', 'incoming'), hash)
  assert.equal(repo.raw('rev-list', '--count', 'incoming'), '4')
  repo.git('pull', '--ff-only', 'origin', 'incoming')
  repo.change('External again')
  repo.send('Later')
  v = await ctx.open(v)
  assert.match(v.versions.incoming.page.sections[0].text, /External again/)
  assert.equal(v.needed, 2)
})
test('new branch, no provider or implicit integration, no commit for an unchanged source', async (t) => {
  const repo = repository(t, { mode: 'proposal' })
  const ctx = fixture(t, { system: repo.system, editor: true })
  let v = await create(ctx, null)
  const branch = 'arve/draft-' + v.draft.id
  v = await ctx.act(author, 'sync', v)
  assert.equal(repo.raw('rev-parse', branch), repo.start)
  v = await ctx.act(author, 'edit', v, { section: 'notes', text: 'Proposal' })
  v = await ctx.approve(v)
  v = await ctx.act(publisher, 'integrate', v)
  assert.equal(v.draft.state, 'submitted')
  assert.equal(repo.raw('rev-parse', 'main'), repo.start)
  const checked = await ctx.act(publisher, 'checkProposal', v)
  assert.match(checked.draft.proposal.message, /steht aus/)
  repo.git('fetch', 'origin')
  repo.git('push', 'origin', 'refs/remotes/origin/' + v.draft.proposal.head + ':refs/heads/main')
  const result = await ctx.act(publisher, 'checkProposal', checked)
  assert.equal(result.draft.state, 'integrated')
})

test('resume an already confirmed team save after process loss and newer remote work', async (t) => {
  const repo = repository(t)
  repo.change()
  repo.send('External work')
  const ctx = fixture(t, { system: repo.system, editor: true })
  let v = await ctx.act(author, 'edit', await create(ctx), { section: 'notes', text: 'Studio correction' })
  const saved = repo.adapter.send.bind(repo.adapter)
  repo.adapter.send = async (...args) => {
    await saved(...args)
    throw Error('Simulated interruption before receipt')
  }
  const op = id()
  await assert.rejects(ctx.act(author, 'sync', v, { op }), /interruption/)
  repo.adapter.send = saved
  const head = repo.raw('rev-parse', 'incoming')
  repo.git('pull', '--ff-only', 'origin', 'incoming')
  repo.change('newer contribution', 'layout/start.md')
  const newest = repo.send('Update')
  ctx.restart()
  const recovered = await ctx.act(author, 'sync', v, { op })
  assert(!recovered.edits.length)
  assert.equal(repo.raw('rev-parse', 'incoming'), newest)
  assert.equal(repo.raw('rev-parse', 'incoming^'), head)
  v = await ctx.open(v)
  assert.equal(v.needed, 2)
  assert.equal(v.versions.incoming.page.sections[0].text, 'Studio correction')
  assert(!v.errors.length)
})
test('restore only the chosen section of a quoted page ID with later changes in an adjacent section', async (t) => {
  const original = (await import('./helpers.mjs')).seed()
  const old = original
    .get(file)
    .toString()
    .replace('id: ' + page, 'id: "' + page + '"')
    .replace('<!-- section: notes -->', '<!-- section: task -->\n\nAufgabe A\n\n<!-- section: notes -->')
  original.set(file, Buffer.from(old))
  const repo = repository(t, { files: original })
  writeFileSync(join(repo.content, file), old.replace('Aufgabe A', 'Aufgabe B') + '\nSpätere Notiz\n')
  repo.send('Both paragraphs')
  const ctx = fixture(t, { system: repo.system })
  let v = await create(ctx)
  v = await ctx.act(author, 'restore', v, { version: repo.start, section: 'task' })
  assert.equal(v.versions.incoming.page.sections[0].text, 'Aufgabe A')
  assert.match(v.versions.incoming.page.sections[1].text, /Spätere Notiz/)
})
test('an external target with the same handbook and unreviewed code cannot count as the reviewed integration', async (t) => {
  const repo = repository(t, { mode: 'proposal' })
  repo.change()
  repo.send('External work')
  const ctx = fixture(t, { system: repo.system })
  let v = await ctx.act(publisher, 'integrate', await ctx.approve(await create(ctx)))
  repo.git('fetch', 'origin')
  repo.git('switch', '-c', 'external', 'origin/' + v.draft.proposal.head)
  writeFileSync(join(repo.cwd, 'other.js'), 'extra')
  repo.send('Also changed another system', 'main')
  v = await ctx.open(v)
  assert.equal(v.draft.state, 'submitted')
  assert.match(v.draft.proposal.message, /neue Prüfung/)
})

test('an interrupted proposal is never resubmitted by opening, polling or a reviewer', async (t) => {
  const calls = []
  const provider = {
    submit(proposal, user, draft, op) {
      calls.push({ actor: user.id, op })
      if (calls.length === 1) throw Error('network interruption')
      return { id: 'restored', message: 'submitted' }
    },
    status() {
      return { approved: false, message: 'waiting' }
    },
  }
  const repo = repository(t, { mode: 'proposal', provider })
  repo.change()
  repo.send('Propose')
  const ctx = fixture(t, { system: repo.system })
  let v = await ctx.approve(await create(ctx))
  const op = id()
  await assert.rejects(ctx.act(publisher, 'integrate', v, { op }), /network interruption/)
  ctx.restart()
  v = await ctx.act(author, 'open', v, { refresh: true })
  assert.equal(v.draft.proposal.retry, op)
  await ctx.act(publisher, 'poll', v)
  await assert.rejects(ctx.act(author, 'checkProposal', v), /Antrag/)
  assert.equal(calls.length, 1)
  v = await ctx.act(publisher, 'checkProposal', v)
  assert.equal(v.draft.proposal.id, 'restored')
  assert.equal(calls.length, 2)
  assert.deepEqual(calls[1], calls[0])
  assert.equal(repo.raw('rev-parse', 'main'), repo.start)
  repo.adapter.provider = undefined
  assert.throws(() => ctx.restart(), /Adapterwechsel/)
})
test('Git pushes run without local hooks or workspace credentials', async (t) => {
  const repo = repository(t)
  await repo.adapter.setup()
  const { mkdirSync } = await import('node:fs')
  const hooks = join(repo.adapter.repo, 'hooks')
  mkdirSync(hooks, { recursive: true })
  writeFileSync(join(hooks, 'pre-push'), '#!/bin/sh\nexit 1\n', { mode: 0o700 })
  repo.change()
  repo.send('Propose')
  const ctx = fixture(t, { system: repo.system })
  const v = await ctx.act(publisher, 'integrate', await ctx.approve(await create(ctx)))
  assert.equal(v.draft.state, 'integrated')
  assert.equal(repo.raw('log', '-1', '--format=%ae'), 'publisher@arve.invalid')
  assert.equal(repo.raw('log', '-1', '--format=%ce'), 'studio@arve.invalid')
})

test('deletion after the last fetch cannot recreate a removed branch on save', async (t) => {
  const repo = repository(t)
  repo.change()
  repo.send('First')
  const ctx = fixture(t, { system: repo.system, editor: true })
  const edited = await ctx.act(author, 'edit', await create(ctx), {
    section: 'notes',
    text: 'Local correction',
  })
  const run = repo.adapter.run.bind(repo.adapter)
  repo.adapter.run = async (args, opt) => {
    if (args[0] === 'push') repo.git('push', 'origin', ':incoming')
    return run(args, opt)
  }
  await assert.rejects(ctx.act(author, 'sync', edited), /extern entfernt/)
  assert.equal(repo.raw('branch', '--list', 'incoming'), '')
})

for (const duringPush of [false, true])
  test(
    'concurrent source update ' + (duringPush ? 'during' : 'before') + ' the final direct push',
    async (t) => {
      const repo = repository(t)
      repo.change('Selected')
      repo.send('First')
      let deployments = 0
      const ctx = fixture(t, {
        system: repo.system,
        integrations: {
          pilot: {
            deploy: async () => {
              deployments++
              return {}
            },
          },
        },
      })
      const approved = await ctx.approve(await create(ctx))
      const run = repo.adapter.run.bind(repo.adapter)
      const change = () => {
        repo.change('New contribution')
        repo.send('Newer')
      }
      repo.adapter.run = async (args, opt) => {
        if (duringPush && args[0] === 'push' && args.at(-1).endsWith('/main')) change()
        const result = await run(args, opt)
        if (!duringPush && args[0] === 'push' && args.at(-1).includes('arve/review-')) change()
        return result
      }
      const integrate = ctx.act(publisher, 'integrate', approved, { deploy: true })
      if (duringPush) {
        const v = await integrate
        assert.equal(v.draft.state, 'integrated')
        assert(v.draft.followUp)
        assert(!repo.raw('show', 'main:' + repo.prefix + '/' + file).includes('New contribution'))
        await assert.rejects(ctx.act(publisher, 'publish', v), /erneut prüfen/)
      } else {
        await assert.rejects(integrate, /aktualisiert/)
        assert.equal(repo.raw('rev-parse', 'main'), repo.start)
        const v = await ctx.open(approved)
        assert.equal(v.draft.state, 'active')
        assert(!v.ready)
      }
      assert.match(repo.raw('show', 'incoming:' + repo.prefix + '/' + file), /New contribution/)
      assert.equal(deployments, 0)
    },
  )

test('a real Git content conflict is decided visually from the same three revisions', async (t) => {
  const repo = repository(t)
  repo.change('Entwurf speichern')
  repo.send('Proposal')
  const ctx = fixture(t, { system: repo.system })
  const draft = await create(ctx)
  repo.git('switch', 'main')
  repo.change('Speichern')
  repo.send('Original', 'main')
  repo.git('switch', 'incoming')
  assert.throws(() => repo.git('merge', 'main'))
  assert.match(repo.git('status', '--porcelain'), /^UU /)
  repo.git('merge', '--abort')
  let view = await ctx.open(draft)
  assert.equal(view.open, 1)
  const item = view.changes.find((c) => c.conflict)
  assert.equal(item.decision, 'open')
  view = await ctx.act(publisher, 'select', view, { key: item.key, choice: 'take' })
  await ctx.act(publisher, 'integrate', await ctx.approve(view))
  assert.match(repo.raw('show', 'main:' + repo.prefix + '/' + file), /Entwurf speichern$/)
  assert.equal(repo.git('status', '--porcelain'), '')
})
