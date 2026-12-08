import assert from 'node:assert/strict'
import pg from 'pg'
import {createLocalReq} from 'payload'
import {connect} from './bootstrap-handbook'
import {contractAssetOptions,contractAssetUpload} from '../src/contracts/payload/page-assets'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_contract_assets_'+Date.now()+'_'+process.pid
let p:any
const adminRequest=async(user:any,payload:any,url:string,form?:FormData)=>{const req:any=await createLocalReq({user:{...user,collection:'users'}},payload);req.url=url;if(form)req.formData=async()=>form;return req}
const component=JSON.stringify({status:'complete',domains:{interface:'interface.json',visual:{css:'layout.css'},behavior:'behavior.scxml'}})
function form(paths:string[],files:string[],mode='merge'){
 const value=new FormData();value.append('paths',JSON.stringify(paths));value.append('mode',mode)
 for(let i=0;i<paths.length;i++)value.append('files',new File([Buffer.from(files[i])],paths[i]))
 return value
}
try{
 p=await connect(uri,schema,true)
 const admin=await p.create({collection:'users',data:{email:'assets-admin@arve.test',password:'Temporary-password-12345'}})
 const bootstrap=new pg.Client({connectionString:uri});await bootstrap.connect();try{await bootstrap.query(`UPDATE "${schema}".users SET is_administrator=true WHERE id=$1`,[admin.id])}finally{await bootstrap.end()}
 const adminDoc=await p.findByID({collection:'users',id:admin.id,overrideAccess:true})
 const author=await p.create({collection:'users',data:{email:'assets-author@arve.test',password:'Temporary-password-12345'}})
 const system=await p.create({collection:'design-systems',data:{name:'Assets',slug:'assets'},overrideAccess:true})
 const page=await p.create({collection:'pages',data:{title:'Action',slug:'assets-action',designSystem:system.id,pageType:'component',component:'action',content:[]},overrideAccess:false,req:createLocalReq({user:{...adminDoc,collection:'users'}},p),draft:false})
 const uploadUrl=`http://localhost/api/contract-assets/upload?page=${page.id}`
 const optionsUrl=`http://localhost/api/contract-assets/options?page=${page.id}`
 const first=await (await contractAssetUpload.handler(await adminRequest(adminDoc,p,uploadUrl,form(['component.json','interface.json','behavior.scxml'],[component,'{"name":"Action"}','<scxml/>'])))).json()
 assert.equal(first.mode,'created');assert.equal(first.set.fileCount,3);assert.match(first.set.revision,/^[a-f0-9]{64}$/)
 const unchanged=await p.findByID({collection:'pages',id:page.id,depth:0,overrideAccess:true})
 assert.equal(unchanged.contractAssets??null,null)
 await p.update({collection:'pages',id:page.id,data:{contractAssets:first.set.id},overrideAccess:false,req:await createLocalReq({user:{...adminDoc,collection:'users'}},p),draft:true})
 const reused=await (await contractAssetUpload.handler(await adminRequest(adminDoc,p,uploadUrl,form(['component.json','interface.json','behavior.scxml'],[component,'{"name":"Action"}','<scxml/>'])))).json()
 assert.equal(reused.mode,'reused');assert.equal(reused.set.id,first.set.id)
 const options=await (await contractAssetOptions.handler(await adminRequest(adminDoc,p,optionsUrl))).json()
 assert.equal(options.page.component,'action');assert.equal(options.page.contractAssets,first.set.id);assert.equal(options.sets.length,1)
 const merged=await (await contractAssetUpload.handler(await adminRequest(adminDoc,p,uploadUrl,form(['interface.json'],['{"name":"Action 2"}'],'merge')))).json()
 assert.equal(merged.mode,'created');assert.equal(merged.set.basedOn,first.set.id);assert.equal(merged.set.fileCount,3)
 assert.equal(merged.set.files.find((file:any)=>file.path==='interface.json').size,19)
 const replaced=await (await contractAssetUpload.handler(await adminRequest(adminDoc,p,uploadUrl,form(['interface.json'],['{"name":"Only"}'],'replace')))).json()
 assert.equal(replaced.mode,'created');assert.equal(replaced.set.fileCount,1);assert.equal(replaced.set.status,'unstructured')
 const authorReq=await adminRequest(author,p,uploadUrl,form(['interface.json'],['{}']))
 await assert.rejects(async()=>{await contractAssetUpload.handler(authorReq)},/Nur Administratoren/)
 const traversalReq=await adminRequest(adminDoc,p,uploadUrl,form(['../secret.json'],['{}']))
 await assert.rejects(async()=>{await contractAssetUpload.handler(traversalReq)},/ungültiges Segment|ungültig/)
 const linked=await p.update({collection:'pages',id:page.id,data:{contractAssets:first.set.id,editorialStatus:'checked',_status:'published'},overrideAccess:false,req:createLocalReq({user:{...adminDoc,collection:'users'}},p),draft:false})
 assert.equal(typeof linked.contractAssets==='object'?linked.contractAssets?.id:linked.contractAssets,first.set.id)
 await assert.rejects(()=>p.update({collection:'pages',id:page.id,data:{contractAssets:999999},overrideAccess:true}),/nicht verfügbar/)
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',created:true,reused:true,merged:true,replaced:true,pageNotAutoChanged:true,adminOnly:true,traversalRejected:true,publishedPin:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
