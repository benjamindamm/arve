import {test} from 'node:test'
import assert from 'node:assert/strict'
import {componentManifest, validateContractFieldFile, validateFieldUploads} from './structured-assets'

test('domain fields accept only their prescribed root file', () => {
  for (const [field, name] of [
    ['interface', 'interface.json'],
    ['tokens', 'tokens.json'],
    ['css', 'layout.css'],
    ['behavior', 'behavior.scxml'],
    ['accessibility', 'accessibility.html'],
  ] as const) {
    assert.equal(validateContractFieldFile(field, name), name)
    assert.throws(() => validateContractFieldFile(field, 'wrong.json'), /akzeptiert nur/)
    assert.throws(() => validateContractFieldFile(field, 'folder/' + name), /ohne Unterordner/)
  }
  assert.equal(validateContractFieldFile('accessibility', 'accessibility.rules.json'), 'accessibility.rules.json')
})

test('additional files keep relative paths but not prescribed names', () => {
  assert.equal(validateContractFieldFile('other', 'preview.png'), 'preview.png')
  assert.equal(validateContractFieldFile('other', 'docs/README.md'), 'docs/README.md')
  for (const name of ['interface.json', 'component.json', 'accessibility.html']) {
    assert.throws(() => validateContractFieldFile('other', name), /gehört in das feste Feld/)
  }
  for (const path of ['../secret.png', '/etc/passwd', 'a\\b.png', 'a//b.png']) {
    assert.throws(() => validateContractFieldFile('other', path), /Ungültiger Dateipfad/)
  }
})

test('field uploads reject duplicates and empty files', () => {
  const bytes = new Uint8Array([1])
  assert.deepEqual(validateFieldUploads([{field: 'interface', path: 'interface.json', bytes}]), [{path: 'interface.json', bytes}])
  assert.throws(() => validateFieldUploads([
    {field: 'other', path: 'preview.png', bytes},
    {field: 'other', path: 'preview.png', bytes},
  ]), /Doppelter Dateipfad/)
  assert.throws(() => validateFieldUploads([{field: 'css', path: 'layout.css', bytes: new Uint8Array()}]), /Leere Datei/)
  assert.throws(() => validateFieldUploads([]), /mindestens eine Datei/)
})

test('component.json is generated from the present files and reflects completeness', () => {
  const complete = componentManifest(['interface.json', 'tokens.json', 'layout.css', 'behavior.scxml', 'accessibility.html', 'accessibility.rules.json', 'ux.json', 'stories.json'])
  assert.equal(complete.status, 'complete')
  assert.deepEqual(complete.domains, {
    interface: 'interface.json',
    visual: {tokens: 'tokens.json', css: 'layout.css'},
    behavior: 'behavior.scxml',
    accessibility: {html: 'accessibility.html', rules: 'accessibility.rules.json'},
  })
  assert.equal(complete.ux, 'ux.json')
  assert.equal(complete.stories, 'stories.json')
  const partial = componentManifest(['interface.json', 'tokens.json'])
  assert.equal(partial.status, 'draft')
  assert.deepEqual(partial.domains, {interface: 'interface.json', visual: {tokens: 'tokens.json'}})
  assert.equal(partial.ux, undefined)
  const noRules = componentManifest(['interface.json', 'tokens.json', 'layout.css', 'behavior.scxml', 'accessibility.html'])
  assert.equal(noRules.status, 'complete')
  assert.equal(noRules.domains.accessibility, 'accessibility.html')
})
