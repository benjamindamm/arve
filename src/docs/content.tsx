import { SiteAnchor } from './site-anchor'
import { blockAnchor } from './content-outline'
import { RichText } from './rich-text'
import { sitePath } from './site-path'
import type { Page } from '../payload-types'
import { MessageComparison } from './message-comparison'
import { WorkflowStudy } from './workflow-study'
import { ComponentStudy } from './component-studies'
import { FoundationStudy } from './foundation-studies'
import {blockRenderers} from '../modules/native/renderers'

type Block = NonNullable<Page['content']>[number]
type ContentBlock = Extract<Block, { blockType: 'text' | 'study' | 'componentStudy' | 'workflowStudy' | 'messageComparison' | 'colorPalette' | 'contrastComparison' | 'typographySpecimen' | 'spacingScale' | 'spacingExample' | 'spacingRelations' | 'spacingInset' | 'layoutSpecimen' | 'motionRoles' | 'motionDuration' | 'motionCurves' | 'componentSpecimen' | 'externalEmbed' | 'extensionExample' | 'presentationCard' }> |
  (Omit<Extract<Block, { blockType: 'guideline' }>, 'image'> & {
    image?: number | { url?: string | null; alt: string } | null
  })

export function Content({ blocks, system }: { blocks?: ContentBlock[] | null; system?: string }) {
  return blocks?.map((block, index) => {
    const key = block.id ?? index
    if ((block as any).moduleState && (block as any).moduleState !== 'enabled') {
      return <aside key={key} className="module-content-alternative"><p>Modul {(block as any).moduleState === 'disabled' ? 'deaktiviert' : 'nicht verfügbar'}</p><p style={{whiteSpace:'pre-line'}}>{(block as any).moduleAlternative ?? 'Dieser Inhalt ist derzeit nicht interaktiv verfügbar.'}</p></aside>
    }
    const Contributed=blockRenderers[block.blockType]
    if(Contributed)return <Contributed key={key} {...block}/>
    if (block.blockType === 'text') {
      return <RichText key={key} data={block.body} className="rich-text" />
    }
    if (block.blockType === 'study') {
      return <FoundationStudy key={key} kind={block.kind} title={block.title} explanation={block.explanation}
        source={block.source ?? undefined} revision={block.revision ?? undefined} />
    }

    if (block.blockType === 'componentStudy') {
      return <ComponentStudy key={key} kind={block.kind} title={block.title} explanation={block.explanation} system={system}
        source={block.source ?? undefined} revision={block.revision ?? undefined} />
    }

    if (block.blockType === 'workflowStudy') return <WorkflowStudy key={key} {...block} />

    if (block.blockType === 'messageComparison') return <MessageComparison key={key} {...block} />
    if (block.blockType !== 'guideline') return null

    const image = typeof block.image === 'object' ? block.image : null
    return (
      <figure key={key} className={'guideline guideline-' + block.recommendation}>
        <strong>{block.recommendation === 'do' ? 'Do' : 'Don’t'}</strong>
        {image?.url && <img src={sitePath(image.url)} alt={image.alt} />}
        <figcaption>{block.explanation}</figcaption>
        {image?.url && <SiteAnchor href={image.url} target="_blank" rel="noreferrer">Abbildung vergrössern</SiteAnchor>}
      </figure>
    )
  })?.map((element, index) => <div key={blocks?.[index].id ?? index} className="handbook-block" data-review-block={(blocks?.[index] as any)?.blockId || blocks?.[index].id} id={blockAnchor(blocks![index] as Block)}>{element}</div>)
}
