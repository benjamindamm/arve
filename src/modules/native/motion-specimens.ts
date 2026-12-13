import type { Block, Field } from 'payload'
import type { ModuleDefinition } from '../definition'
import {
  motionIssue,
  motionText,
  motionKinds,
  axes,
  type Motion,
  type Kind,
} from '../../docs/motion-data'

const titles = {
  motionRoles: 'Bewegungsrollen',
  motionDuration: 'Dauer vergleichen',
  motionCurves: 'Verläufe vergleichen',
}
const text = (name: string, label: string): Field => ({
  type: 'text',
  name,
  label,
  required: true,
})
const duration = (): Field => ({
  type: 'number',
  name: 'duration',
  label: 'Dauer in ms',
  required: true,
  min: 1,
})
const curve = (): Field[] =>
  axes.map((name, i) => ({
    type: 'number',
    name,
    label: ['Punkt 1 · x', 'Punkt 1 · y', 'Punkt 2 · x', 'Punkt 2 · y'][i],
    required: true,
    min: 0,
    max: 1,
    defaultValue: [0, 0, 1, 1][i],
    admin: { step: 0.01 },
  }))
function block(slug: Kind): Block {
  const roles = slug === 'motionRoles'
  return {
    slug,
    labels: { singular: titles[slug], plural: titles[slug] },
    fields: [
      {
        type: 'text',
        name: 'revision',
        label: 'Schablonenversion',
        required: true,
        defaultValue: '1.0.0',
        admin: { readOnly: true },
      },
      text('title', 'Titel'),
      {
        type: 'textarea',
        name: 'alternativeText',
        label: 'Textalternative',
        required: true,
      },
      ...(roles
        ? []
        : [
            {
              type: 'number',
              name: 'slowFactor',
              label: 'Zeitlupenfaktor',
              defaultValue: 4,
              required: true,
              min: 2,
              max: 10,
            } as Field,
            ...(slug === 'motionDuration' ? curve() : [duration()]),
          ]),
      {
        type: 'array',
        name: 'samples',
        label: roles ? 'Rollen' : 'Vergleichsproben',
        required: true,
        minRows: 2,
        maxRows: 10,
        validate: (samples: unknown, { siblingData }: any) =>
          motionIssue({ ...siblingData, blockType: slug, samples }) ?? true,
        fields: [
          text('label', 'Bezeichnung'),
          ...(roles
            ? [
                text('trigger', 'Auslöser'),
                text('before', 'Vorher'),
                text('after', 'Nachher'),
                text('meaning', 'Bedeutung'),
                text('reduced', 'Ohne Bewegung'),
              ]
            : slug === 'motionDuration'
              ? [duration()]
              : curve()),
        ],
      },
    ],
  }
}
export const motionSpecimens: ModuleDefinition = {
  id: 'arve.motion-specimens',
  version: '1.0.0',
  moduleApiVersion: 1,
  blocks: [...motionKinds],
  contentBlocks: motionKinds.map((slug) => ({
    slug,
    definition: block(slug),
    semantic: (b) => motionText(b as unknown as Motion),
  })),
}
