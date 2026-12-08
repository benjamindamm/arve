import type {Page} from '../payload-types'

type Block = Extract<NonNullable<Page['content']>[number], {blockType: 'presentationCard'}>

/** Fallback rendering outside the explicit overview; the overview resolves the page link itself. */
export function PresentationCard({title, summary}: Block) {
  return <div className="presentation-card-fallback"><strong>{title}</strong>{summary && <p>{summary}</p>}</div>
}
