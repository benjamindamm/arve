import assert from 'node:assert/strict'
import pg from 'pg'
import {createLocalReq} from 'payload'
import {connect} from './bootstrap-handbook'
import {readPageTree,writePagePlacement} from '../src/admin/page-tree-api'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_tree_'+Date.now()+'_'+process.pid
const db=new pg.Client({connectionString:uri});await db.connect();let p:any
try{
 p=await connect(uri,schema,true)
 const admin=await p.create({collection:'users',data:{accountKind:'human',email:'admin@tree.test',password:'Tree-test-only-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'A',slug:'tree-a'}}),b=await p.create({collection:'design-systems',data:{name:'B',slug:'tree-b'}})
 const author=await p.create({collection:'users',data:{accountKind:'human',email:'author@tree.test',password:'Tree-test-only-12345',memberships:[{designSystem:a.id,role:'author'}]}})
 const reader=await p.create({collection:'users',data:{accountKind:'human',email:'reader@tree.test',password:'Tree-test-only-12345',memberships:[{designSystem:a.id,role:'reader'}]}})
 const actor=(user:any)=>({...user,collection:'users'})
 async function req(user:any,body?:any,system=a.id){const r:any=await createLocalReq({user:user?actor(user):undefined},p);r.url='http://local/api/pages/handbook-tree?system='+system;r.json=async()=>body;return r}
 const home=await p.create({collection:'pages',data:{pageType:'overview',structureRole:'home',title:'Home',slug:'tree-home',designSystem:a.id,_status:'published'}})
 const chapter={structureRole:'chapter',chapterRole:'foundation',parent:home.id} as const
 const root=await p.create({collection:'pages',data:{pageType:'guide',...chapter,title:'Root',slug:'tree-root',designSystem:a.id,_status:'published'}})
 const child=await p.create({collection:'pages',data:{pageType:'guide',title:'Child',slug:'tree-child',designSystem:a.id,parent:root.id,_status:'published'}})
 const privatePage=await p.create({collection:'pages',data:{pageType:'guide',title:'Own draft',editorialAssignee:author.id,slug:'tree-draft',designSystem:a.id,_status:'draft'}})
 const foreign=await p.create({collection:'pages',data:{pageType:'guide',title:'Foreign draft',slug:'tree-foreign',designSystem:b.id,_status:'draft'}})
 await assert.rejects(()=>readPageTree({url:'http://local',user:null} as any))
 const tree=await(await readPageTree(await req(author))).json();assert.equal(tree.pages.length,4);assert(tree.editable);assert(!tree.pages.some((v:any)=>v.id===foreign.id))
 const readOnly=await(await readPageTree(await req(reader))).json();assert.equal(readOnly.pages.length,3);assert(!readOnly.editable);assert(!readOnly.pages.some((v:any)=>v.id===privatePage.id))
 const foreignRead=await(await readPageTree(await req(author,undefined,b.id))).json();assert.equal(foreignRead.pages.length,0)
 const move={system:a.id,page:child.id,parent:null,position:'first',expectedUpdatedAt:child.updatedAt}
 async function write(user:any,body:any){return writePagePlacement(await req(user,body))}
 await assert.rejects(()=>write(reader,move))
 await assert.rejects(()=>write(author,{...move,parent:foreign.id}))
 await assert.rejects(()=>write(author,{...move,parent:child.id}))
 await assert.rejects(()=>write(author,{...move,expectedUpdatedAt:'stale'}))
 await write(author,move)
 const latest=await p.findByID({collection:'pages',id:child.id,draft:true,depth:0}),published=await p.findByID({collection:'pages',id:child.id,draft:false,depth:0})
 assert.equal(latest.parent,null);assert.equal(published.parent,root.id);assert(latest.order<0)
 const changed=await(await readPageTree(await req(author))).json();assert.equal(changed.pages.find((v:any)=>v.id===child.id).publication,'changes')
 const created=await(await write(author,{system:a.id,parent:root.id,position:'last',title:'New child',slug:'tree-new-child',pageType:'guide'})).json()
 const newPage=await p.findByID({collection:'pages',id:created.id,draft:true,depth:0});assert.equal(newPage.parent,root.id);assert.equal(newPage._status,'draft')
 // A stale request must not override another author's saved structure or content.
 await assert.rejects(()=>write(author,move))
 // All entry points validate hierarchy, including standard editor/API writes.
 await assert.rejects(()=>p.update({collection:'pages',id:root.id,draft:true,data:{parent:newPage.id},user:actor(author),overrideAccess:false}),/Unterseiten/)
 await assert.rejects(()=>p.update({collection:'pages',id:root.id,draft:true,data:{parent:foreign.id},user:actor(author),overrideAccess:false}))
 // Opposite concurrent moves may not jointly create a cycle.
 const x=await p.create({collection:'pages',data:{pageType:'guide',...chapter,editorialAssignee:author.id,title:'X',slug:'tree-x',designSystem:a.id,_status:'draft'}}),y=await p.create({collection:'pages',data:{pageType:'guide',...chapter,editorialAssignee:author.id,title:'Y',slug:'tree-y',designSystem:a.id,_status:'draft'}})
 const concurrent=await Promise.allSettled([p.update({collection:'pages',id:x.id,draft:true,data:{parent:y.id,structureRole:'page'},user:actor(author),overrideAccess:false}),p.update({collection:'pages',id:y.id,draft:true,data:{parent:x.id,structureRole:'page'},user:actor(author),overrideAccess:false})])
 assert.equal(concurrent.filter(r=>r.status==='fulfilled').length,1)
 const failed=concurrent.find(r=>r.status==='rejected')
 assert(failed?.status==='rejected');assert.match(failed.reason.message,/Unterseiten/)
 // Acyclic drafts can still conflict with an older published hierarchy.
 const pa=await p.create({collection:'pages',data:{pageType:'guide',...chapter,title:'Publish A',slug:'tree-pub-a',designSystem:a.id,_status:'published'}})
 const pb=await p.create({collection:'pages',data:{pageType:'guide',title:'Publish B',slug:'tree-pub-b',designSystem:a.id,parent:pa.id,_status:'published'}})
 await p.update({collection:'pages',id:pb.id,draft:true,data:chapter,user:actor(admin),overrideAccess:false})
 await p.update({collection:'pages',id:pa.id,draft:true,data:{parent:pb.id,structureRole:'page'},user:actor(admin),overrideAccess:false})
 await p.update({collection:'pages',id:pa.id,draft:true,data:{editorialStatus:'checked'},user:actor(admin),overrideAccess:false})
 await assert.rejects(()=>p.update({collection:'pages',id:pa.id,data:{_status:'published'},user:actor(admin),overrideAccess:false}),/Kreis erzeugen/)
 await p.update({collection:'pages',id:pb.id,draft:true,data:{editorialStatus:'checked'},user:actor(admin),overrideAccess:false})
 await p.update({collection:'pages',id:pb.id,data:{_status:'published'},user:actor(admin),overrideAccess:false})
 await assert.rejects(()=>p.update({collection:'pages',id:pa.id,data:{_status:'published'},user:actor(admin),overrideAccess:false}),/Ausgabe erneut/)
 for(const editorialStatus of ['draft','checked'] as const)await p.update({collection:'pages',id:pa.id,draft:true,data:{editorialStatus},user:actor(admin),overrideAccess:false})
 await p.update({collection:'pages',id:pa.id,data:{_status:'published'},user:actor(admin),overrideAccess:false})
 console.log('PASS: scoped tree, reader isolation, draft creation/reparenting, published preservation, stale-write rejection, same-system parents, cycles rejected in normal editor and concurrent updates.')
}finally{if(p)await p.destroy();await db.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);await db.end()}
process.exit(0)
