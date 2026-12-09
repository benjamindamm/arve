import Link from 'next/link'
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
function Preview({ kind }: { kind: string }) {
  const mapped = kind === 'palette' ? 'colors' : kind
  return <div className={`fo-preview fo-preview-${mapped}`} aria-hidden="true">
    {mapped === 'colors' && <><span>Aa</span><span>Aa</span><span>Aa</span></>}
    {mapped === 'typography' && <div><b>Eine klare Aufgabe</b><span>Erklärung im Lesetext</span><small>Hilfe zum Feld</small></div>}
    {mapped === 'spacing' && <><div><b>Name</b><i/><small>So erscheint dein Name.</small></div><div><b>E-Mail</b><i/><small>Für unsere Antwort.</small></div></>}
    {mapped === 'shape' && <><span/><span/><span/></>}
    {mapped === 'icons' && <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg><span>Suchen</span></>}
    {mapped === 'motion' && <><span>A</span><i>→</i><span>A</span></>}
    {mapped === 'themes' && <><div><span>✓ Ausgewählt</span><i/></div><div><span>✓ Ausgewählt</span><i/></div></>}
    {mapped === 'interaction' && <><span className="fo-interaction-action">Weiter</span><span className="fo-interaction-focus">Tab ↹</span></>}
    {mapped === 'layout' && <div className="fo-layout"><span/><span/><span/></div>}
  </div>
}

/** Explicit presentation cards; legacy content pairs studies with adjacent links as a fallback. */
type ExplicitCard = {id: string; title: string; summary?: string | null; preview: string; href: string}
export function FoundationsOverview({ content, cards: explicit }: { content: Page['content']; cards?: readonly ExplicitCard[] }) {
  const blocks = content ?? []
  const legacyCards = blocks.flatMap((block, index) => {
    const href = firstLink(blocks[index + 1])
    return block.blockType === 'study' && block.kind !== 'overview' && href ? [{ block, href }] : []
  })
  const rest = blocks.filter((block, index) => block.blockType !== 'presentationCard' && (explicit?.length ? true : !(block.blockType === 'study' && block.kind !== 'overview' && firstLink(blocks[index + 1])) && !(index > 0 && blocks[index - 1].blockType === 'study' && (blocks[index - 1] as { kind?: string }).kind !== 'overview' && firstLink(block))))
  const interaction = explicit?.length ? undefined : blocks.find(block => block.blockName === 'interaction-overview')
  const interactionCopy = interaction?.blockType === 'text' ? interaction.body.root.children.slice(0, 2).map(node => (node.children as {text?:string}[] | undefined)?.map(child=>child.text??'').join('')??'') : []
  return <div className="foundations-overview">
    <div className="fo-grid">{explicit?.length
      ? explicit.map(card => <Link key={card.id} href={card.href} className="fo-card"><Preview kind={card.preview}/><div className="fo-card-copy"><h2>{card.title}<span aria-hidden="true">→</span></h2>{card.summary && <p>{card.summary}</p>}</div></Link>)
      : <>{legacyCards.map(({ block, href }) => <Link key={block.kind} href={href} className="fo-card">
        <Preview kind={block.kind}/><div className="fo-card-copy"><h2>{block.title}<span aria-hidden="true">→</span></h2><p>{block.explanation}</p></div>
      </Link>)}{interaction?.blockType === 'text' && firstLink(interaction) && <Link href={firstLink(interaction)!} className="fo-card"><Preview kind="interaction"/><div className="fo-card-copy"><h2>{interactionCopy[0]}<span aria-hidden="true">→</span></h2><p>{interactionCopy[1]}</p></div></Link>}</>}</div>
    <p className="fo-caption">Die Vorschauen sind schematisch. Beispiele und vorhandene Werte findest du auf den Themenseiten.</p>
    <details className="fo-study"><summary>{explicit?.length ? 'Ausführliche Studien' : 'Beispiel: Informationen ordnen und die nächste Aktion hervorheben'}</summary><Content blocks={rest.filter(block => block.blockType === 'study')}/></details>
    <details className="fo-sources"><summary>Quelle und Geltungsbereich</summary><Content blocks={rest.filter(block => block.blockType !== 'study' && block.blockName !== 'interaction-overview')}/></details>
  </div>
}
