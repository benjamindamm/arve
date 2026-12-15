import type {Page} from '../payload-types'
import {Content} from './content'
import {RichText} from './rich-text'
import {blockAnchor} from './content-outline'
import './data-visualization-guide.css'
import {chartPalettes} from './chart-color-policy'
import {Visual, PaletteVisual} from './data-visualization-specimens'

/** CMS blocks carry the rules and text alternatives; illustrations add no hidden requirements. */
export function DataVisualizationGuide({content}:{content:Page['content']}){
 return <div className="dv-page">{content?.map((block,i)=>{
  if(block.blockName==='dv-evidence'&&block.blockType==='text')return <details className="dv-evidence" key={i} id={blockAnchor(block)}><summary>Geltung und Quellen</summary><RichText data={{...block.body,root:{...block.body.root,children:block.body.root.children.slice(1)}}}/></details>
  const name=block.blockName??''
  if(block.blockType==='text'&&(name.startsWith('dv-archetype-')||name.startsWith('dv-conflict-')||(name.startsWith('dv-form-')&&name!=='dv-form-choice'))){
   const heading=block.body.root.children[0] as {children?:{text?:string}[]}
   const title=heading.children?.map(c=>c.text??'').join('')??''
   return <details className="dv-rule-detail" key={i} id={blockAnchor(block)}><summary>{title}</summary><RichText data={{...block.body,root:{...block.body.root,children:block.body.root.children.slice(1)}}}/></details>
  }
  const kind=name.startsWith('dv-visual-')?name.slice('dv-visual-'.length):''
  const palette=name.startsWith('dv-palette-')?name.slice('dv-palette-'.length):''
  return <section key={i} className="dv-section" id={palette&&chartPalettes[palette]?blockAnchor(block):undefined}>{block.blockType==='text'&&name.startsWith('dv-palette-')&&chartPalettes[name.slice(11)]?<RichText data={{...block.body,root:{...block.body.root,children:block.body.root.children.filter(n=>!(n.type==='paragraph'&&JSON.stringify(n).includes('Grundpalette: ')))}}}/>:<Content blocks={[block]}/>}{kind&&<Visual kind={kind}/>} {palette&&chartPalettes[palette]&&<PaletteVisual kind={palette}/>}</section>
 })}</div>
}
