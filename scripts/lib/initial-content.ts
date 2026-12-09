import assert from 'node:assert/strict'
import {sql} from 'drizzle-orm'
import type pg from 'pg'
import {importTemplate,prepareInitialTemplate,type Snapshot} from './system-template'
import {singleSystem} from './bootstrap-format'

/** Dedicated deployment metadata, outside CMS content and its user-facing schema. */
export async function importInitialContent(payload:any,client:pg.Client,input:{snapshot:any;sha256:string}){
  const {snapshot,sha256}=input
  const seed=singleSystem(snapshot)
  const table=await client.query("SELECT to_regclass('public.arve_bootstrap_imports') AS name")
  if(table.rows[0].name){
    const {rows:[receipt]}=await client.query('SELECT source_sha256, system_id FROM public.arve_bootstrap_imports WHERE system_slug=$1',[seed.system.slug])
    if(receipt){
      const system=await payload.findByID({collection:'design-systems',id:receipt.system_id,depth:0,disableErrors:true})
      assert(system,'Previously imported system was removed; automatic recreation is refused.')
      return {mode:'preserved',system:system.slug,sourceChanged:receipt.source_sha256!==sha256}
    }
  }
  const template=prepareInitialTemplate(snapshot)
  return importTemplate(payload,template,true,undefined,{onCreated:async(system,req)=>{
    const tx=payload.db.sessions[await req.transactionID]?.db
    assert(tx,'Import receipt requires the same active transaction as the pages.')
    await tx.execute(sql`CREATE TABLE IF NOT EXISTS public.arve_bootstrap_imports (
      system_slug text PRIMARY KEY, system_id integer NOT NULL,
      source_sha256 text NOT NULL CHECK (source_sha256 ~ '^[a-f0-9]{64}$'),
      page_count integer NOT NULL, imported_at timestamptz NOT NULL DEFAULT now()
    )`)
    await tx.execute(sql`INSERT INTO public.arve_bootstrap_imports (system_slug,system_id,source_sha256,page_count)
      VALUES (${seed.system.slug},${system.id},${sha256},${seed.pages.length})`)
  }})
}
