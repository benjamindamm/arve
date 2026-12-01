/** Scoped local content release. Never rewrites unrelated handbook pages. */
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { isDeepStrictEqual } from 'node:util'
import { getPayload } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import config from '../src/payload.config'
import { interactionOverview, release } from './content/page-reworks/interaktion'

const publish = process.argv.includes('--publish')
const c = await config
c.db = { ...postgresAdapter({pool:{connectionString:process.env.DATABASE_URI},push:false}),allowIDOnCreate:false,name:'postgres' }
const payload = await getPayload({config:c})
const clean = (v: unknown): unknown => Array.isArray(v) ? v.map(clean) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k,v])=>k!=='id'&&v!=null).map(([k,v])=>[k,clean(v)])) : v
try {
  const {docs:[system]} = await payload.find({collection:'design-systems',depth:0,where:{slug:{equals:'shadcn'}},limit:1})
  assert(system, 'Referenzsystem shadcn fehlt')
  const {docs:pages} = await payload.find({collection:'pages',depth:0,draft:true,pagination:false,sort:'id'})
  const parent = pages.find(p=>p.slug==='shadcn-grundlagen')
  const existing = pages.find(p=>p.slug==='shadcn-interaktion')
  assert(parent?._status==='published', 'Grundlagen benötigen einen veröffentlichten Stand ohne neueren Entwurf')
  assert(!existing || existing._status==='published', 'Bestehenden Entwurf zuerst prüfen')
  assert(!existing || (existing.designSystem===system.id && existing.parent===parent.id), 'Bestehende Zuordnung nicht überschreiben')
  const overview = [...(parent.content??[]).filter(b=>b.blockName!=='interaction-overview'), interactionOverview]
  const desired = {...release,slug:'shadcn-interaktion',pageType:'foundation' as const,order:80,parent:parent.id,designSystem:system.id,system:'shadcn',editorialStatus:'review' as const,editorialNote:'Lokale Web-Referenz. Keine vollständige Prüfung mit Hilfstechnologien.',_status:'published' as const}
  const same = existing && Object.entries(desired).every(([key,value])=>isDeepStrictEqual(clean(existing[key as keyof typeof existing]),clean(value)))
  console.log(JSON.stringify({mode:publish?'publish':'preview',page:desired.slug,alreadyApplied:Boolean(same),overviewLink:!isDeepStrictEqual(clean(parent.content),clean(overview))}))
  if (publish) {
    await mkdir('.runtime/content-backups',{recursive:true})
    await writeFile(`.runtime/content-backups/interaction-${Date.now()}.json`,JSON.stringify({parent,existing},null,2))
    const transactionID = await payload.db.beginTransaction()
    assert(transactionID)
    const req = {transactionID}
    try {
      const currentParent = await payload.findByID({collection:'pages',id:parent.id,depth:0,draft:true,req})
      assert.equal(currentParent.updatedAt,parent.updatedAt)
      if (existing) {
        const current = await payload.findByID({collection:'pages',id:existing.id,depth:0,draft:true,req})
        assert.equal(current.updatedAt,existing.updatedAt)
        if (!same) await payload.update({collection:'pages',id:existing.id,data:desired,draft:false,req})
      } else await payload.create({collection:'pages',data:desired,draft:false,req})
      if (!isDeepStrictEqual(clean(parent.content),clean(overview))) await payload.update({collection:'pages',id:parent.id,data:{content:overview,_status:'published'},draft:false,req})
      const after = (await payload.find({collection:'pages',depth:0,draft:true,pagination:false,sort:'id',req})).docs
      assert.deepEqual(after.filter(p=>p.slug!==desired.slug&&p.id!==parent.id),pages.filter(p=>p.slug!==desired.slug&&p.id!==parent.id),'Andere Seiten verändert')
      await payload.db.commitTransaction(transactionID)
      console.log('Interaktion und Übersichtslink veröffentlicht. Alle anderen Seiten unverändert.')
    } catch(error) { await payload.db.rollbackTransaction(transactionID); throw error }
  }
} finally { await payload.destroy() }
process.exit(0)
