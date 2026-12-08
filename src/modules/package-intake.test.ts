import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp, mkdir, rm, writeFile, symlink} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {loadPackages, packageOrigins, resolvePackageBinding} from './package-intake'

const manifest = {
  formatVersion: 1,
  id: 'com.acme.react-examples',
  version: '1.4.2',
  arveApi: {moduleApiVersion: 1},
  framework: {name: 'react', version: '19.2.0'},
  entries: [{
    id: 'date-picker',
    title: 'Date Picker',
    propsSchemaVersion: 1,
    propsSchema: {type: 'object', properties: {label: {type: 'string', maxLength: 80}}, required: ['label']},
    renderUrl: 'https://examples.acme.com/1.4.2/date-picker/index.html',
  }],
}

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), 'arve-packages-'))
  const directory = join(root, manifest.id, manifest.version)
  await mkdir(directory, {recursive: true})
  await writeFile(join(directory, 'manifest.json'), JSON.stringify(manifest))
  return root
}

test('valid package trees load with hash and derived origins', async () => {
  const root = await fixture()
  try {
    const packages = await loadPackages(root)
    assert.equal(packages.length, 1)
    assert.match(packages[0].manifestHash, /^[a-f0-9]{64}$/)
    assert.deepEqual(packageOrigins(packages), ['https://examples.acme.com'])
    const binding = {packageId: manifest.id, packageVersion: manifest.version, entryId: 'date-picker'}
    assert.equal(resolvePackageBinding(packages, binding).state, 'enabled')
    assert.equal(resolvePackageBinding(packages, {...binding, entryId: 'missing'}).state, 'unavailable')
    assert.equal(resolvePackageBinding(packages, {...binding, packageVersion: '9.9.9'}).state, 'unavailable')
    assert.equal(resolvePackageBinding(packages, binding, ['https://examples.acme.com']).state, 'blocked')
  } finally {
    await rm(root, {recursive: true, force: true})
  }
})

test('manifest identity must match its directory and stray entries are rejected', async () => {
  const root = await fixture()
  try {
    await writeFile(join(root, 'notes.txt'), 'x')
    await assert.rejects(loadPackages(root), /Unerwarteter Eintrag/)
  } finally {
    await rm(root, {recursive: true, force: true})
  }
  const mismatch = await fixture()
  try {
    await rm(join(mismatch, manifest.id), {recursive: true})
    const directory = join(mismatch, 'com.other.examples', manifest.version)
    await mkdir(directory, {recursive: true})
    await writeFile(join(directory, 'manifest.json'), JSON.stringify(manifest))
    await assert.rejects(loadPackages(mismatch), /passt nicht zum Verzeichnis/)
  } finally {
    await rm(mismatch, {recursive: true, force: true})
  }
})

test('symlinked manifests escaping the package root are rejected', async () => {
  const root = await fixture()
  const outside = await mkdtemp(join(tmpdir(), 'arve-outside-'))
  try {
    const external = join(outside, 'manifest.json')
    await writeFile(external, JSON.stringify(manifest))
    const file = join(root, manifest.id, manifest.version, 'manifest.json')
    await rm(file)
    await symlink(external, file)
    await assert.rejects(loadPackages(root), /verlässt das Paketverzeichnis/)
  } finally {
    await rm(root, {recursive: true, force: true})
    await rm(outside, {recursive: true, force: true})
  }
})
