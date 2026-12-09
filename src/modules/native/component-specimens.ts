import {componentSpecimenBlock} from '../../collections/component-specimen'
import {componentSpecimenText, type ComponentSpecimenData} from '../../docs/component-specimen-data'
import type {ModuleDefinition} from '../definition'
import examples from './component-specimen-examples.json'

const semantic = (block: {blockType: string} & Record<string, unknown>) => componentSpecimenText(block as unknown as ComponentSpecimenData)

export const componentSpecimens: ModuleDefinition = {
  id: 'arve.component-specimens',
  version: '0.3.0',
  moduleApiVersion: 1,
  blocks: ['componentSpecimen'],
  contentBlocks: [{slug: 'componentSpecimen', definition: componentSpecimenBlock, semantic}],
  examples,
}
