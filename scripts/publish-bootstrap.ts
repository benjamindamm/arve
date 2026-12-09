/** Publishes the reviewed Bootstrap drafts; the start page is published last. */
import {getPayload} from 'payload'
import config from '../src/payload.config'

const payload = await getPayload({config})
const apply = process.argv.includes('--apply')
try {
  const system = (await payload.find({collection: 'design-systems', where: {slug: {equals: 'bootstrap'}}, limit: 1, depth: 0})).docs[0] as any
  if (!system) throw new Error('Bootstrap system missing')
  const pages = (await payload.find({collection: 'pages', where: {designSystem: {equals: system.id}}, pagination: false, depth: 0, draft: true})).docs as any[]
  const home = pages.find(page => page.id === system.home)
  const ordered = [...pages.filter(page => page !== home), ...(home ? [home] : [])]
  const published: string[] = []
  for (const page of ordered) {
    if (page._status === 'published') continue
    published.push(page.slug)
    if (!apply) continue
    const draft = await payload.findByID({collection: 'pages', id: page.id, depth: 0, draft: true}) as any
    const {id, createdAt, updatedAt, _status, ...data} = draft
    await payload.update({collection: 'pages', id: page.id, draft: false, data: {...data, _status: 'published'}})
  }
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', system: system.slug, home: home?.slug, pages: published.length, slugs: published}, null, 1))
} finally {
  await payload.destroy()
}
process.exit(0)
