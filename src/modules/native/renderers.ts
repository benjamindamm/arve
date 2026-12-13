import {SpacingComparison} from '../../docs/spacing-comparison'
import {MotionSpecimen} from '../../docs/motion-specimens'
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
  spacingRelations: SpacingComparison,
  spacingInset: SpacingComparison,
  spacingExample: SpacingExample,
  componentSpecimen: ComponentSpecimen,
  layoutSpecimen: LayoutSpecimen,
  motionRoles: MotionSpecimen,
  motionDuration: MotionSpecimen,
  motionCurves: MotionSpecimen,
  extensionExample: ExtensionExample,
  externalEmbed: ExternalEmbed,
  presentationCard: PresentationCard,
}
