import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { connect } from '../bootstrap-handbook'
import { sessionReview, type Session } from '../../src/docs/review/data'
const uri = process.env.DATABASE_URI!
const url = new URL(uri)
assert(url.hostname === '127.0.0.1' && url.pathname === '/arve_stability_benchmark')
const p = await connect(uri)
try {
  const user = (await p.find({ collection: 'users', where: { email: { equals: 'admin@editor.test' } } }))
    .docs[0]
  assert(user?.isAdministrator)
  if (process.argv[2] === 'seed') {
    const count = Number(process.argv[3] || 500)
    const systems = (await p.find({ collection: 'design-systems' })).docs
    const parents = (
      await p.find({ collection: 'pages', where: { structureRole: { equals: 'chapter' } }, depth: 0 })
    ).docs
    for (let i = Number(process.argv[4] || 0); i < count; i++) {
      const system = systems[i % systems.length]
      const doc = await p.create({
        collection: 'pages',
        data: {
          slug: 'article-' + i,
          designSystem: system.id,
          parent: parents.find((x) => x.designSystem === system.id)!.id,
          title: 'Guide ' + i,
          pageType: 'guide',
          summary: 'Editorial example '.repeat(24),
          _status: 'published',
        },
      })
      if (i % 5 === 0)
        await p.update({
          collection: 'pages',
          id: doc.id,
          data: { title: 'Draft ' + i, _status: 'draft' },
          draft: true,
        })
    }
  } else {
    let queries = 0,
      bytes = 0
    const payload = new Proxy(p, {
      get(target, key) {
        if (key !== 'find' && key !== 'findByID') return Reflect.get(target, key)
        return async (options: any) => {
          queries++
          const result = await (target[key] as Function).call(target, options)
          bytes += Buffer.byteLength(JSON.stringify(result))
          return result
        }
      },
    })
    const session = { payload, user: { ...user, collection: 'users' } } as Session
    const id = process.argv[2] === 'detail' ? 3 : undefined
    const times = []
    for (let i = 0; i < 4; i++) {
      queries = bytes = 0
      const start = performance.now()
      const result = await sessionReview(session, id)
      const ms = Math.round(performance.now() - start)
      if (i) times.push(ms)
      if (i === 3) {
        assert.equal(new Set(result.rows.map((r) => r.id)).size, result.rows.length)
        assert(result.rows.length > 0)
        console.log(
          JSON.stringify({
            mode: process.argv[2],
            pages: result.rows.length,
            queries,
            bytes,
            ms: times,
            maxRSSKiB: process.resourceUsage().maxRSS,
            digest: createHash('sha256').update(JSON.stringify(result)).digest('hex'),
          }),
        )
      }
    }
  }
} finally {
  await p.destroy()
}
process.exit(0)
