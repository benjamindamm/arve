/** Explicit restore of one reference system. A deleted system is never recreated automatically. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {bootstrap, connect} from './bootstrap-handbook'

const index = process.argv.indexOf('--system')
assert(index > 0 && process.argv[index + 1], 'Usage: npm run reference:restore -- --system <slug>')
const slug = process.argv[index + 1]
assert(/^[a-z][a-z0-9-]{0,79}$/.test(slug), 'Invalid system slug')
const uri = process.env.DATABASE_URI
assert(uri, 'DATABASE_URI required')
const payload = await connect(uri)
try {
  const tombstones = await payload.find({collection: 'seed-tombstones', where: {systemSlug: {equals: slug}}, limit: 1, depth: 0})
  for (const doc of tombstones.docs as any[]) await payload.delete({collection: 'seed-tombstones', id: doc.id, overrideAccess: true})
  const snapshot = JSON.parse(await readFile('scripts/content/handbook-snapshot.json', 'utf8'))
  const filtered = [2,3].includes(snapshot.format)
    ? (snapshot.systems.some((seed: any) => seed.system.slug === slug) ? {...snapshot, systems: snapshot.systems.filter((seed: any) => seed.system.slug === slug)} : null)
    : (snapshot.system.slug === slug ? snapshot : null)
  assert(filtered, `System ${slug} is not part of the reference snapshot`)
  const result = await bootstrap(payload, filtered, true, {systems: [slug]})
  console.log(JSON.stringify({restored: slug, removedTombstones: tombstones.docs.length, ...result}))
} finally {
  await payload.destroy()
}
process.exit(0)
