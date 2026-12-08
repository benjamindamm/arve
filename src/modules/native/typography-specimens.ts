import {typographySpecimenBlock} from '../../collections/type-spacing-blocks'
import {typeSpacingText, type TypeSpacingData} from '../../docs/type-spacing-data'
import type {ModuleDefinition} from '../definition'

const semantic = (block: {blockType: string} & Record<string, unknown>) => typeSpacingText(block as unknown as TypeSpacingData)

export const typographySpecimens: ModuleDefinition = {
  id: 'arve.typography-specimens',
  version: '0.3.0',
  moduleApiVersion: 1,
  blocks: ['typographySpecimen'],
  contentBlocks: [{slug: 'typographySpecimen', definition: typographySpecimenBlock, semantic}],
}
