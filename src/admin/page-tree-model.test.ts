import {test} from 'node:test'
import assert from 'node:assert/strict'
import {buildPageTree,filterPageTree,unavailableParents,type TreePage} from './page-tree-model'
const p=(id:number,title:string,parent:number|null=null,order=0):TreePage=>({id,title,parent,order,slug:'page-'+id,updatedAt:'2026-12-02T00:00:00Z',publication:'draft'})
test('tree sorts siblings, preserves every page and keeps matching ancestors',()=>{
 const pages=[p(3,'Fokus',2),p(2,'Interaktion',1),p(1,'Grundlagen'),p(4,'Zuerst',null,-10)]
 const tree=buildPageTree(pages);assert.equal(tree[0].id,4);assert.equal(tree[1].children[0].children[0].id,3)
 const found=filterPageTree(tree,'fokus');assert.equal(found.length,1);assert.equal(found[0].id,1);assert.equal(found[0].children[0].children[0].id,3)
 assert.equal(filterPageTree(tree,'nicht vorhanden').length,0)
 assert.equal(filterPageTree(buildPageTree([p(5,'Grössen')]),'grossen').length,1)
 assert.deepEqual([...unavailableParents(pages,1)].sort(),[1,2,3])
})
test('cycles and invisible parents remain visible instead of disappearing or looping',()=>{
 const tree=buildPageTree([p(1,'A',2),p(2,'B',1),p(3,'Child',1),p(4,'Missing',99),p(5,'Good')])
 assert.equal(tree.length,5);assert.equal(tree.filter(p=>p.issue).length,4)
 assert(tree.find(p=>p.id===4)?.issue?.includes('fehlt'))
})
