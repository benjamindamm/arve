import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { evidenceResolver } from '../../src/access/output-evidence'
import { target } from '../../src/editorial/continuity'
import { fingerprint } from '../../src/editorial/evidence'
import { contentHash } from '../../src/editorial/publication'
import { pagePath } from '../../src/docs/systems'
import { readFileSync, writeFileSync } from 'node:fs'
import { files } from './inventory.mjs'
import assert from 'node:assert/strict'

async function inventory() {
  const file = process.argv[2]
  assert(file && process.env.DATABASE_URI && process.env.ARVE_SNAPSHOT_ID?.match(/^[a-f0-9]{64}$/))
  const build = readFileSync('.next/BUILD_ID', 'utf8').trim()
  const payload = await getPayload({ config })
  try {
    const opts = { depth: 0, pagination: false, overrideAccess: true } as const
    const systems = (await payload.find({ ...opts, collection: 'design-systems' })).docs
    const published = (
      await payload.find({
        ...opts,
        collection: 'pages',
        draft: false,
        where: { _status: { equals: 'published' } },
      })
    ).docs
    const latest = (await payload.find({ ...opts, collection: 'pages', draft: true })).docs
    const events = (
      await payload.find({
        ...opts,
        collection: 'publication-events',
        where: { documentType: { equals: 'pages' } },
        sort: '-id',
      })
    ).docs
    const ids = events.flatMap((e) => (e.action === 'approved' && e.versionID ? [e.versionID] : []))
    const versions = ids.length
      ? (await payload.findVersions({ ...opts, collection: 'pages', where: { id: { in: ids } } })).docs
      : []
    const rows = []
    for (const system of systems) {
      const pages = published.filter((p) => p.designSystem === system.id)
      const resolve = await evidenceResolver(
        payload,
        system.id,
        undefined,
        undefined,
        build,
        new Map(pages.map((p) => [p.id, p])),
      )
      for (const page of [
        ...pages,
        ...latest.filter((p) => p.designSystem === system.id && p._status === 'draft'),
      ]) {
        const output = await resolve(page)
        const t = target(page, output, system.updatedAt)
        const pub = page.publication
        const history = events.filter((e) => e.documentID === page.id && e.designSystem === system.id)
        const approvals = history.filter((e) => e.action === 'approved')
        const event = approvals[0]
        const v = versions.find((v) => Number(v.id) === event?.versionID && v.parent === page.id)
        const matches = !!(
          event?.actorID &&
          approvals.filter((e) => e.versionID === event.versionID).length === 1 &&
          v &&
          pub?.reviewedBy &&
          pub.reviewedAt &&
          event.contentHash === pub.reviewedHash &&
          pub.reviewedHash === t.content &&
          contentHash('pages', v.version) === t.content &&
          v.version.publication?.reviewedAt === pub.reviewedAt &&
          v.version.publication?.reviewedBy === pub.reviewedBy &&
          history
            .slice(0, history.indexOf(event))
            .every((e) => e.action === 'published' && e.contentHash === t.content)
        )
        const route =
          page._status === 'draft'
            ? '/redaktion/vorschau/' + page.id
            : page.structureRole === 'home'
              ? '/systems/' + encodeURIComponent(system.slug)
              : pagePath(system.slug, page, pages)
        rows.push({
          target: t,
          checked: page.editorialStatus === 'checked',
          route,
          dependencies: output.dependencies,
          missing: output.unresolved,
          mismatch: !!pub?.reviewedHash && pub.reviewedHash !== t.content,
          versionMismatch: !!event && !!v && contentHash('pages', v.version) !== event.contentHash,
          group: page.editorialStatus !== 'checked' ? 'excluded' : event ? 'event' : 'no-event',
          approver: (pub?.proof as any)?.approverID,
          evidence: matches
            ? {
                event: event.id,
                actor: event.actorID,
                version: Number(event.versionID),
                time: pub?.reviewedAt,
              }
            : undefined,
          source: fingerprint([page.id, page._status, history.map((e) => e.id), page.updatedAt]),
        })
      }
    }
    const result = {
      schema: 1,
      build,
      snapshot: process.env.ARVE_SNAPSHOT_ID,
      payload: JSON.parse(readFileSync('node_modules/payload/package.json', 'utf8')).version,
      artifact: fingerprint(['.next/server', '.next/static', 'public'].map(files)),
      rows,
    }
    writeFileSync(file, JSON.stringify(result), { mode: 0o600, flag: 'wx' })
    for (const group of ['event', 'no-event', 'excluded'])
      console.log(group, rows.filter((r) => r.group === group).length)
    console.log(
      'matching version',
      rows.filter((r) => r.evidence).length,
      'unresolved',
      rows.filter((r) => r.missing.length).length,
    )
  } finally {
    await payload.destroy()
  }
}
inventory().then(
  () => process.exit(0),
  (err) => {
    console.error(err.message)
    process.exit(1)
  },
)
