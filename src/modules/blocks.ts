import type {Block, Field} from 'payload'

/** Portable block identity that survives export/import (the export path strips built-in row ids). */
export const portableBlockIdField: Field = {name: 'blockId', type: 'text', admin: {hidden: true}, index: false}

export function withPortableBlockIds(blocks: readonly Block[]): Block[] {
  return blocks.map(block => (block.fields.some(field => 'name' in field && field.name === 'blockId') ? block : {...block, fields: [...block.fields, portableBlockIdField]}))
}
