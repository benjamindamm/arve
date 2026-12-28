import { readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { digest, hash } from './server/files.mjs'

// Keep the byte representation used by the first public CLI for existing approvals.
// Only Arve's own release number varies independently of the preview and its dependencies.
function rendererLockfile(bytes) {
  const lock = JSON.parse(bytes)
  const root = lock.packages?.['']
  if (!root || typeof lock.version !== 'string' || !lock.version || root.version !== lock.version)
    throw new Error('Versionsangaben im Storybook-Lockfile prüfen.')
  const firstPublicVersion = '0.9.0'
  lock.version = firstPublicVersion
  root.version = firstPublicVersion
  return JSON.stringify(lock, null, 2) + '\n'
}

export function rendererVersion(repo, sources, lockfile) {
  const files = new Set(sources)
  files.add(lockfile)
  const entries = [...files].sort().map((file) => {
    const bytes = readFileSync(file)
    return [relative(repo, file), hash(file === lockfile ? rendererLockfile(bytes) : bytes)]
  })
  return digest(entries)
}
