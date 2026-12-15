import assert from 'node:assert/strict'
import {loadingSeedPage} from '../content/loading-pages'

/** Import the loading pattern into the reference system as a draft. */
export async function writeLoadingPageDrafts(payload: any) {
  const page = loadingSeedPage()
  const transactionID = await payload.db.beginTransaction()
  assert(transactionID, 'Transactions required')
  const req = {transactionID, context: {arveReferenceSeed: true}}
  try {
    const system = (await payload.find({
      collection: 'design-systems', where: {slug: {equals: page.system}}, limit: 1, depth: 0, req,
    })).docs[0]
    assert(system, 'Missing design system: ' + page.system)
    const find = async (slug: string) => (await payload.find({
      collection: 'pages', where: {and: [{designSystem: {equals: system.id}}, {slug: {equals: slug}}]},
      draft: true, depth: 0, limit: 1, req,
    })).docs[0]
    const parent = await find(page.parent)
    assert(parent, 'Missing pattern chapter: ' + page.parent)
    const existing = await find(page.slug)
    const data = {
      ...page, designSystem: system.id, parent: parent.id, _status: 'draft', editorialStatus: 'review',
      publication: {contentHash: null, reviewedHash: null, reviewedBy: null, reviewedAt: null, publishedBy: null, publishedAt: null},
    }
    const doc = existing
      ? await payload.update({collection: 'pages', id: existing.id, draft: true, req, data})
      : await payload.create({collection: 'pages', draft: true, req, data})
    await payload.db.commitTransaction(transactionID)
    return {pages: [{slug: page.slug, id: doc.id, action: existing ? 'updated-draft' : 'created-draft'}], published: false}
  } catch (error) {
    await payload.db.rollbackTransaction(transactionID)
    throw error
  }
}
