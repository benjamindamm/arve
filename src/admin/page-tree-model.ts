export type TreePage={id:number;title:string;slug:string;parent:number|null;order:number;pageType?:string|null;editorialStatus?:string|null;updatedAt:string;publication:'draft'|'changes'|'published'}
export type TreeNode=TreePage&{children:TreeNode[];issue?:string}
export const pageTypeNames:Record<string,string>={overview:'Übersicht',foundation:'Grundlagen',layout:'Layout',pattern:'UX-Pattern',component:'Komponente',guide:'Leitfaden'}
export function buildPageTree(pages:TreePage[]):TreeNode[]{
 const map=new Map(pages.map(p=>[p.id,{...p,children:[]} as TreeNode]))
 for(const node of map.values()){
  let parent=node.parent;const seen=new Set([node.id])
  while(parent){if(seen.has(parent)){node.issue='Zyklische Seitenzuordnung';break}seen.add(parent);const next=map.get(parent);if(!next){node.issue='Übergeordnete Seite fehlt oder ist nicht sichtbar';break}parent=next.parent}
 }
 const roots:TreeNode[]=[]
 for(const node of map.values()){const parent=node.parent&&map.get(node.parent);if(parent&&!node.issue)parent.children.push(node);else roots.push(node)}
 const sort=(nodes:TreeNode[])=>{nodes.sort((a,b)=>a.order-b.order||a.title.localeCompare(b.title,'de')||a.id-b.id);for(const node of nodes)sort(node.children)}
 sort(roots);return roots
}
const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('de')
export function filterPageTree(nodes:TreeNode[],query:string):TreeNode[]{
 const terms=normalize(query.trim()).split(/\s+/).filter(Boolean)
 if(!terms.length)return nodes
 return nodes.flatMap(node=>{const children=filterPageTree(node.children,query),text=normalize([node.title,node.slug,pageTypeNames[node.pageType??'']??''].join(' '));return terms.every(t=>text.includes(t))||children.length?[{...node,children}]:[]})
}
export function unavailableParents(pages:TreePage[],id:number){const excluded=new Set([id]);let changed=true;while(changed){changed=false;for(const page of pages)if(page.parent&&excluded.has(page.parent)&&!excluded.has(page.id)){excluded.add(page.id);changed=true}}return excluded}
