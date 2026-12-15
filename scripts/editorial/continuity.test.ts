import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { pageCheck, target, widths, type Index } from '../../src/editorial/continuity'
import { fingerprint } from '../../src/editorial/evidence'
import { contentHash } from '../../src/editorial/publication'
import { compareViews, plan, key, type Bundle, type Row, type Capture } from './output-report'
import { activate } from './continuity'
import { continuityStore } from '../../src/access/continuity'
import { attachEvidence } from '../../src/access/approval-evidence'
import { evidenceResolver } from '../../src/access/output-evidence'

const h = fingerprint('old'),
  c = fingerprint('new')
const view = (): Capture => ({
  environment: h,
  views: widths.map((width) => ({
    width,
    region: 'Tabelle',
    semantics: h,
    geometry: h,
    keyboard: h,
    image: h,
  })),
})
const output = (build: string) => ({ dependencies: { build }, hash: fingerprint(build), unresolved: [] })
function scenario(id = 1, historical = false) {
  const data = {
    id,
    designSystem: id,
    updatedAt: 'v1',
    title: 'Dokument',
    _status: 'published',
    editorialStatus: 'checked',
  }
  const page = {
    ...data,
    publication: {
      reviewedHash: contentHash('pages', data),
      proof: historical
        ? null
        : { output: output('old'), systemRevision: 'a', approverKind: 'human', approverID: 5 },
    },
  }
  function bundle(build: string, revision: string): Bundle {
    const row: Row = {
      target: target(page, output(build), revision),
      source: h,
      route: '/example',
      checked: true,
      missing: [],
      dependencies: { build },
      group: 'event',
      approver: 5,
      evidence: { event: 5, actor: 5, version: 2, time: 'then' },
    }
    return {
      inventory: { schema: 1, snapshot: h, build, artifact: fingerprint(build), payload: '3', rows: [row] },
      captures: { [key(row)]: view() },
    }
  }
  const before = bundle('old', 'a'),
    after = bundle('new', 'b')
  return { page, before, after, k: key(after.inventory.rows[0]) }
}
test('independent store keeps equivalent approvals across three systems, rejects stale data and missing origins', () => {
  for (const id of [1, 2, 3]) {
    const { before, after, page } = scenario(id)
    const index: Index = plan(before, after, {}, 'r')
    assert(pageCheck(page, output('new'), 'b', index).valid)
    assert(!pageCheck({ ...page, title: 'Changed' }, output('new'), 'b', index).valid)
    assert(!pageCheck({ ...page, updatedAt: 'later' }, output('new'), 'b', index).valid)
    assert(!pageCheck({ ...page, designSystem: id + 1 }, output('new'), 'b', index).valid)
    assert(!pageCheck(page, output('new'), 'c', index).valid)
    assert(!pageCheck(page, { ...output('new'), unresolved: ['unknown'] }, 'b', index).valid)
    assert(!pageCheck(page, output('new'), 'b').valid)
    assert(pageCheck(page, output('old'), 'a').valid)
    before.inventory.snapshot = c
    assert.throws(() => plan(before, after, {}, 'r'))
  }
})
test('a single affected width, keyboard change, missing capture or variant are distinguished', () => {
  for (const field of ['geometry', 'semantics', 'keyboard', 'image'] as const) {
    const next = view()
    next.views[1][field] = c
    const result = compareViews(view(), next)
    assert.equal(result.state, 'changed')
    assert.equal(result.findings.length, 1)
    assert.match(result.findings[0].reason, /Tabelle · 390 px/)
  }
  const partial = view()
  partial.views.pop()
  assert.equal(compareViews(view(), partial).state, 'unknown')
  assert.equal(compareViews(view(), undefined).state, 'unknown')
})
test('legacy adoption is explicit, atomic, repeatable and reversible without affecting newer approvals', async (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'arve-transfer-'))
  const previous = process.env.ARVE_CONTINUITY_DIR
  process.env.ARVE_CONTINUITY_DIR = dir
  t.after(() => {
    rmSync(dir, { recursive: true, force: true })
    if (previous) process.env.ARVE_CONTINUITY_DIR = previous
    else delete process.env.ARVE_CONTINUITY_DIR
  })
  const { before, after, k, page } = scenario(1, true)
  const old = before.inventory.rows[0]
  const archive = {
    [k]: {
      ...old.evidence!,
      reference: fingerprint([before.inventory.artifact, old, view()]),
      human: true,
      authorized: true,
      notRevoked: true,
      fourEyesVerified: true,
      archive: 'sealed record',
    },
  }
  assert.equal(plan(before, after, {}, '1').cases[0].status, 'Entscheidung ungeklärt')
  assert.equal(plan(undefined, after, archive, '1').cases[0].status, 'Ausgabe ungeklärt')
  const report = plan(before, after, archive, '2')
  const apply = () =>
    activate(dir, { action: 'apply', report, live: after.inventory }, fingerprint(report), 'operator')
  assert.equal(report.cases[0].status, 'übernehmbar')
  assert.throws(() => activate(dir, { action: 'apply', report, live: after.inventory }, 'wrong', 'operator'))
  assert.equal(await continuityStore.read(), undefined)
  const stale = structuredClone(after.inventory)
  stale.rows[0].target.version = 'new draft'
  const staleReport = plan(before, after, archive, '1')
  assert.deepEqual(
    activate(dir, { action: 'apply', report: staleReport, live: stale }, fingerprint(staleReport), 'operator')
      .skipped,
    [k],
  )
  assert.deepEqual(apply(), apply())
  assert(pageCheck(page, output('new'), 'b', await continuityStore.read()).valid)
  activate(dir, { action: 'revoke', run: '2' }, '2', 'operator')
  assert(!pageCheck(page, output('new'), 'b', await continuityStore.read()).valid)
  assert.throws(apply)
  assert.equal(JSON.parse(readFileSync(join(dir, 'active.json'), 'utf8')).history.length, 3)
  writeFileSync(join(dir, 'active.json'), '{')
  assert.equal(await continuityStore.read(), undefined)
})
test('write adapter checks the current decision and refuses an agent even with matching output', async () => {
  const payload = { findByID: async () => ({ updatedAt: 'sys' }), find: async () => ({ docs: [] }) }
  const req: any = { payload, user: { id: 5, accountKind: 'human' } }
  const page = scenario().page
  const approved = {
    ...page,
    publication: {
      ...page.publication,
      reviewedAt: 't',
      proof: {
        ...page.publication.proof,
        output: await (await evidenceResolver(payload, 1))(page),
        systemRevision: 'sys',
        approverID: 5,
        approverKind: 'human',
      },
    },
  }
  const write = () => attachEvidence(req, 'pages', 1, approved, structuredClone(approved), false, true)
  await write()
  approved.publication.proof.systemRevision = 'stale'
  await assert.rejects(write(), { status: 409 })
  req.user.accountKind = 'agent'
  await assert.rejects(write(), { status: 403 })
})

test('changed output stays scoped to the original page and collapses multiple findings into one case', () => {
  const { before, after, k } = scenario()
  const other = scenario(2)
  for (const [bundle, extra] of [
    [before, other.before],
    [after, other.after],
  ]) {
    bundle.inventory.rows.push(...extra.inventory.rows)
    Object.assign(bundle.captures, extra.captures)
  }
  after.captures[k].views[0].image = c
  after.captures[k].views[1].geometry = c
  const report = plan(before, after, {}, 'comparison')
  assert.equal(report.cases.filter((c) => c.status === 'Ausgabe geändert').length, 1)
  assert.equal(report.entries[k].findings.length, 2)
  assert.equal(report.entries[other.k].state, 'equal')
  before.inventory.rows[0].target.output = c
  assert.equal(plan(before, after, {}, 'wrong baseline').cases[0].status, 'Ausgabe ungeklärt')
})
test('an unproven original, lost frame, revoked event or failed refresh cannot transfer a decision', () => {
  const { before, after, k } = scenario(1, true)
  const row = before.inventory.rows[0]
  const evidence = {
    ...row.evidence!,
    reference: fingerprint([before.inventory.artifact, row, view()]),
    human: true,
    authorized: true,
    notRevoked: true,
    fourEyesVerified: true,
    archive: 'record',
  }
  for (const flag of ['human', 'authorized', 'notRevoked', 'fourEyesVerified']) {
    const report = plan(before, after, { [k]: { ...evidence, [flag]: false } }, flag)
    assert.deepEqual(report.entries, {})
  }
  after.captures[k].error = 'Frame fehlt'
  assert.equal(plan(before, after, { [k]: evidence }, 'missing').entries[k].state, 'unknown')
  after.inventory.rows[0].mismatch = true
  assert.deepEqual(plan(before, after, { [k]: evidence }, 'content').entries, {})
})

test('a technical comparison cannot change an unapproved draft into an approved page', () => {
  const { before, after } = scenario()
  after.inventory.rows[0].checked = false
  const report = plan(before, after, {}, 'no approval')
  assert.equal(report.excluded, 1)
  assert.equal(report.cases.length, 0)
  assert.deepEqual(report.entries, {})
})
