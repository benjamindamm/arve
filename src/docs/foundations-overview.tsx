import {FoundationCards} from './foundation-cards'
import type {PresentationCardLink} from './presentation-cards'
import type { Page } from '../payload-types'
import { Content } from './content'
import './foundations-overview.css'

type Block = NonNullable<Page['content']>[number]
function firstLink(block?: Block): string | undefined {
  if (block?.blockType !== 'text') return
  const visit = (value: unknown): string | undefined => {
    if (!value || typeof value !== 'object') return
    const node = value as { type?: string; fields?: { url?: string }; children?: unknown[] }
    if (node.type === 'link') return node.fields?.url
    for (const child of node.children ?? []) { const url = visit(child); if (url) return url }
  }
  return visit(block.body.root)
}
export function FoundationsOverview({ content, cards: explicit }: { content: Page['content']; cards?: readonly PresentationCardLink[] }) {
  const blocks = content ?? []
  const legacyCards = blocks.flatMap((block, index) => {
    const href = firstLink(blocks[index + 1])
    return block.blockType === 'study' && block.kind !== 'overview' && href ? [{ block, href }] : []
  })
  const rest = blocks.filter((block, index) => block.blockType !== 'presentationCard' && (explicit?.length ? true : !(block.blockType === 'study' && block.kind !== 'overview' && firstLink(blocks[index + 1])) && !(index > 0 && blocks[index - 1].blockType === 'study' && (blocks[index - 1] as { kind?: string }).kind !== 'overview' && firstLink(block))))
  const tasks = rest.filter(block => (block.blockType === 'text' && block.blockName === 'overview-task') || (block.blockType === 'extensionExample' && block.blockName === 'overview-example'))
  const studies = rest.filter(block => block.blockType === 'study')
  const sources = rest.filter(block => block.blockType !== 'study' && block.blockName !== 'interaction-overview' && !tasks.includes(block))
  const interaction = explicit?.length ? undefined : blocks.find(block => block.blockName === 'interaction-overview')
  const interactionCopy = interaction?.blockType === 'text' ? interaction.body.root.children.slice(0, 2).map(node => (node.children as {text?:string}[] | undefined)?.map(child=>child.text??'').join('')??'') : []
  const cards = explicit?.length ? explicit : legacyCards.map(({block, href}) => ({
    id: block.kind, href, title: block.title, summary: block.explanation, preview: block.kind,
  }))
  const interactionHref = firstLink(interaction)
  const overviewCards = interaction?.blockType === 'text' && interactionHref
    ? [...cards, {id: 'interaction', href: interactionHref, title: interactionCopy[0], summary: interactionCopy[1], preview: 'interaction'}]
    : cards
  return <div className="foundations-overview">
    <FoundationCards cards={overviewCards} />
    <p className="fo-caption">Die Vorschauen sind schematisch. Beispiele und vorhandene Werte findest du auf den Themenseiten.</p>
    {tasks.length > 0 && <Content blocks={tasks}/>}
    {studies.length > 0 && <details className="fo-study"><summary>{explicit?.length ? 'Ausführliche Studien' : 'Beispiel: Informationen ordnen und die nächste Aktion hervorheben'}</summary><Content blocks={studies}/></details>}
    {sources.length > 0 && <details className="fo-sources"><summary>Quelle und Geltungsbereich</summary><Content blocks={sources}/></details>}
  </div>
}
