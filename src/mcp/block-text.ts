// Stable text projections for the block types in the published v1 data.
import { colorBlockText, type ColorPaletteData, type ContrastComparisonData } from '../docs/color-block-data'
import { componentSpecimenText, type ComponentSpecimenData } from '../docs/component-specimen-data'
import { layoutSpecimenText, type LayoutSpecimenData } from '../docs/layout-specimen-data'
import { motionText, type Motion } from '../docs/motion-data'
import { spacingText, type Comparison } from '../docs/spacing-comparison-data'
import { typeSpacingText, type TypeSpacingData } from '../docs/type-spacing-data'

const presentationPreviewLabels: Record<string, string> = {
  palette: 'Farbpalette',
  typography: 'Typografie',
  spacing: 'Abstände',
  shape: 'Form und Ebenen',
  icons: 'Icons',
  motion: 'Bewegung',
  interaction: 'Interaktion',
  layout: 'Layout',
  themes: 'Themes und Zustände',
}

function presentationCardText(block: {
  title?: string | null
  summary?: string | null
  preview?: string | null
  pageSlug?: string | null
}) {
  return [
    block.title,
    block.summary,
    block.preview && 'Vorschau: ' + presentationPreviewLabels[block.preview],
    block.pageSlug && 'Seite: ' + block.pageSlug,
  ]
    .filter(Boolean)
    .join(' — ')
}

export function semanticText(block: Record<string, unknown>) {
  switch (block.blockType) {
    case 'colorPalette':
    case 'contrastComparison':
      return colorBlockText(block as ColorPaletteData | ContrastComparisonData)
    case 'componentSpecimen':
      return componentSpecimenText(block as ComponentSpecimenData)
    case 'layoutSpecimen':
      return layoutSpecimenText(block as LayoutSpecimenData)
    case 'motionRoles':
    case 'motionDuration':
    case 'motionCurves':
      return motionText(block as Motion)
    case 'spacingRelations':
    case 'spacingInset':
      return spacingText(block as Comparison)
    case 'typographySpecimen':
    case 'spacingScale':
    case 'spacingExample':
      return typeSpacingText(block as TypeSpacingData)
    case 'presentationCard':
      return presentationCardText(block)
    case 'extensionExample':
      return [
        block.alternativeTitle,
        block.alternativeText,
        `Externes Beispiel: ${block.packageId}@${block.packageVersion}, Eintrag ${block.entryId}`,
        block.component ? `Handbuch-Kennung: ${block.component}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    case 'externalEmbed':
      return [
        block.title,
        block.alternativeText,
        `Externes Embed: ${block.url}`,
        block.component ? `Handbuch-Kennung: ${block.component}` : null,
      ]
        .filter(Boolean)
        .join('\n')
  }
}
