import { json as readJSON } from './paths.mjs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const digest = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex')
export function catalog(settings) {
  if (!settings) return
  const { ref, url, index, bindings, version, controls = {} } = settings
  const target = new URL(url)
  assert(
    (target.protocol === 'https:' ||
      (target.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(target.hostname))) &&
      !target.username &&
      !target.password &&
      !target.hash &&
      !target.search,
    'Ungültige Bibliotheksadresse.',
  )
  const source = readJSON(index)
  const stories = Object.values(source.entries)
    .filter((item) => item.type === 'story')
    .map(({ id, title, name }) => {
      assert(
        typeof id === 'string' &&
          /^[\p{L}0-9_-]+$/u.test(id) &&
          typeof title === 'string' &&
          typeof name === 'string',
        'Ungültiger Story-Eintrag.',
      )
      return { id, title, name, controls: controls[id] }
    })
  const projection = bindings ? readJSON(bindings) : {}
  return {
    ref,
    url: url.replace(/\/$/, ''),
    version,
    stories,
    examples: projection.examples,
    contracts: projection.contracts,
    // An approved build can serve the same library at a different origin.
    // Retain the URL-sensitive stamp for Studio's existing approval checks.
    contentStamp: digest([ref, version, stories, projection, source]),
    stamp: digest([ref, url, version, stories, projection, source]),
  }
}
