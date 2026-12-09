/** Preview by default; rewrites publication hashes only when --apply is passed. */
import assert from 'node:assert/strict'
import pg from 'pg'
import {createHash} from 'node:crypto'
import {getPayload} from 'payload'
import config from '../src/payload.config'
import {contentHash} from '../src/access/publication'
import {mapHomeTargets} from '../src/docs/system-home-template'
import {relationID} from '../src/access/permissions'

// The field list before structure, catalogue and skill binding entered the hash.
const legacyFields = ['title', 'designSystem', 'parent', 'system', 'slug', 'pageType', 'presentation', 'searchMetadata', 'template', 'order', 'summary', 'externalLinks', 'homeTemplate', 'editorialNote', 'editorialOwner', 'component', 'contract', 'demo', 'content']
const canonical = (value: any): any => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().filter(key => key !== 'blockId' && value[key] != null).map(key => [key, canonical(value[key])])) : value ?? null
function legacyHash(data: any) {
  return contentHashFrom(legacyFields, data)
}
function contentHashFrom(fields: string[], data: any) {
  const picked = Object.fromEntries(fields.map(key => [key, key === 'externalLinks' && !data[key]?.length ? undefined : ['designSystem', 'parent', 'componentPage'].includes(key) ? relationID(data[key]) : key === 'homeTemplate' ? mapHomeTargets(data[key], relationID) : data[key]]))
  return createHash('sha256').update(JSON.stringify(canonical(picked))).digest('hex')
}

const uri = process.env.DATABASE_URI
assert(uri, 'DATABASE_URI required')
const apply = process.argv.includes('--apply')
const payload = await getPayload({config})
const client = new pg.Client({connectionString: uri})
await client.connect()
try {
  const pages = (await payload.find({collection: 'pages', pagination: false, depth: 0, draft: true})).docs as any[]
  const updates: {slug: string; fields: string[]}[] = []
  for (const page of pages) {
    const previous = legacyHash(page)
    const next = contentHash('pages', page)
    if (previous === next) continue
    const fields: string[] = []
    if (page.publication?.contentHash === previous) fields.push('content_hash')
    if (page.publication?.reviewedHash === previous) fields.push('reviewed_hash')
    if (!fields.length) continue
    updates.push({slug: page.slug, fields})
    if (!apply) continue
    for (const field of fields) {
      await client.query(`UPDATE pages SET publication_${field}=$1 WHERE id=$2`, [next, page.id])
      await client.query(`UPDATE _pages_v SET version_publication_${field}=$1 WHERE parent_id=$2 AND latest=true`, [next, page.id])
    }
  }
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', updates, count: updates.length}))
} finally {
  await client.end()
  await payload.destroy()
}
process.exit(0)
