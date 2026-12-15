import assert from 'node:assert/strict'
import pg from 'pg'
import {createLocalReq} from 'payload'
import {contractAssetUpload} from '../src/contracts/payload/page-assets'
import {contentHash} from '../src/access/publication'
import {connect} from './bootstrap-handbook'
import {buildAssetSet} from '../src/contracts/page-assets'
import {payloadData} from '../src/docs/payload-data'
import {publishedModuleState} from '../src/modules/publication-state'
import {exportSystem} from './lib/export-system'
import {snapshotModuleState} from '../src/modules/publication-state'

const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_review_regressions_'+Date.now()+'_'+process.pid
let p:any
try {
 p=await connect(uri,schema,true)
 const admin=await p.create({collection:'users',data:{accountKind:'human',email:'admin@arve.test',password:'Review-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Review A',slug:'review-a'}})
 const b=await p.create({collection:'design-systems',data:{name:'Review B',slug:'review-b'}})
 const publisher=await p.create({collection:'users',data:{accountKind:'human',email:'publisher@arve.test',password:'Review-only-password-12345',memberships:[{designSystem:a.id,role:'publisher'}]}})
 const author=await p.create({collection:'users',data:{accountKind:'human',email:'author@arve.test',password:'Review-only-password-12345',memberships:[{designSystem:a.id,role:'author'}]}})
 const call=(user:any,draft=true)=>({user:{...user,collection:'users'},overrideAccess:false,draft,depth:0})
 const publish=async(collection:string,id:number)=>{
  await p.update({collection,id,data:{editorialStatus:'checked'},...call(publisher)})
  return p.update({collection,id,data:{_status:'published'},...call(publisher,false)})
 }
 const origin=await p.create({collection:'extension-origins',data:{origin:'https://examples.test',enabled:true}})
 const embed={blockType:'externalEmbed',url:'https://examples.test/demo',title:'Demo',alternativeText:'Lesbare Alternative'}
 const page=await p.create({collection:'pages',data:{title:'Action',slug:'review-a-action',pageType:'component',component:'action',designSystem:a.id,content:[embed]},...call(publisher)})
 const source=await p.create({collection:'pages',data:{title:'Private B',slug:'review-b-private',pageType:'component',component:'private',designSystem:b.id,content:[]},draft:true})
 const makeSet=async(pageID:number,content:string)=>{
  const asset=buildAssetSet([{path:'notes.txt',bytes:Buffer.from(content)}])
  return p.create({collection:'contract-asset-sets',data:{page:pageID,component:'action',revision:asset.revision,files:asset.files,status:asset.status,fileCount:asset.fileCount,totalBytes:asset.totalBytes}})
 }
 const first=await makeSet(page.id,'Approved file'),second=await makeSet(page.id,'Changed file'),foreign=await makeSet(source.id,'Private draft B')
 await p.update({collection:'pages',id:page.id,data:{contractAssets:first.id},...call(publisher)})
 await assert.rejects(publish('pages',page.id),/Externe Ausgabe/)
 await p.update({collection:'extension-origins',id:origin.id,data:{enabled:false}})
 const approved=await publish('pages',page.id)
 await p.update({collection:'design-systems',id:a.id,data:{home:page.id}})
 await assert.rejects(p.update({collection:'pages',id:page.id,data:{contractAssets:second.id,_status:'published'},...call(publisher,false)}),/noch nicht freigegeben/)
 for (const user of [publisher,author]) await assert.rejects(p.update({collection:'pages',id:page.id,data:{contractAssets:foreign.id},...call(user)}),/demselben Design-System/)
 const draft=await p.update({collection:'pages',id:page.id,data:{contractAssets:second.id},...call(publisher)})
 assert.equal(draft.editorialStatus,'draft');assert.equal(draft.publication.reviewedHash,null)
 const republished=await publish('pages',page.id)
 assert.notEqual(republished.publication.reviewedHash,approved.publication.reviewedHash)
 const duplicate=await p.create({collection:'pages',data:{title:'Copy',slug:'review-a-copy',pageType:'component',component:'copy',designSystem:a.id,contractAssets:second.id,content:[]},...call(author)})
 assert.equal(duplicate.contractAssets,second.id,'Same-system copies may reuse immutable files')
 // A valid duplicate retains its own system provenance after the source page is deleted.
 const original=await p.create({collection:'pages',data:{title:'Original',slug:'review-a-original',pageType:'component',component:'original',designSystem:a.id,content:[]},...call(publisher)})
 const shared=await makeSet(original.id,'Shared immutable file')
 const surviving=await p.create({collection:'pages',data:{title:'Survivor',slug:'review-a-survivor',pageType:'component',component:'survivor',designSystem:a.id,contractAssets:shared.id,content:[]},...call(publisher)})
 await publish('pages',surviving.id)
 await p.delete({collection:'pages',id:original.id,overrideAccess:true})
 assert.equal(((await payloadData.page(a,{component:'survivor'})) as any).contractAssetSet.id,shared.id)
 await p.update({collection:'pages',id:surviving.id,data:{title:'Survivor renamed'},...call(publisher)})
 // Upgrade of an old checked page must not create a new approval on a publish-only request.
 const oldHash=contentHash('pages',{...republished,contractAssets:undefined})
 const legacySQL=new pg.Client({connectionString:uri});await legacySQL.connect()
 try {
  await legacySQL.query(`UPDATE "${schema}".pages SET publication_content_hash=$1,publication_reviewed_hash=$1 WHERE id=$2`,[oldHash,page.id])
  await legacySQL.query(`UPDATE "${schema}"._pages_v SET version_publication_content_hash=$1,version_publication_reviewed_hash=$1 WHERE parent_id=$2 AND latest=true`,[oldHash,page.id])
 }finally{await legacySQL.end()}
 await assert.rejects(p.update({collection:'pages',id:page.id,data:{_status:'published'},...call(publisher,false)}),/noch nicht freigegeben/)
 await assert.rejects(p.update({collection:'pages',id:page.id,data:{_status:'published',editorialStatus:'checked'},...call(publisher,false)}),/noch nicht freigegeben/)
 const needsReview=await p.update({collection:'pages',id:page.id,data:{editorialStatus:'checked'},...call(publisher)})
 assert.equal(needsReview.editorialStatus,'draft');assert.equal(needsReview.publication.reviewedHash,null)
 await publish('pages',page.id)
 const config=await p.create({collection:'system-module-configurations',data:{designSystem:a.id,modules:[{moduleId:'arve.external-examples',moduleVersion:'0.4.0',moduleApiVersion:1,enabled:false}]},...call(publisher)})
 await publish('system-module-configurations',config.id)
 await assert.rejects(p.create({collection:'pages',data:{title:'Blocked',slug:'review-a-blocked',pageType:'component',component:'blocked',designSystem:a.id,contractAssets:second.id,content:[]},...call(publisher)}),/UI Contracts.*nicht aktiv/)
 await p.update({collection:'pages',id:duplicate.id,data:{title:'Existing pin remains editable'},...call(author)})
 const uploadRequest:any=await createLocalReq({user:{...admin,collection:'users'}},p)
 uploadRequest.url='http://localhost/api/contract-assets/upload?page='+page.id
 await assert.rejects(async()=>contractAssetUpload.handler(uploadRequest),/UI Contracts.*nicht aktiv/)
 const state=await publishedModuleState(p,a.id)
 assert.equal(state.modules.find(module=>module.moduleId==='arve.external-examples')?.state,'disabled')
 const publicPages=await payloadData.pages(a)
 assert.equal((publicPages.find(entry=>entry.id===page.id)!.content![0] as any).embedState,'disabled')
 const single=await payloadData.page(a,{component:'action'})
 assert.equal((single!.content![0] as any).embedState,'disabled')
 const legacy=await publishedModuleState(p,b.id)
 assert.equal(legacy.modules.find(module=>module.moduleId==='arve.external-examples')?.state,'enabled')
 // Simulate a legacy unsafe pin already stored before write-side validation existed.
 const raw=new pg.Client({connectionString:uri});await raw.connect()
 try {
  await raw.query(`UPDATE "${schema}".pages SET contract_assets_id=$1 WHERE id=$2`,[foreign.id,page.id])
  const hidden=await payloadData.page(a,{component:'action'})
  assert.equal(hidden!.contractAssets,null,'Legacy foreign sets must not reach public file or MCP models')
  await assert.rejects(exportSystem(p,a.id,'published'),/another system|valid origin/)
  await raw.query(`UPDATE "${schema}".pages SET contract_assets_id=$1 WHERE id=$2`,[second.id,page.id])
 }finally{await raw.end()}
 const exported=await exportSystem(p,a.id,'published')
 assert.equal(snapshotModuleState(exported.systems[0]).configurationPublished,true)
 assert.equal(snapshotModuleState(exported.systems[0]).modules.find(module=>module.moduleId==='arve.external-examples')?.state,'disabled')
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',contractApproval:true,legacyReviewRequiresExplicitApproval:true,deletedSourcePreserved:true,inactiveContractModuleBlocksNewPins:true,foreignDraftRejected:true,legacyForeignReadRejected:true,sameSystemCopy:true,moduleReadEnforced:true,systemIsolation:true,exportSelectionPreserved:true}))
}finally {
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
