import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { readBrand } from '../scripts/branding.mjs'

function setup(t) {
  const dir = mkdtempSync(join(tmpdir(), 'arve-brand-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const folder = join(dir, 'brand')
  mkdirSync(folder)
  const file = join(folder, 'brand.json')
  writeFileSync(join(folder, 'logo.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 10"/>')
  writeFileSync(join(folder, 'icon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"/>')
  writeFileSync(join(dir, 'private.svg'), 'private')
  symlinkSync('../private.svg', join(folder, 'link.svg'))
  return (options) => {
    writeFileSync(file, JSON.stringify({ name: 'Beispiel', ...options }))
    return readBrand(file)
  }
}

test('The default brand, text-only header and combined wordmark work without a network', (t) => {
  const standard = readBrand()
  assert.equal(standard.brand.name, 'Arve')
  assert.equal(standard.favicon, standard.brand.logo)
  assert.equal(standard.assets.size, 1)
  const configure = setup(t)
  const text = configure({ shortName: 'B' })
  assert.equal(text.brand.logo, null)
  assert.equal(text.brand.shortName, 'B')
  assert.equal(text.assets.size, 0)
  const { brand, favicon, assets } = configure({ logo: 'logo.svg', showName: false, favicon: 'icon.svg' })
  assert.equal(brand.showName, false)
  assert.notEqual(brand.logo, favicon)
  assert.deepEqual([...assets.keys()], [brand.logo.slice(2), favicon.slice(2)])
})

test('Invalid, hidden and external branding cannot silently enter the public UI', (t) => {
  const configure = setup(t)
  assert.throws(() => readBrand('relative.json'), /absoluten Pfad/)
  for (const invalid of [
    { name: ' ' },
    { showName: false },
    { showName: 'false' },
    { logo: 'https://example.org/mark.svg' },
    { favicon: '../private.svg' },
    { logo: 'link.svg' },
    { logo: 'brand.json' },
    { unknown: 'unused' },
  ])
    assert.throws(() => configure(invalid))
})
