import {extensionExampleBlock} from '../../collections/extension-example'
import {externalEmbedBlock} from '../../collections/external-embed'
import type {ModuleDefinition} from '../definition'

const semantic = (block: {blockType: string} & Record<string, unknown>) =>
  [block.alternativeTitle, block.alternativeText, `Externes Beispiel: ${block.packageId}@${block.packageVersion}, Eintrag ${block.entryId}`, block.component ? `Handbuch-Kennung: ${block.component}` : null]
    .filter(Boolean)
    .join('\n')

const embedSemantic = (block: {blockType: string} & Record<string, unknown>) =>
  [block.title, block.alternativeText, `Externes Embed: ${block.url}`, block.component ? `Handbuch-Kennung: ${block.component}` : null]
    .filter(Boolean)
    .join('\n')

/** Generic external examples; package artifacts and browser hosting stay outside the Arve image. */
export const externalExamples: ModuleDefinition = {
  id: 'arve.external-examples',
  version: '0.4.0',
  moduleApiVersion: 1,
  blocks: ['extensionExample', 'externalEmbed'],
  contentBlocks: [
    {slug: 'extensionExample', definition: extensionExampleBlock, semantic},
    {slug: 'externalEmbed', definition: externalEmbedBlock, semantic: embedSemantic},
  ],
}
