import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { join } from 'node:path'
import { writeFileSync } from 'node:fs'
import { deploymentAdapter, providerAdapter } from '../server/integrations.mjs'
import { fixture, temporary, page, author, publisher } from './helpers.mjs'
import { repository } from './git-helpers.mjs'
import { id } from '../server/files.mjs'

async function gateway(t, respond) {
  const key = id()
  const context = { project: 'tests', system: 'pilot' }
  const tokenFile = join(temporary(t), 'secret')
  writeFileSync(tokenFile, key)
  const server = createServer(async (req, res) => {
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    const data = JSON.parse(Buffer.concat(chunks))
    assert.equal(req.headers.authorization, 'Bearer ' + key)
    const body = respond(data, req.headers['idempotency-key'])
    res.writeHead(body ? 200 : 503, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ ...context, ...body }))
  }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  return [{ url: 'http://127.0.0.1:' + server.address().port + '/', tokenFile }, context]
}

test('deployment failure and idempotent retry never repeat integration; only active digest confirms publication', async (t) => {
  const keys = []
  let ok = false
  const deploy = deploymentAdapter(
    ...(await gateway(t, (input, key) => {
      if (input.action === 'deploy') {
        keys.push(key)
        return { accepted: true, revision: input.revision }
      }
      return { active: ok ? input.revision : 'previous' }
    })),
  )
  const ctx = fixture(t, { editor: true, integrations: { pilot: { deploy } } })
  let v = await ctx.run(author, 'create', { title: 'Publish', system: 'pilot', page })
  v = await ctx.act(author, 'edit', v, { section: 'notes', text: 'Änderung' })
  v = await ctx.approve(v)
  v = await ctx.act(publisher, 'integrate', v, { deploy: true })
  assert.equal(v.draft.state, 'integrated')
  assert(v.draft.delivery.error)
  const before = ctx.system.adapter.target().stamp
  ok = true
  v = await ctx.act(publisher, 'publish', v)
  assert.equal(v.draft.state, 'published')
  const next = await ctx.run(author, 'create', { system: 'pilot', page, title: 'Neue Prüfung' })
  assert.equal(next.targetPublished, true)
  ok = false
  ctx.studio.activeOutputs.clear()
  assert.equal((await ctx.open(next)).targetPublished, false)
  assert.equal(keys.length, 2)
  assert.equal(keys[0], keys[1])
  assert.equal(ctx.system.adapter.target().stamp, before)
})
test('external provider: mixed proposal, exact scope, duplicate request, missing permission, outage, confirmed merge', async (t) => {
  let request,
    available = true,
    approved = false,
    scope
  const provider = providerAdapter(
    ...(await gateway(t, (input) => {
      if (input.action === 'submit') {
        request = input
        return { id: 'pr42', commit: input.commit, expected: input.expected }
      }
      if (!available) return null
      return {
        ...input,
        state: 'merged',
        permissionsVerified: approved,
        checksPassed: true,
        humanApproval: true,
        scope,
      }
    })),
  )
  const repo = repository(t, { mode: 'proposal', provider })
  repo.change()
  writeFileSync(join(repo.cwd, 'other-system.js'), 'private')
  repo.send('Mixed')
  const ctx = fixture(t, { system: repo.system })
  let v = await ctx.run(author, 'create', { title: 'Mixed', system: 'pilot', page, input: 'incoming' })
  v = await ctx.approve(v)
  const op = id()
  const result = await ctx.act(publisher, 'integrate', v, { op })
  assert.equal((await ctx.act(publisher, 'integrate', v, { op })).draft.proposal.id, 'pr42')
  assert(!repo.raw('ls-tree', '-r', request.commit).includes('other-system.js'))
  assert.equal(request.actor, publisher.id)
  assert.equal((await ctx.act(publisher, 'checkProposal', result)).draft.state, 'submitted')
  repo.git('fetch', 'origin')
  repo.git('push', 'origin', 'refs/remotes/origin/' + request.head + ':refs/heads/main')
  available = false
  await assert.rejects(ctx.act(publisher, 'checkProposal', result), /Bestätigung/)
  available = true
  approved = true
  scope = 'different'
  assert.equal((await ctx.act(publisher, 'checkProposal', result)).draft.state, 'submitted')
  scope = request.scope
  assert.equal((await ctx.act(publisher, 'checkProposal', result)).draft.state, 'integrated')
})
test('a verified external closure archives the suggestion without losing it or implicitly resubmitting it', async (t) => {
  let confirmed = false
  const provider = providerAdapter(
    ...(await gateway(t, (input) =>
      input.action === 'submit'
        ? { id: 'pr21', commit: input.commit, expected: input.expected }
        : { ...input, id: confirmed ? 'pr21' : 'other', state: 'closed' },
    )),
  )
  const repo = repository(t, { mode: 'proposal', provider })
  repo.change('Korrektur')
  const source = repo.send('Änderung')
  const ctx = fixture(t, { system: repo.system })
  let v = await ctx.run(author, 'create', { title: 'Vorschlag', system: 'pilot', page, input: 'incoming' })
  v = await ctx.act(publisher, 'integrate', await ctx.approve(v))
  v = await ctx.open(v)
  assert.equal(v.draft.state, 'submitted')
  confirmed = true
  v = await ctx.open(v)
  assert.equal(v.draft.state, 'closed')
  v = await ctx.act(author, 'reopen', v)
  assert.equal(v.draft.state, 'active')
  assert.equal(v.ready, false)
  assert.match(v.versions.incoming.page.sections[0].text, /Korrektur/)
  assert.equal(repo.raw('rev-parse', 'incoming'), source)
  assert.equal(repo.raw('rev-parse', 'main'), repo.start)
})
test('combined approval and release requires a complete verified set and a separate deployment proof', async (t) => {
  let calls = 0
  const deploy = async (draft) => {
    calls++
    return { active: draft.integrated }
  }
  const ctx = fixture(t, { editor: true, integrations: { pilot: { deploy } } })
  let v = await ctx.run(author, 'create', { title: 'Approved', system: 'pilot', page })
  v = await ctx.act(author, 'edit', v, { section: 'notes', text: 'New' })
  v = await ctx.act(author, 'edit', v, { page: 'pilot-layout-start', section: 'notes', text: 'Related' })
  await assert.rejects(ctx.act(publisher, 'approve', v, { seen: v.proof, deploy: true }), /weiteren Seiten/)
  assert.equal(calls, 0)
  v = await ctx.approve(v)
  v = await ctx.open(v, { page: v.rows.find((p) => p.required && !p.approval).id })
  v = await ctx.act(publisher, 'approve', v, { seen: v.proof, deploy: true })
  assert.equal(v.draft.state, 'published')
  assert.equal(calls, 1)
  assert.equal(v.draft.delivery.active, ctx.system.adapter.target().stamp)
})
test('a new renderer invalidates an already integrated deployment before any external call', async (t) => {
  let calls = 0
  const deploy = async (draft) => {
    calls++
    return { active: draft.integrated }
  }
  const ctx = fixture(t, { editor: true, integrations: { pilot: { deploy } }, renderer: 'preview-1' })
  let v = await ctx.run(author, 'create', { title: 'Protected', system: 'pilot', page })
  v = await ctx.act(author, 'edit', v, { section: 'notes', text: 'Prüfung' })
  v = await ctx.act(publisher, 'integrate', await ctx.approve(v))
  ctx.restart({ renderer: 'preview-2' })
  await assert.rejects(ctx.act(publisher, 'publish', v), /Freigaben/)
  assert.equal(calls, 0)
})
test('outage and lost deploy reply are resolved using the independently confirmed active revision and commit', async (t) => {
  let active = 'a'.repeat(64)
  const calls = []
  const deploy = deploymentAdapter(
    ...(await gateway(t, (input) => {
      calls.push(input.action)
      if (input.action === 'deploy') return { accepted: false }
      return { active, commit: 'head' }
    })),
  )
  const draft = { id: 'demo', integrated: 'b'.repeat(64), commit: 'head' }
  assert.equal((await deploy(draft)).previous, active)
  active = draft.integrated
  assert.equal((await deploy({ ...draft, commit: 'other' })).active, undefined)
  assert.equal((await deploy(draft)).active, active)
  assert.deepEqual(calls, ['deploy', 'active', 'deploy', 'active', 'deploy', 'active'])
})
