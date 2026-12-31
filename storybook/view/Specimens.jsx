import { TypeSpecimen } from './TypeSpecimen'
import { ThemeComparison } from './ThemeComparison'
import { FoundationCardPreview } from '@arve/docs/foundation-card-preview'
import { LayoutVisual } from '@arve/docs/layout-visuals'
import '@arve/docs/layout-guide.css'
import { ColorPalette, ContrastComparison } from '@arve/docs/color-blocks'
import { SpacingScale } from '@arve/docs/type-spacing-blocks'
import { SpacingComparison } from '@arve/docs/spacing-comparison'
import { MotionSpecimen } from '@arve/docs/motion-specimens'
import { LayoutSpecimen } from '@arve/docs/layout-specimen'
import { WorkflowStudy } from '@arve/docs/workflow-study'
import { FoundationStudy } from '@arve/docs/foundation-studies'
import { Visual, PaletteVisual } from '@arve/docs/data-visualization-specimens'
import '@arve/docs/data-visualization-guide.css'
import '@arve/docs/color-blocks.css'
import '@arve/docs/spacing-comparison.css'
import '@arve/docs/type-spacing-blocks.css'
import '@arve/docs/motion-specimens.css'
import '@arve/docs/layout-specimen.css'
import '@arve/docs/foundations-overview.css'
import { useHandbook } from './Context'
import { StoryLink } from './Links'
import { BoundStory, Example } from './Example'
import { sketchParts } from '../scripts/overview-templates.mjs'

const components = {
  colorPalette: ColorPalette,
  themeComparison: ThemeComparison,
  typeSpecimen: TypeSpecimen,
  contrastComparison: ContrastComparison,
  spacingRelations: SpacingComparison,
  spacingInset: SpacingComparison,
  spacingScale: SpacingScale,
  motionRoles: MotionSpecimen,
  motionDuration: MotionSpecimen,
  motionCurves: MotionSpecimen,
  layoutSpecimen: LayoutSpecimen,
  workflowStudy: WorkflowStudy,
  study: FoundationStudy,
}

export function Cards({ cards, previews }) {
  const { pages } = useHandbook()
  return (
    <div className="fo-grid">
      {cards.map(({ data, name, anchor }) => {
        const target = pages.get(data.pageSlug)?.docsId
        const key = previews ? data.preview : name
        const content = (
          <>
            {previews && <FoundationCardPreview kind={data.preview} />}
            <div className="fo-card-copy" id={anchor}>
              <h2>
                {data.title}
                {target && <span aria-hidden="true">→</span>}
              </h2>
              {data.summary && <p>{data.summary}</p>}
            </div>
          </>
        )
        return target ? (
          <StoryLink key={key} id={target} className="fo-card" elementId={name}>
            {content}
          </StoryLink>
        ) : (
          <div key={key} id={name} className="fo-card">
            {content}
          </div>
        )
      })}
    </div>
  )
}

export function Specimen({ section: { name, data } }) {
  if (data.type === 'story') return <BoundStory data={data} />
  if (['extensionExample', 'externalEmbed'].includes(data.type))
    return data.story || data.asset ? (
      <Example data={data} />
    ) : (
      <p role="alert">Beispiel nicht verfügbar. {data.alternativeText}</p>
    )
  const Component = components[data.type]
  if (!Component) throw Error('Unbekannte Probe ' + data.type)
  return <Component {...data} blockType={data.type} blockName={name} />
}

export function TextVisual({ name = '' }) {
  if (name.startsWith('guide-visual-')) return <LayoutVisual kind={name.slice(13)} />
  if (name.startsWith('guide-sketch-')) {
    const kind = name.slice(13)
    const count = sketchParts[kind]
    if (!count) return null
    return (
      <div aria-hidden="true" className={'sketch ' + kind}>
        {Array.from({ length: count }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    )
  }
  if (name.startsWith('dv-palette-'))
    return (
      <div className="dv-page">
        <PaletteVisual kind={name.slice(11)} />
      </div>
    )
  if (name.startsWith('dv-visual-'))
    return (
      <div className="dv-page">
        <Visual kind={name.slice(10)} />
      </div>
    )
  return null
}
