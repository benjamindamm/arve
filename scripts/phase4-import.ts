import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {connect} from './bootstrap-handbook'
import {prepareInitialTemplate,importTemplate} from './lib/system-template'
const uri=process.env.PHASE4_TARGET_URI;assert(uri)
const snapshot=JSON.parse(await readFile('.runtime/phase4-export.json','utf8'))
const payload=await connect(uri,undefined,true)
try{
 const template=prepareInitialTemplate(snapshot)
 await importTemplate(payload,template,true)
 const pages=await payload.find({collection:'pages',pagination:false,draft:true,overrideAccess:true})
 const seed=snapshot.systems[0]
 assert.equal(pages.totalDocs,seed.pages.length)
 const configs=await payload.find({collection:'system-module-configurations',pagination:false,draft:true,overrideAccess:true})
 assert.equal(configs.docs.length,1)
 assert.equal(configs.docs[0]._status,'draft')
 assert.equal(configs.docs[0]?.modules?.[0]?.moduleId,'arve.color-specimens')
 await assert.rejects(importTemplate(payload,template,true),/already exists/)
 const after=await payload.find({collection:'pages',pagination:false,draft:true,overrideAccess:true})
 assert.equal(after.totalDocs,seed.pages.length)
 console.log(JSON.stringify({status:'PASS',scope:'empty dedicated database',format:snapshot.format,moduleSection:seed.moduleConfiguration?.published,pages:pages.totalDocs,configAsDraft:true,noOverwriteOnRestart:true}))
}finally{await payload.destroy()}
process.exit(0)
