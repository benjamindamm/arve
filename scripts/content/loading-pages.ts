import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

// Restore the approved reference including its example versions, section IDs and skill.
export function loadingSeedPage() {
  const source = new URL('./handbook-snapshot.json', import.meta.url)
  const snapshot = JSON.parse(readFileSync(source, 'utf8'))
  const system = snapshot.systems.find((seed: any) => seed.system.slug === 'shadcn')
  const page = system?.pages.find((entry: any) => entry.slug === 'shadcn-laden-und-fortschritt')
  assert(page && page._status === 'published', 'Freigegebene Referenz für Ladezustände fehlt.')
  return page
}
