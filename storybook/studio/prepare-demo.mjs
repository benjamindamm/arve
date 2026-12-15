// No package installation, repository checkout or customer configuration at startup.
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { root, generated } from '../scripts/paths.mjs'

if (
  !process.argv.includes('--no-editor') &&
  !existsSync(join(root, 'studio/editor/node_modules/lexical/package.json'))
) {
  console.error(
    'Für den optionalen Editor zuerst „npm ci --prefix studio/editor“ ausführen. Ohne Editor startet „npm run studio:core“.',
  )
  process.exit(1)
}
if (
  !existsSync(join(generated, 'docs/navigation.json')) ||
  !existsSync(join(root, 'dist/shadcn/index.json'))
) {
  console.log('Die lokale Beispielbibliothek wird vorbereitet.')
  execFileSync(process.execPath, [process.env.npm_execpath, 'run', 'build:shadcn'], {
    cwd: root,
    stdio: 'inherit',
  })
}
