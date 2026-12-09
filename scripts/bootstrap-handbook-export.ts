/** One-time, read-only capture of the committed reference seed. */
import { getPayload } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { writeFile, mkdir, copyFile, readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import config from '../src/payload.config'
import {captureHandbookSnapshot} from './lib/handbook-capture'
const c=await config;c.db={...postgresAdapter({pool:{connectionString:process.env.DATABASE_URI},push:false}),allowIDOnCreate:false,name:'postgres'}
const p=await getPayload({config:c})
try{
 await mkdir('scripts/content/handbook-snapshot-media',{recursive:true})
 const {snapshot,mediaIDs}=await captureHandbookSnapshot(p,{sourceCommit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()})
 const media:any[]=[];const copied=new Set<string>()
 for(const id of mediaIDs.keys()){const d=await p.findByID({collection:'media',id,depth:0});const filename=d.filename as string;if(copied.has(filename))continue;copied.add(filename);const bytes=await readFile('media/'+filename);await copyFile('media/'+filename,'scripts/content/handbook-snapshot-media/'+filename);media.push({key:filename,alt:d.alt,mimeType:d.mimeType,sha256:createHash('sha256').update(bytes).digest('hex')});for(const entry of snapshot.systems)for(const page of entry.pages)for(const b of page.content??[])if(b.blockType==='guideline'&&b.image===id)b.image=filename}
 snapshot.media=media
 await writeFile('scripts/content/handbook-snapshot.json',JSON.stringify(snapshot,null,2)+'\n')
 console.log(JSON.stringify({format:snapshot.format,catalogueCategories:snapshot.catalogueCategories.length,authoringSkills:snapshot.authoringSkills.length,systems:snapshot.systems.map(entry=>({slug:entry.system.slug,pages:entry.pages.length,implementations:entry.implementations.length,contractRevision:entry.contractRevision??null})),media:media.length,sourceCommit:snapshot.sourceCommit}))
}finally{await p.destroy()}
process.exit(0)
