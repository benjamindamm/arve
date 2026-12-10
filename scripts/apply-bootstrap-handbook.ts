/** Compatibility entry point. Initial setup uses the complete committed seed;
 * editorial updates use the shared canonical draft updater, never legacy prose. */
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {connect,bootstrap} from './bootstrap-handbook'
import {reviseBootstrapReference} from './revise-bootstrap-reference'
const snapshot=reviseBootstrapReference(JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8')))
if(process.argv.includes('--update')){
 await import('./apply-bootstrap-rework')
}else{
 const uri=process.env.DATABASE_URI;assert(uri,'DATABASE_URI required')
 const payload=await connect(uri)
 try{console.log(JSON.stringify(await bootstrap(payload,snapshot,process.argv.includes('--apply'),{systems:['bootstrap']})))}finally{await payload.destroy()}
 process.exit(0)
}
