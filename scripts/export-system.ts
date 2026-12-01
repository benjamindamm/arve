import assert from 'node:assert/strict'
import {writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {parseArgs} from 'node:util'
import {databaseURI} from '../docker/database-uri.mjs'
import {BootstrapFormatError,maxBootstrapBytes} from './lib/bootstrap-format'
import {exportSystem} from './lib/export-system'

let payload:any
try{
  const {values}=parseArgs({options:{system:{type:'string'},out:{type:'string'},state:{type:'string',default:'latest'},help:{type:'boolean'}}})
  if(values.help)console.log('npm run system:export -- --system <slug> --out <new-file.json> [--state latest|published]\nReads DATABASE_URI or POSTGRES_* from the environment. Defaults to all latest saved pages, including drafts. Existing output files are never overwritten.')
  else{
    assert(values.system&&values.out,'--system and --out are required.')
    assert(values.state==='latest'||values.state==='published','--state must be latest or published.')
    const uri=databaseURI(process.env)
    const {connect}=await import('./bootstrap-handbook')
    payload=await connect(uri)
    const snapshot=await exportSystem(payload,values.system,values.state)
    const file=resolve(values.out)
    const json=JSON.stringify(snapshot,null,2)+'\n'
    if(Buffer.byteLength(json)>maxBootstrapBytes)throw new BootstrapFormatError('Export exceeds the 25 MiB initial import limit. No file was written.')
    await writeFile(file,json,{flag:'wx',mode:0o600})
    console.log(JSON.stringify({status:'exported',system:snapshot.system.slug,state:values.state,pages:snapshot.pages.length,implementations:snapshot.implementations.length,file,databaseWrites:false}))
  }
}catch(error){
  console.error(error instanceof assert.AssertionError||error instanceof BootstrapFormatError?error.message:(error as NodeJS.ErrnoException).code==='EEXIST'?'Output file already exists; choose a new path.':'System export failed. Check database access, output path and page references; connection details suppressed.')
  process.exitCode=1
}finally{if(payload)await payload.destroy()}
process.exit(process.exitCode??0)
