import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validateExampleBlocks} from './extension-validation'

const block = (overrides: Record<string, unknown> = {}) => ({
  blockType: 'extensionExample',
  packageId: 'com.acme.reference-examples',
  packageVersion: '1.4.2',
  entryId: 'date-picker',
  propsSchemaVersion: 1,
  props: {label: 'Termin'},
  alternativeText: 'Textalternative',
  ...overrides,
})
const req = {context: {}} as any

test('a valid new example binding passes validation', async () => {
  await validateExampleBlocks({data: {content: [block()]}, originalDoc: null, req} as any)
})

test('changed example bindings must reference an available entry and valid props', async () => {
  await assert.rejects(validateExampleBlocks({data: {content: [block({props: {label: 'x'.repeat(81)}})]}, originalDoc: null, req} as any), /80/)
  await assert.rejects(validateExampleBlocks({data: {content: [block({packageId: 'com.unknown.pkg'})]}, originalDoc: null, req} as any), /nicht verfügbar/)
  await assert.rejects(validateExampleBlocks({data: {content: [block({entryId: 'missing'})]}, originalDoc: null, req} as any), /nicht vorhanden/)
  await assert.rejects(validateExampleBlocks({data: {content: [block({propsSchemaVersion: 2})]}, originalDoc: null, req} as any), /Props-Schema-Version/)
})

test('unchanged unavailable bindings stay editable and the migration context bypasses the check', async () => {
  const unavailable = block({packageId: 'com.unknown.pkg'})
  await validateExampleBlocks({data: {content: [unavailable]}, originalDoc: {content: [unavailable]}, req} as any)
  await validateExampleBlocks({data: {content: [block({packageId: 'com.unknown.pkg'})]}, originalDoc: null, req: {context: {arveModuleMigration: true}} as any} as any)
})
