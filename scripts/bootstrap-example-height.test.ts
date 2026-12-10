import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {runInNewContext} from 'node:vm'

test('embedded dropdown reserves its complete open menu and shrinks again without a height loop',async()=>{
 let open=false
 const messages:any[]=[],events=new Map<string,Function>()
 const parent={postMessage:(message:any)=>messages.push(message)}
 const trigger={getBoundingClientRect:()=>({bottom:80})}
 const menu={matches:()=>true,parentElement:{querySelector:()=>trigger},getBoundingClientRect:()=>({width:180,height:160,bottom:243})}
 const root={getBoundingClientRect:()=>({height:171}),querySelectorAll:()=>[],innerHTML:'',textContent:''}
 let mutation:Function=()=>{}
 runInNewContext(await readFile('examples/bootstrap-handbook-examples/site/app.js','utf8'),{
  parent,URLSearchParams,location:{search:'?entry=dropdowns',pathname:'/index.html'},
  document:{body:{scrollHeight:9999},getElementById:(id:string)=>id==='root'?root:null,querySelector:()=>null,querySelectorAll:()=>open?[menu]:[],addEventListener:(type:string,fn:Function)=>events.set(type,fn)},
  window:{handbookExamples:{bind:()=>{}}},getComputedStyle:()=>({paddingBottom:'16px'}),
  requestAnimationFrame:(fn:Function)=>fn(),setTimeout:()=>{},fetch:async()=>({ok:true,text:async()=>''}),
  addEventListener:(type:string,fn:Function)=>events.set(type,fn),
  ResizeObserver:class{observe(){}},MutationObserver:class{constructor(fn:Function){mutation=fn}observe(){}},
 })
 events.get('message')!({source:parent,origin:'https://host.test',data:{protocol:'arve-extension',version:1,type:'init',instanceId:'test'}})
 const heights=()=>messages.filter(m=>m.type==='height').map(m=>m.height)
 assert.equal(heights().at(-1),171)
 open=true;mutation()
 assert(heights().at(-1)>=259,'The entire menu plus bottom padding must fit')
 const count=heights().length
 events.get('resize')!();mutation()
 assert.equal(heights().length,count,'Viewport resizing must not create feedback growth')
 open=false;events.get('hidden.bs.dropdown')!()
 assert.equal(heights().at(-1),171,'Closing restores the natural content height')
})
