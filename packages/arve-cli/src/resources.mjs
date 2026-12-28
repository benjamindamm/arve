import { hash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { dist, plain } from './paths.mjs'
import { ensure, name, version } from './options.mjs'

export const sha = (data) => hash('sha256', data)
export function save(dir, key, bytes) {
  const path = join(dir, key)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, bytes, { flag: 'wx' })
}

export function resources() {
  const index = JSON.parse(readFileSync(join(dist, 'resources.json'), 'utf8'))
  ensure(
    index.version === version && index.package === name && index.format === 1,
    'Installation unvollständig. Arve erneut installieren.',
    1,
  )
  function read(key) {
    ensure(
      /^[a-zA-Z0-9_./@-]+$/.test(key) && !key.split('/').includes('..') && Object.hasOwn(index.files, key),
      'Fehlende Ressource. Arve erneut installieren.',
      1,
    )
    const bytes = readFileSync(plain(join(dist, key)))
    ensure(sha(bytes) === index.files[key], 'Geänderte Ressource ' + key + '. Arve erneut installieren.', 1)
    return bytes
  }
  const list = (dir) =>
    Object.keys(index.files)
      .filter((k) => k.startsWith(dir + '/'))
      .map((k) => k.slice(dir.length + 1))
  function copy(dir, destination, except = []) {
    const items = list(dir)
    ensure(items.length > 0, 'Die Installation enthält keine Vorlage für ' + dir + '.', 1)
    for (const path of items) if (!except.includes(path)) save(destination, path, read(dir + '/' + path))
  }
  return { read, list, copy, version: index.version, renderer: index.renderer }
}
