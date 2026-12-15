import type { Block, Field } from 'payload'
import type { ModuleDefinition } from '../definition'
import {
  spacingIssue,
  spacingText,
  type Comparison,
} from '../../docs/spacing-comparison-data'
const text = (name: string, label: string, required = true): Field => ({
  type: 'text',
  name,
  label,
  required,
})
const size = (name: string, label: string): Field => ({
  type: 'number',
  name,
  label: label + ' (rem)',
  required: true,
  min: 0,
  max: 8,
  admin: { step: 0.125 },
})
function definition(slug: Comparison['blockType']): Block {
  const relations = slug === 'spacingRelations'
  const title = relations
    ? 'Abstände und Gruppierung'
    : 'Innen- und Aussenabstand'
  return {
    slug,
    labels: { singular: title, plural: title },
    fields: [
      {
        type: 'text',
        name: 'revision',
        label: 'Schablonenversion',
        required: true,
        defaultValue: '1.0.0',
        admin: relations
          ? {
              description:
                '1.0.0 vergleicht mehrere Abstufungen. 1.1.0 zeigt eine Abstufung in zwei Breiten mit seitlichem Freiraum.',
            }
          : { readOnly: true },
      },
      text('title', 'Titel'),
      text('description', 'Erläuterung', false),
      {
        type: 'number',
        name: 'referencePx',
        label: 'Bezugsgrösse für 1 rem in px',
        required: true,
        min: 8,
        max: 48,
      },
      ...(relations ? [] : [size('outerRem', 'Abstand zwischen Flächen')]),
      {
        type: 'array',
        name: 'modes',
        label: 'Varianten in Anzeigereihenfolge',
        minRows: relations ? 1 : 2,
        maxRows: 6,
        required: true,
        fields: [
          text('label', 'Bezeichnung'),
          size('paddingRem', 'Innenabstand'),
          ...(relations
            ? [
                size('relatedRem', 'Innerhalb einer Angabe'),
                size('itemRem', 'Zwischen Angaben'),
                size('topicRem', 'Zwischen Themen'),
              ]
            : []),
        ],
      },
      {
        type: 'array',
        name: 'items',
        label: 'Angaben',
        required: true,
        minRows: 2,
        maxRows: 10,
        validate: (items: unknown, { siblingData }: any) =>
          spacingIssue({ ...siblingData, items, blockType: slug }) ?? true,
        fields: [
          ...(relations
            ? [text('topic', 'Neues Thema beginnen (sonst leer lassen)', false)]
            : []),
          text('label', 'Beschriftung'),
          text('value', 'Wert'),
          ...(relations
            ? [
                text('help', 'Hinweis', false),
                text('longHelp', 'Langer Hinweis', false),
              ]
            : []),
        ],
      },
    ],
  }
}
const blocks = ['spacingRelations', 'spacingInset'] as const
export const spacingComparisons: ModuleDefinition = {
  id: 'arve.spacing-comparisons',
  version: '1.0.0',
  moduleApiVersion: 1,
  blocks,
  contentBlocks: blocks.map((slug) => ({
    slug,
    definition: definition(slug),
    semantic: (block) => spacingText(block as unknown as Comparison),
  })),
}
