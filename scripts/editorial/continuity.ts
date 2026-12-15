import { mkdirSync, readFileSync, writeFileSync, renameSync, rmdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { createHash, randomUUID } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { fingerprint } from '../../src/editorial/evidence'
import { widths, type Index } from '../../src/editorial/continuity'
import { key, plan, reverseIndex, digestPattern, type Bundle, type Inventory } from './output-report'
import { capture, difference, openBrowser } from './output-browser.mjs'

const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'))
const save = (path: string, data: unknown) =>
  writeFileSync(path, JSON.stringify(data, null, 2), { mode: 0o600, flag: 'wx' })
function checkImages(dir: string, bundle: Bundle) {
  for (const capture of Object.values(bundle.captures))
    for (const view of capture.views) {
      assert(digestPattern.test(view.image))
      const file = readFileSync(join(dir, 'images', view.image + '.png'))
      assert.equal(createHash('sha256').update(file).digest('hex'), view.image)
    }
}
type Report = ReturnType<typeof plan>
type Operation = { action: 'apply'; report: Report; live: Inventory } | { action: 'revoke'; run: string }

export function activate(dir: string, operation: Operation, confirm: string, actor: string) {
  assert(actor.trim() && confirm && dir)
  mkdirSync(dir, { recursive: true, mode: 0o700 })
  const lock = join(dir, '.lock')
  mkdirSync(lock)
  try {
    const path = join(dir, 'active.json')
    const previous = existsSync(path) ? read(path) : undefined
    if (previous) assert.equal(previous.digest, fingerprint(previous.index))
    const index: Index = previous?.index ?? { schema: 1, entries: {} }
    const history = previous?.history ?? []
    const run = operation.action === 'apply' ? operation.report.run : operation.run
    const existing = history.find((h: any) => h.run === run && h.action === operation.action)
    const skipped: string[] = []
    if (operation.action === 'apply') {
      const { report, live } = operation
      assert.equal(confirm, fingerprint(report))
      assert(report.schema === 1 && report.build === live.build && report.artifact === live.artifact)
      assert(!history.some((h: any) => h.run === run && h.action === 'revoke'))
      if (existing) {
        assert.equal(existing.confirm, confirm)
        return existing
      }
      const valid = new Set(live.rows.filter((r) => r.checked && !r.missing.length).map(key))
      for (const [k, e] of Object.entries(report.entries)) {
        assert.equal(e.run, run)
        assert.equal(k, fingerprint(e.target))
        if (!valid.has(k)) {
          skipped.push(k)
          continue
        }
        index.entries[k] = e
      }
    } else {
      assert.equal(confirm, run)
      if (existing) return existing
      assert(history.some((h: any) => h.run === run && h.action === 'apply'))
      for (const [k, e] of Object.entries(index.entries)) if (e.run === run) delete index.entries[k]
    }
    const record = {
      run,
      action: operation.action,
      confirm,
      actor,
      date: new Date().toISOString(),
      skipped,
      ...(operation.action === 'apply'
        ? {
            artifact: operation.report.artifact,
            snapshot: operation.report.snapshot,
            build: operation.report.build,
            reference: operation.report.reference,
          }
        : {}),
    }
    const tmp = join(dir, randomUUID() + '.tmp')
    save(tmp, { index, digest: fingerprint(index), history: [...history, record] })
    renameSync(tmp, path)
    return record
  } finally {
    rmdirSync(lock)
  }
}

async function main() {
  const [cmd, ...args] = process.argv.slice(2)
  const [file, a, b, c] = args
  const dir = process.env.ARVE_CONTINUITY_DIR!
  assert(dir, 'ARVE_CONTINUITY_DIR fehlt')
  if (cmd === 'capture') {
    const inventory: Inventory = read(file)
    const previous: Bundle | undefined = c ? read(c) : undefined
    const bundle: Bundle = { inventory, captures: {}, dependencies: reverseIndex(inventory.rows) }
    const started = Date.now()
    let reused = 0
    const session = await openBrowser(a, process.env.ARVE_BROWSER_STATE)
    try {
      for (const row of inventory.rows.filter((r) => r.checked)) {
        const k = key(row)
        const cached = previous?.captures[k]
        if (
          previous?.inventory.snapshot === inventory.snapshot &&
          previous.inventory.artifact === inventory.artifact &&
          cached?.environment === session.environment &&
          !cached?.error
        ) {
          bundle.captures[k] = cached!
          reused++
          continue
        }
        try {
          assert(!row.missing.length)
          bundle.captures[k] = await capture(session, row.route, dir, widths, inventory.build)
        } catch {
          bundle.captures[k] = {
            environment: session.environment,
            views: [],
            error: 'Ausgabe nicht reproduzierbar',
          }
        }
      }
      checkImages(dir, bundle)
      save(b, bundle)
      console.log(
        JSON.stringify({
          elapsedMs: Date.now() - started,
          reused,
          total: Object.keys(bundle.captures).length,
          unknown: Object.values(bundle.captures).filter((c) => c.error).length,
        }),
      )
    } finally {
      await session.browser.close()
    }
  } else if (cmd === 'plan') {
    const before: Bundle | undefined = a === '-' ? undefined : read(a)
    const after: Bundle = read(file)
    if (before) checkImages(dir, before)
    checkImages(dir, after)
    const report = plan(before, after, c ? read(c) : {}, randomUUID())
    for (const entry of Object.values(report.entries))
      for (const finding of entry.findings)
        if (finding.before !== finding.after)
          finding.diff = await difference(dir, finding.before, finding.after)
    save(b, report)
    console.log(
      Object.fromEntries(
        [...new Set(report.cases.map((c) => c.status))].map((status) => [
          status,
          report.cases.filter((c) => c.status === status).length,
        ]),
      ),
    )
    console.log(
      report.run,
      fingerprint(report),
      report.cases.length,
      'Fälle',
      report.excluded,
      'ausgeschlossen',
    )
  } else if (cmd === 'apply')
    console.log(activate(dir, { action: 'apply', report: read(file), live: read(a) }, b, c))
  else if (cmd === 'revoke') console.log(activate(dir, { action: 'revoke', run: file }, file, a))
  else if (cmd === 'audit') {
    const full: Bundle = read(file),
      incremental: Bundle = read(a)
    assert.equal(fingerprint(full.inventory), fingerprint(incremental.inventory))
    let missing = false
    try {
      checkImages(dir, full)
      checkImages(dir, incremental)
    } catch {
      missing = true
    }
    const expected = fingerprint(reverseIndex(full.inventory.rows))
    const corrupt = missing || !incremental.dependencies || fingerprint(incremental.dependencies) !== expected
    const changed = full.inventory.rows.filter(
      (r) =>
        r.checked &&
        (corrupt ||
          !full.captures[key(r)] ||
          !incremental.captures[key(r)] ||
          full.captures[key(r)].error ||
          fingerprint(full.captures[key(r)]) !== fingerprint(incremental.captures[key(r)])),
    )
    if (changed.length) {
      const report = plan(undefined, full, {}, randomUUID())
      const active = existsSync(join(dir, 'active.json'))
        ? read(join(dir, 'active.json'))
        : { index: { entries: {} } }
      for (const row of changed) {
        const e = active.index.entries[key(row)]
        if (e)
          report.entries[key(row)] = {
            ...e,
            state: 'unknown',
            run: report.run,
            reasons: ['Kontrolllauf abweichend'],
            findings: [],
          }
      }
      activate(dir, { action: 'apply', report, live: full.inventory }, fingerprint(report), 'Vollprüfung')
      throw Error('Abweichende Ergebnisse gesperrt: ' + changed.length)
    }
    console.log('Vollprüfung stimmt überein', full.inventory.rows.length)
  } else throw Error('capture | plan | apply | revoke | audit')
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) void main()
