import { hash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Storybook derives the public bundle name from the entry filename. Give our
// entry a new name when the embedded manager changes, even on caching hosts.
const source = new URL('./navigation.js', import.meta.url)
export const managerRevision = hash('sha256', readFileSync(source)).slice(0, 16)

export function managerEntries(entries = []) {
  const directory = new URL('../.generated/', import.meta.url)
  const entry = new URL('arve-' + managerRevision + '.js', directory)
  mkdirSync(directory, { recursive: true })
  writeFileSync(entry, "import '../.arve/navigation.js'\n")
  return [...entries, fileURLToPath(entry)]
}
