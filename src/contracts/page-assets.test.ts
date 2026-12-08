import {test} from 'node:test'
import assert from 'node:assert/strict'
import {
  assetRevision,
  buildAssetSet,
  contractAssetLimits,
  normalizeAssetPath,
  pageAssetContract,
  parseComponentStructure,
  validateAssetInputs,
  type AssetFileInput,
} from './page-assets'

const file = (path: string, content: string | Buffer): AssetFileInput => ({path, bytes: Buffer.from(content)})
const component = (overrides: Record<string, unknown> = {}) => JSON.stringify({
  status: 'complete',
  domains: {
    interface: 'interface.json',
    visual: {css: 'layout.css'},
    behavior: 'behavior.scxml',
    accessibility: {html: 'accessibility.html', rules: 'accessibility.rules.json'},
  },
  ux: 'ux.json',
  stories: 'stories.json',
  ...overrides,
})

test('asset paths are relative, POSIX-normalized and reject traversal', () => {
  assert.equal(normalizeAssetPath('components/button/interface.json'), 'components/button/interface.json')
  for (const value of ['../secret.json', '/etc/passwd', 'C:/secret.json', 'a\\b.json', 'a//b.json', 'a/./b.json', '']) {
    assert.throws(() => normalizeAssetPath(value), /ungültig|relativ|Segment/, value)
  }
})

test('upload limits, duplicate paths and executable types are rejected', () => {
  assert.throws(() => validateAssetInputs([]), /mindestens/)
  assert.throws(() => validateAssetInputs([file('a.json', '{}'), file('a.json', '{}')]), /Doppelter/)
  assert.throws(() => validateAssetInputs([file('a.js', 'x')]), /Dateityp/)
  assert.throws(() => validateAssetInputs([file('a.json', '')]), /Leere/)
  assert.throws(() => validateAssetInputs([file('a.json', Buffer.alloc(contractAssetLimits.maxFileBytes + 1))]), /8 MB/)
  const many = Array.from({length: contractAssetLimits.maxFiles + 1}, (_, index) => file(`f${index}.json`, '{}'))
  assert.throws(() => validateAssetInputs(many), /Höchstens/)
  assert.throws(() => validateAssetInputs([file('a.json', Buffer.alloc(6 * 1024 * 1024)), file('b.json', Buffer.alloc(6 * 1024 * 1024)), file('c.json', Buffer.alloc(6 * 1024 * 1024))]), /16 MB/)
})

test('a structured set derives sources, status and a stable revision', () => {
  const inputs = [
    file('component.json', component()),
    file('interface.json', '{"name":"Action"}'),
    file('layout.css', 'button{padding:12px}'),
    file('behavior.scxml', '<scxml initial="ready"/>'),
    file('accessibility.html', '<button>Action</button>'),
    file('accessibility.rules.json', '{}'),
    file('ux.json', '{}'),
    file('stories.json', '{}'),
  ]
  const first = buildAssetSet(inputs)
  const second = buildAssetSet(inputs)
  assert.equal(first.status, 'complete')
  assert.equal(first.revision, second.revision)
  assert.match(first.revision, /^[a-f0-9]{64}$/)
  assert.equal(first.sources.interface, 'interface.json')
  assert.equal(first.sources.css, 'layout.css')
  assert.equal(first.sources.behavior, 'behavior.scxml')
  assert.equal(first.sources.accessibility, 'accessibility.html')
  assert.equal(first.sources.accessibilityRules, 'accessibility.rules.json')
  assert.equal(first.sources.ux, 'ux.json')
  assert.equal(first.sources.stories, 'stories.json')
  assert.deepEqual(first.warnings, [])
  assert.equal(first.fileCount, 8)
  assert.equal(first.files.find(file => file.path === 'interface.json')?.encoding, 'utf8')
})

test('merge keeps unuploaded base files, replace removes them', () => {
  const base = buildAssetSet([
    file('component.json', component()),
    file('interface.json', '{"old":true}'),
    file('behavior.scxml', '<scxml initial="old"/>'),
  ])
  const merged = buildAssetSet([file('interface.json', '{"new":true}')], {baseFiles: base.files})
  assert.equal(merged.files.find(file => file.path === 'interface.json')?.content, '{"new":true}')
  assert.match(merged.files.find(file => file.path === 'behavior.scxml')?.content ?? '', /old/)
  const replaced = buildAssetSet([file('interface.json', '{"new":true}')], {baseFiles: base.files, mode: 'replace'})
  assert.deepEqual(replaced.files.map(file => file.path), ['interface.json'])
  assert.equal(replaced.status, 'unstructured')
})

test('nested component folders are normalized to the component root', () => {
  const set = buildAssetSet([
    file('button/component.json', component()),
    file('button/interface.json', '{}'),
  ])
  assert.deepEqual(set.files.map(file => file.path), ['component.json', 'interface.json'])
  assert.equal(set.sources.interface, 'interface.json')
})

test('missing shared references become warnings, not a failed upload', () => {
  const set = buildAssetSet([
    file('component.json', component({domains: {interface: 'interface.json', visual: {tokens: '../../tokens.json', css: 'layout.css'}, behavior: 'behavior.scxml'}})),
    file('interface.json', '{}'),
    file('layout.css', 'button{}'),
    file('behavior.scxml', '<scxml/>'),
  ])
  assert.equal(set.status, 'complete')
  assert.equal(set.sources.tokens, undefined)
  assert(set.warnings.some(warning => warning.includes('../../tokens.json')))
})

test('unstructured or invalid definitions stay usable as a file list', () => {
  const plain = buildAssetSet([file('README.md', '# Contract')])
  assert.equal(plain.status, 'unstructured')
  assert.match(plain.warnings[0], /component.json/)
  const invalid = buildAssetSet([file('component.json', '{invalid'), file('README.md', '# Contract')])
  assert.equal(invalid.status, 'unstructured')
  assert.match(invalid.warnings[0], /kein gültiges JSON/)
})

test('component projection separates text, binary artifacts and style assets', () => {
  const binary = Buffer.from([0, 1, 2, 255])
  const set = buildAssetSet([
    file('component.json', component()),
    file('interface.json', '{"name":"Action"}'),
    file('layout.css', 'button{}'),
    file('preview.png', binary),
  ])
  const contract = pageAssetContract(set, 'action')
  assert.equal(contract.library, 'page')
  assert.equal(contract.origin, 'page-assets')
  assert.equal(contract.component, 'action')
  assert.equal(contract.revision, set.revision)
  assert.deepEqual(Object.keys(contract.files).sort(), ['component.json', 'interface.json', 'layout.css'].sort())
  assert.equal(contract.artifacts['preview.png'], set.files.find(file => file.path === 'preview.png')?.sha256)
  assert.deepEqual(contract.styleAssets.map(asset => [asset.path, asset.kind]), [['layout.css', 'stylesheet'], ['preview.png', 'image']])
  assert.equal(assetRevision(set.files), set.revision)
})

test('base64 storage round-trips binary content and hashes', () => {
  const set = buildAssetSet([file('preview.png', Buffer.from([0, 1, 2, 255]))])
  const stored = set.files[0]
  assert.equal(stored.encoding, 'base64')
  assert.deepEqual(Buffer.from(stored.content, 'base64'), Buffer.from([0, 1, 2, 255]))
})

test('parseComponentStructure ignores non-object domains and missing references', () => {
  const files = buildAssetSet([file('component.json', JSON.stringify({status: 'draft', domains: {interface: 42}}))])
  const parsed = parseComponentStructure(files.files)
  assert.equal(parsed.status, 'draft')
  assert.deepEqual(parsed.sources, {})
})
