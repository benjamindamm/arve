import { readFileSync, mkdirSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs'
import { resolve } from 'node:path'

// The two synthetic records point to this file in each independent app.
// Never overwrite an existing upload, including when an earlier test was interrupted.
export function installTestMedia(root, backup) {
  const folder = resolve(root, 'media')
  const created = mkdirSync(folder, { recursive: true })
  const files = []
  function cleanup() {
    for (const path of files) unlinkSync(path)
    if (created) rmdirSync(folder)
  }
  try {
    for (const slug of ['alpha', 'beta']) {
      const path = resolve(folder, slug + '.gif')
      const bytes = backup
        ? readFileSync(resolve(backup, slug + '.gif'))
        : Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64')
      writeFileSync(path, bytes, { flag: 'wx' })
      files.push(path)
    }
    return cleanup
  } catch (error) {
    cleanup()
    throw error
  }
}
