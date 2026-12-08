import {layoutSpecimenBlock} from '../../collections/layout-specimen'
import {layoutSpecimenText, type LayoutSpecimenData} from '../../docs/layout-specimen-data'
import type {ModuleDefinition} from '../definition'

const semantic = (block: {blockType: string} & Record<string, unknown>) => layoutSpecimenText(block as unknown as LayoutSpecimenData)

export const layoutSpecimens: ModuleDefinition = {
  id: 'arve.layout-specimens',
  version: '0.3.0',
  moduleApiVersion: 1,
  blocks: ['layoutSpecimen'],
  contentBlocks: [{slug: 'layoutSpecimen', definition: layoutSpecimenBlock, semantic}],
}
