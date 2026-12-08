import {spacingExampleBlock, spacingScaleBlock} from '../../collections/type-spacing-blocks'
import {typeSpacingText, type TypeSpacingData} from '../../docs/type-spacing-data'
import type {ModuleDefinition} from '../definition'

const semantic = (block: {blockType: string} & Record<string, unknown>) => typeSpacingText(block as unknown as TypeSpacingData)

export const spacingSpecimens: ModuleDefinition = {
  id: 'arve.spacing-specimens',
  version: '0.3.0',
  moduleApiVersion: 1,
  blocks: ['spacingScale', 'spacingExample'],
  contentBlocks: [
    {slug: 'spacingScale', definition: spacingScaleBlock, semantic},
    {slug: 'spacingExample', definition: spacingExampleBlock, semantic},
  ],
}
