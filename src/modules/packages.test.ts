import {test} from 'node:test'
import assert from 'node:assert/strict'
import {extensionProtocol, extensionProtocolVersion, frameMessage, initMessage, manifestHash, validateManifest, validateProps, validatePropsSchema, PackageFormatError} from './packages'

const valid = {
  formatVersion: 1,
  id: 'com.acme.react-examples',
  version: '1.4.2',
  arveApi: {moduleApiVersion: 1},
  framework: {name: 'react', version: '19.2.0'},
  library: {name: '@acme/ui', version: '4.2.0'},
  static: {image: 'examples/acme-examples', root: '/usr/share/nginx/html'},
  entries: [{
    id: 'date-picker',
    title: 'Date Picker',
    description: 'Kalenderauswahl',
    propsSchemaVersion: 1,
    propsSchema: {type: 'object', properties: {label: {type: 'string', maxLength: 80}, size: {type: 'enum', values: ['sm', 'md', 'lg']}, disabled: {type: 'boolean'}}, required: ['label']},
    renderUrl: 'https://examples.acme.com/1.4.2/date-picker/index.html',
  }],
}
const changed = (mutate: (value: any) => void) => { const value = structuredClone(valid); mutate(value); return value }

test('a valid manifest is accepted and the hash is deterministic', () => {
  const manifest = validateManifest(valid)
  assert.equal(manifest.entries.length, 1)
  assert.deepEqual(manifest.static, {image: 'examples/acme-examples', root: '/usr/share/nginx/html'})
  assert.equal(manifest.entries[0].propsSchema.type, 'object')
  assert.equal(manifestHash('x'), manifestHash('x'))
  assert.notEqual(manifestHash('x'), manifestHash('y'))
  const local = changed(value => { value.entries[0].renderUrl = 'http://127.0.0.1:3022/1.4.2/button.html' })
  assert.equal(validateManifest(local).entries[0].renderUrl, 'http://127.0.0.1:3022/1.4.2/button.html')
})

test('manifest format rejects unsafe or unstable identities and URLs', () => {
  for (const mutate of [
    (value: any) => { value.formatVersion = 2 },
    (value: any) => { value.id = 'com..acme' },
    (value: any) => { value.version = 'latest' },
    (value: any) => { value.unknown = true },
    (value: any) => { value.entries[0].renderUrl = 'http://examples.acme.com/1.4.2/x' },
    (value: any) => { value.entries[0].renderUrl = 'https://user:secret@examples.acme.com/1.4.2/x' },
    (value: any) => { value.entries[0].renderUrl = 'https://examples.acme.com/9.9.9/x' },
    (value: any) => { value.entries[0].description = 'x'.repeat(501) },
    (value: any) => { value.static = {} },
    (value: any) => { value.static = {image: 'examples/acme', directory: 'examples/acme/dist'} },
    (value: any) => { value.static = {image: '/absolute'} },
    (value: any) => { value.static = {image: '../outside'} },
    (value: any) => { value.static = {image: 'examples/acme', root: 'relative'} },
    (value: any) => { value.static = {image: 'examples/acme', extra: true} },
    (value: any) => { value.entries.push({...value.entries[0]}) },
    (value: any) => { value.entries = Array.from({length: 101}, (_, index) => ({...value.entries[0], id: 'entry-' + index})) },
  ]) assert.throws(() => validateManifest(changed(mutate)), PackageFormatError)
})

test('the props subset is bounded and rejects executable or oversized schemas', () => {
  for (const schema of [
    {type: 'string'},
    {type: 'string', maxLength: 5001},
    {type: 'enum', values: Array.from({length: 101}, (_, index) => 'v' + index)},
    {type: 'object', properties: Object.fromEntries(Array.from({length: 21}, (_, index) => ['p' + index, {type: 'boolean'}]))},
    {type: 'object', properties: {a: {type: 'object', properties: {b: {type: 'object', properties: {c: {type: 'object', properties: {d: {type: 'boolean'}}}}}}}}},
    {type: 'string', pattern: '.*'},
    {type: 'string', $ref: '#/x'},
    {type: 'date'},
    {type: 'enum', values: Array.from({length: 100}, () => 'x'.repeat(200))},
  ]) assert.throws(() => validatePropsSchema(schema), PackageFormatError)
})

test('props values are validated against the pinned schema including size limits', () => {
  const schema = validatePropsSchema(valid.entries[0].propsSchema)
  validateProps(schema, {label: 'Termin', size: 'md', disabled: false})
  assert.throws(() => validateProps(schema, {label: 'x'.repeat(81)}), PackageFormatError)
  assert.throws(() => validateProps(schema, {label: 'Termin', size: 'xl'}), PackageFormatError)
  assert.throws(() => validateProps(schema, {label: 'Termin', extra: true}), PackageFormatError)
  assert.throws(() => validateProps(schema, {size: 'md'}), PackageFormatError)
  const arraySchema = validatePropsSchema({type: 'array', items: {type: 'string', maxLength: 400}})
  assert.throws(() => validateProps(arraySchema, Array.from({length: 100}, () => 'x'.repeat(400))), /exceed/)
  assert.throws(() => validateProps(schema, {label: 42}), PackageFormatError)
})

test('message envelopes and height bounds follow the versioned protocol', () => {
  assert.deepEqual(frameMessage({protocol: extensionProtocol, version: extensionProtocolVersion, type: 'ready'}), {type: 'ready'})
  assert.deepEqual(frameMessage({protocol: extensionProtocol, version: extensionProtocolVersion, type: 'height', height: 320, instanceId: 'abc'}, 'abc'), {type: 'height', height: 320})
  assert.equal(frameMessage({protocol: extensionProtocol, version: extensionProtocolVersion, type: 'height', height: 320, instanceId: 'other'}, 'abc'), null)
  assert.equal(frameMessage({protocol: 'wrong', version: 1, type: 'ready'}), null)
  assert.equal(frameMessage({protocol: extensionProtocol, version: 2, type: 'ready'}), null)
  assert.equal(frameMessage({protocol: extensionProtocol, version: 1, type: 'height', height: 10}), null)
  assert.equal(frameMessage({protocol: extensionProtocol, version: 1, type: 'height', height: 20001}), null)
  assert.equal(frameMessage({protocol: extensionProtocol, version: 1, type: 'height', height: 320.5}), null)
  assert.deepEqual(initMessage('abc', {label: 'Termin'}), {protocol: extensionProtocol, version: extensionProtocolVersion, type: 'init', instanceId: 'abc', props: {label: 'Termin'}})
})

test('only accept bounded focus coordinates from the initialized instance', () => {
  const data = {protocol: extensionProtocol, version: 1, type: 'focus', instanceId: 'abc', top: 20, bottom: 58}
  assert.deepEqual(frameMessage(data, 'abc'), {type: 'focus', top: 20, bottom: 58})
  const panel = {...data, panelTop: 4, panelBottom: 210}
  assert.deepEqual(frameMessage(panel, 'abc'), {type: 'focus', top: 20, bottom: 58, panelTop: 4, panelBottom: 210})
  for (const change of [{panelTop: -1}, {panelTop: 21}, {panelTop: undefined}, {panelBottom: 57}, {panelBottom: 20001}, {panelBottom: 90.5}, {panelBottom: undefined}]) {
    assert.equal(frameMessage({...panel, ...change}, 'abc'), null)
  }
  assert.equal(frameMessage(data, 'other'), null)
  assert.equal(frameMessage(data), null)
  for (const change of [{top: -1}, {top: 58}, {top: 80}, {bottom: 20001}, {bottom: 23.4}, {top: '0'}, {top: NaN}, {version: 2}]) {
    assert.equal(frameMessage({...data, ...change}, 'abc'), null)
  }
})
