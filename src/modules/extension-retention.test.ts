import {test} from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup} from 'react-dom/server'
import {loadPackagesFromEnv, resolvePackageBinding} from './package-intake'
import {ExtensionExample} from '../docs/extension-example'

test('pinned package versions are exact and never silently fall back to another version', async () => {
  const packages = await loadPackagesFromEnv()
  const reference = packages.find(loaded => loaded.manifest.id === 'com.acme.reference-examples' && loaded.manifest.version === '1.4.2')
  assert(reference)
  assert.match(reference.manifestHash, /^[a-f0-9]{64}$/)
  const entry = reference.manifest.entries.find(item => item.id === 'date-picker')
  assert(entry)
  assert.equal(resolvePackageBinding(packages, {packageId: reference.manifest.id, packageVersion: reference.manifest.version, entryId: entry.id}).state, 'enabled')
  const onlyNewer = packages.map(loaded => ({...loaded, manifest: {...loaded.manifest, version: '9.9.9'}}))
  assert.equal(resolvePackageBinding(onlyNewer, {packageId: reference.manifest.id, packageVersion: reference.manifest.version, entryId: entry.id}).state, 'unavailable')
  assert.equal(resolvePackageBinding(packages, {packageId: reference.manifest.id, packageVersion: reference.manifest.version, entryId: 'missing'}).state, 'unavailable')
})

test('registered render URLs are HTTPS and the manifest hash is not an iframe integrity token', async () => {
  const packages = await loadPackagesFromEnv()
  for (const loaded of packages) {
    for (const entry of loaded.manifest.entries) {
      const url = new URL(entry.renderUrl)
      const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]'
      assert(url.protocol === 'https:' || (local && url.protocol === 'http:'), entry.renderUrl)
    }
    assert.match(loaded.manifestHash, /^[a-f0-9]{64}$/)
  }
})

test('stored design and content alternatives render without an installed package', () => {
  const base = {packageId: 'com.example.missing', packageVersion: '1.0.0', entryId: 'missing', alternativeTitle: 'Titel', alternativeText: 'Lesbare Alternative'}
  const unavailable = renderToStaticMarkup(ExtensionExample({...base, exampleState: 'unavailable'}))
  assert.match(unavailable, /Beispiel nicht verfügbar/)
  assert.match(unavailable, /Titel/)
  assert.match(unavailable, /Lesbare Alternative/)
  const blocked = renderToStaticMarkup(ExtensionExample({...base, exampleState: 'blocked'}))
  assert.match(blocked, /Beispiel gesperrt/)
  assert.match(blocked, /Lesbare Alternative/)
  const noUrl = renderToStaticMarkup(ExtensionExample({...base, exampleState: 'enabled', exampleRenderUrl: null}))
  assert.match(noUrl, /Beispiel nicht verfügbar/)
})
