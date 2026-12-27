// Keep the shadcn build's generated registry separate from other builds in this checkout.
import { copyFileSync, cpSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { generated, repo } from './paths.mjs'
import { prepareDemos } from '../systems/shadcn/demos.mjs'
import { prepareProject } from '../systems/shadcn/project.mjs'

export function prepareNative() {
  const src = join(repo, 'examples/shadcn-examples')
  const dest = join(generated, 'examples/shadcn-examples')
  for (const file of [
    'registry/prepare.mjs',
    'registry/icons.jsx',
    'registry/ui.jsx',
    'registry/data.jsx',
    'registry/display.jsx',
    'registry/layers.jsx',
    'src/lib/utils.ts',
  ]) {
    const dir = join(dest, file, '..')
    mkdirSync(dir, { recursive: true })
    copyFileSync(join(src, file), join(dest, file))
  }
  cpSync(join(src, 'handbook'), join(dest, 'handbook'), {
    recursive: true,
    filter: (file) => !/\.(?:cjs|md|html|mjs)$/.test(file),
  })
  mkdirSync(join(generated, 'src/docs'), { recursive: true })
  copyFileSync(
    join(repo, 'src/docs/foundation-colors.json'),
    join(generated, 'src/docs/foundation-colors.json'),
  )
  execFileSync(process.execPath, ['registry/prepare.mjs', '--originals'], {
    cwd: dest,
    env: { ...process.env, ARVE_SOURCE: repo },
  })
  const demos = prepareDemos(dest, generated)
  prepareProject(dest, generated, demos)
}
