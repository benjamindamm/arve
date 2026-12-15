import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

export function verifyReport(record, candidate, reference, run) {
  for (const id of [candidate, reference]) assert.match(id, /^[0-9a-f]{40}$/)
  assert.notEqual(reference, candidate)
  assert.equal(record.commit, candidate)
  assert.equal(record.referenceCommit, reference)
  assert(run && record.run === run)
  assert.match(record.fixture, /^[a-f0-9]{64}$/)
  for (const name of ['reference', 'candidate']) {
    const info = record.versions[name]
    assert(info.installed && info.build)
    for (const field of ['lock', 'types', 'map', 'artifact']) assert.match(info[field], /^[a-f0-9]{64}$/)
    for (const mode of ['new', 'migrated']) {
      const key = name + '_' + mode
      for (const step of ['', '_browser', '_http']) assert(record.passed.includes(key + step), key + step)
      assert.equal(record.checks[key].artifact, info.artifact)
      assert.equal(record.checks[key].run, run)
      if (mode === 'migrated') {
        assert.equal(record.checks[key].fixture, record.fixture)
        assert(record.passed.includes(key + '_conflict'))
        const evidence = record.checks[key].output
        assert(
          evidence &&
            evidence.fixture === record.fixture &&
            evidence.run === run &&
            evidence.artifact === info.artifact,
        )
        for (const slug of ['alpha', 'beta']) {
          const page = evidence.pages[slug]
          assert.match(page.environment, /^[a-f0-9]{64}$/)
          assert(!page.error)
          assert.deepEqual(
            page.views.map((v) => v.width),
            [320, 390, 768, 1024, 1440],
          )
          for (const view of page.views)
            for (const field of ['image', 'geometry', 'semantics', 'keyboard'])
              assert.match(view[field], /^[a-f0-9]{64}$/)
          assert.deepEqual(
            page,
            record.checks.reference_migrated.output.pages[slug],
            'Ungeklärte Ausgabe ' + slug,
          )
        }
      }
    }
  }
  assert(record.passed.includes('loss'))
  assert(record.passed.includes('recovery') && record.recovered === record.fixture)
  assert.equal(record.visual?.length, 80)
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
      for (const width of [320, 390, 768, 1024, 1440]) {
        const image = record.visual.find((v) => v.mode === mode && v.name === group + '-' + width + '.png')
        assert(
          image?.accepted === true &&
            Number.isFinite(image.fraction) &&
            image.fraction >= 0 &&
            image.fraction < 0.005,
        )
      }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [file, ...args] = process.argv.slice(2)
  verifyReport(JSON.parse(readFileSync(file)), ...args)
}
