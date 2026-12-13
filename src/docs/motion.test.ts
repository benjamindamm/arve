import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  motionIssue,
  progress,
  lanes,
  type Timing,
  type Roles,
} from './motion-data'
import { arveRegistry } from '../modules/native'
import { projectModuleContent } from '../modules/content-state'

const linear = { startX: 0, startY: 0, endX: 1, endY: 1 }
const ease = { startX: 0.2, startY: 0, endX: 0, endY: 1 }
const common = {
  title: 'Zeitprobe',
  alternativeText: 'Drei Strecken',
  revision: '1.0.0',
  slowFactor: 4,
}
const duration: Timing = {
  ...common,
  blockType: 'motionDuration',
  ...ease,
  samples: [150, 300, 600].map((n) => ({ label: String(n), duration: n })),
}
const curves: Timing = {
  ...common,
  blockType: 'motionCurves',
  duration: 600,
  samples: [
    { label: 'Linear', ...linear },
    { label: 'Abbremsen', ...ease },
  ],
}
const roles: Roles = {
  ...common,
  blockType: 'motionRoles',
  samples: ['Kontakt', 'Adresse'].map((label) => ({
    label,
    trigger: 'Öffnen',
    before: 'Zu',
    after: 'Offen',
    meaning: 'Details sichtbar',
    reduced: 'Direkt anzeigen',
  })),
}
test('A shared clock gives the same endpoint and different intermediate positions', () => {
  for (const block of [duration, curves, roles])
    assert.equal(motionIssue(block), undefined)
  const run = (block: Timing, ms: number) =>
    lanes(block).map((row) => progress(row.curve, ms / row.duration))
  assert.deepEqual(
    run(duration, 300).map((v) => v === 1),
    [true, true, false],
  )
  assert.deepEqual(run(curves, 600), [1, 1])
  assert.deepEqual(run(curves, 0), [0, 0])
  const [a, b] = run(curves, 300)
  assert(Math.abs(a - 0.5) < 0.0001 && b > a)
})
test('Invalid and indistinguishable samples are rejected', () => {
  for (const invalid of [0, NaN, Infinity, -2])
    assert(motionIssue({ ...curves, duration: invalid }))
  assert(motionIssue({ ...duration, endX: 1.5 }))
  assert(
    motionIssue({
      ...duration,
      samples: duration.samples.map((r) => ({ ...r, duration: 100 })),
    }),
  )
  assert(motionIssue({ ...roles, revision: '2.0.0' }))
  assert(
    motionIssue({
      ...roles,
      samples: roles.samples.map((r) => ({ ...r, trigger: '' })),
    }),
  )
  assert(
    motionIssue({
      ...curves,
      samples: [
        curves.samples[0],
        { ...linear, startX: 0.2, startY: 0.2, label: 'Gleich' },
      ],
    }),
  )
})
test('Semantic fallback preserves roles and timing even without the module', () => {
  const [page] = projectModuleContent(
    [{ content: [duration, curves, roles] }],
    { configurationPublished: true, revision: null, modules: [] },
  )
  for (const [i, b] of page.content.entries()) {
    assert.equal(arveRegistry.blockOwner(b.blockType), 'arve.motion-specimens')
    assert.match(
      (b as any).moduleAlternative,
      [/300 ms/, /Abbremsen/, /Direkt anzeigen/][i],
    )
  }
})
