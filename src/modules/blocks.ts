import type {Block, Field} from 'payload'

/** Portable block identity that survives export/import (the export path strips built-in row ids). */
export const portableBlockIdField: Field = {name: 'blockId', type: 'text', admin: {hidden: true}, index: false}

export function withPortableBlockIds(blocks: readonly Block[]): Block[] {
  return blocks.map(block => (block.fields.some(field => 'name' in field && field.name === 'blockId') ? block : {...block, fields: [...block.fields, portableBlockIdField]}))
}

/** Optional binding of a free block to one canonical section of the page type. */
export const sectionKeyField: Field = {name: 'sectionKey', type: 'text', index: false, admin: {description: 'Optional: Abschnitt der kanonischen Seitenstruktur, zu dem dieser Block gehört.'}}

export function withSectionKeys(blocks: readonly Block[]): Block[] {
  return blocks.map(block => (block.fields.some(field => 'name' in field && field.name === 'sectionKey') ? block : {...block, fields: [...block.fields, sectionKeyField]}))
}
