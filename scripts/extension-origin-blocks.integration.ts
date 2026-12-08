import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_origin_blocks_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 const admin=await p.create({collection:'users',data:{email:'admin@arve.test',password:'Test-only-password-12345'}})
 const author=await p.create({collection:'users',data:{email:'author@arve.test',password:'Test-only-password-12345'}})
 const call=(user:any)=>({user:actor(user),overrideAccess:false,depth:0})
 const block=await p.create({collection:'extension-origin-blocks',data:{origin:'https://examples.acme.com',reason:'Vorfall geprüft'},...call(admin)})
 assert.equal(block.blockedBy,'admin@arve.test')
 assert(block.blockedAt,'blockedAt must be stamped')
 const authorRows=await p.find({collection:'extension-origin-blocks',overrideAccess:false,user:actor(author)}).catch(()=>({docs:[]}))
 assert.equal(authorRows.docs.length,0,'Origin blocks must not be publicly readable')
 await assert.rejects(p.create({collection:'extension-origin-blocks',data:{origin:'https://second.example.com',reason:'x'},...call(author)}))
 await assert.rejects(p.create({collection:'extension-origin-blocks',data:{origin:'https://examples.acme.com',reason:'doppelt'},...call(admin)}))
 await assert.rejects(p.create({collection:'extension-origin-blocks',data:{origin:'https://examples.acme.com/path',reason:'pfad'},...call(admin)}),/Origin/)
 const adminRows=await p.find({collection:'extension-origin-blocks',overrideAccess:false,user:actor(admin)})
 assert.equal(adminRows.docs.length,1)
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',adminOnly:true,stamped:true,uniqueOrigin:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
