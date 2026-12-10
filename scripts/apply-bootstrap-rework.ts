/** Update the existing Bootstrap reference as drafts. Never publishes or changes
 * another system; authored content is shared with the committed reference seed. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {bootstrapEditorialPages} from './content/bootstrap-editorial'
import {reviseBootstrapReference} from './revise-bootstrap-reference'
import {connect} from './bootstrap-handbook'
import {writeBootstrapEditorialDrafts} from './lib/bootstrap-editorial-update'

const source=JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8'))
const revised=reviseBootstrapReference(source)
const seed=revised.systems.find((s:any)=>s.system.slug==='bootstrap')
const apply=process.argv.includes('--apply')
if(!apply){
 console.log(JSON.stringify({mode:'preview',pages:bootstrapEditorialPages.length,changes:'title, summary, canonical fields, sources, examples, skill bindings',database:'not opened',publication:'unchanged; --apply writes drafts only'}))
}else{
 const uri=process.env.DATABASE_URI;assert(uri,'DATABASE_URI required')
 const payload=await connect(uri)
 try{console.log(JSON.stringify(await writeBootstrapEditorialDrafts(payload,seed)))
 }finally{await payload.destroy()}
}
process.exit(0)
