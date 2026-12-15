import test from 'node:test'
import assert from 'node:assert/strict'
import { verifyReport } from './gate.mjs'
test('release evidence cannot be combined across runs, builds or backups', () => {
  const a = 'a'.repeat(40),
    b = 'b'.repeat(40),
    h = 'c'.repeat(64)
  const build = { artifact: h, lock: h, map: h, types: h, build: 'build', installed: '3' }
  const record = {
    commit: a,
    referenceCommit: b,
    fixture: h,
    recovered: h,
    run: '1',
    checks: {},
    versions: { candidate: build, reference: build },
    passed: ['recovery', 'loss', 'candidate_migrated_conflict', 'reference_migrated_conflict'],
    visual: [],
  }
  for (const mode of ['new', 'migrated'])
    for (const group of [
      'dashboard',
      'tree',
      'alpha-preview',
      'alpha-compare',
      'alpha-editor',
      'beta-preview',
      'beta-compare',
      'beta-editor',
    ])
      for (const width of [320, 390, 768, 1024, 1440])
        record.visual.push({ mode, name: group + '-' + width + '.png', accepted: true, fraction: 0 })
  for (const key of ['reference_new', 'candidate_new', 'reference_migrated', 'candidate_migrated']) {
    record.passed.push(key, key + '_http', key + '_browser')
    record.checks[key] = { run: '1', artifact: h, fixture: h }
  }
  for (const name of ['reference', 'candidate']) {
    const pages = Object.fromEntries(
      ['alpha', 'beta'].map((slug) => [
        slug,
        {
          environment: h,
          views: [320, 390, 768, 1024, 1440].map((width) => ({
            width,
            image: h,
            geometry: h,
            semantics: h,
            keyboard: h,
          })),
        },
      ]),
    )
    record.checks[name + '_migrated'].output = { fixture: h, artifact: h, run: '1', pages }
  }
  const verify = (r) => verifyReport(r, a, b, '1')
  verify(record)
  for (const step of record.passed)
    assert.throws(() => verify({ ...record, passed: record.passed.filter((s) => s !== step) }))
  for (const field of ['commit', 'run', 'referenceCommit', 'fixture', 'recovered', 'visual'])
    assert.throws(() => verify({ ...record, [field]: undefined }))
  const wrong = structuredClone(record)
  wrong.checks.candidate_migrated.output.pages.alpha.views[0].keyboard = 'a'.repeat(64)
  assert.throws(() => verify(wrong))
  record.checks.candidate_migrated.artifact = 'wrong'
  assert.throws(() => verify(record))
})
