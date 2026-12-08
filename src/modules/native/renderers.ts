import type {ComponentType} from 'react'
import {ColorPalette, ContrastComparison} from '../../docs/color-blocks'
import {ComponentSpecimen} from '../../docs/component-specimen'
import {ExtensionExample} from '../../docs/extension-example'
import {ExternalEmbed} from '../../docs/external-embed'
import {LayoutSpecimen} from '../../docs/layout-specimen'
import {PresentationCard} from '../../docs/presentation-card'
import {SpacingExample, SpacingScale, TypographySpecimen} from '../../docs/type-spacing-blocks'

/**
 * Presentation map for contributed blocks. Kept out of the registry so the
 * MCP/projection paths stay React-free and Payload remains untouched.
 */
export const blockRenderers: Record<string, ComponentType<any>> = {
  colorPalette: ColorPalette,
  contrastComparison: ContrastComparison,
  typographySpecimen: TypographySpecimen,
  spacingScale: SpacingScale,
  spacingExample: SpacingExample,
  componentSpecimen: ComponentSpecimen,
  layoutSpecimen: LayoutSpecimen,
  extensionExample: ExtensionExample,
  externalEmbed: ExternalEmbed,
  presentationCard: PresentationCard,
}
