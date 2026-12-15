import assert from 'node:assert/strict'
import type { Kind } from '../../src/editorial/publication'

// Fault injection is local to one isolated Payload instance. The storage write is real.
export async function rejectWrongVersion(
  payload: any,
  collection: Kind,
  id: number,
  write: () => Promise<unknown>,
) {
  const read = async () => ({
    doc: await payload.findByID({ collection, id, depth: 0, draft: true }),
    events: (await payload.count({ collection: 'publication-events' })).totalDocs,
    versions: (
      await payload.findVersions({
        collection,
        where: { parent: { equals: id } },
        depth: 0,
        pagination: false,
      })
    ).docs.map((doc: any) => doc.id),
  })
  const original = payload.findVersions
  const before = await read()
  for (const wrongParent of [false, true]) {
    payload.findVersions = async function (options: any) {
      const result = await original.call(payload, options)
      if (
        options.collection === collection &&
        options.where?.and?.some((c: any) => c.latest?.equals) &&
        result.docs[0]
      ) {
        const row = structuredClone(result.docs[0])
        if (wrongParent) row.parent = id + 1
        else if (collection === 'system-module-configurations') row.version.modules = []
        else row.version[collection === 'pages' ? 'title' : 'name'] = 'Mismatched version'
        return { ...result, docs: [row] }
      }
      return result
    }
    try {
      await assert.rejects(write(), /Versionsnachweis/)
    } finally {
      payload.findVersions = original
    }
    assert.deepEqual(await read(), before, collection + ' did not roll back')
  }
}
