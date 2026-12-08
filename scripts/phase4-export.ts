import {writeFile} from 'node:fs/promises'
import {connect} from './bootstrap-handbook'
import {exportSystem} from './lib/export-system'
const uri=process.env.DATABASE_URI;if(!uri)throw new Error('DATABASE_URI required')
const payload=await connect(uri)
const snapshot=await exportSystem(payload,'shadcn','published')
await payload.destroy()
await writeFile('.runtime/phase4-export.json',JSON.stringify(snapshot))
console.log(JSON.stringify({exported:true,pages:(snapshot as any).pages.length,format:(snapshot as any).format,modulePublished:(snapshot as any).moduleConfiguration.published}))
process.exit(0)
