import {colorPaletteBlock, contrastComparisonBlock} from '../../collections/color-blocks'
import {colorBlockText, type ColorPaletteData, type ContrastComparisonData} from '../../docs/color-block-data'
import type {ModuleDefinition} from '../definition'

const semantic = (block: {blockType: string} & Record<string, unknown>) =>
  colorBlockText(block as unknown as ColorPaletteData | ContrastComparisonData)

/** Existing color specimen blocks under one native module identity; slugs, fields and data stay unchanged. */
export const colorSpecimens: ModuleDefinition = {
  id: 'arve.color-specimens',
  version: '0.3.0',
  moduleApiVersion: 1,
  blocks: ['colorPalette', 'contrastComparison'],
  contentBlocks: [
    {slug: 'colorPalette', definition: colorPaletteBlock, semantic},
    {slug: 'contrastComparison', definition: contrastComparisonBlock, semantic},
  ],
}
