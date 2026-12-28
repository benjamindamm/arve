import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { readFileSync, rmSync } from 'node:fs'
import { buildPortal } from '../../storybook/scripts/portal.mjs'
import { root } from '../../storybook/scripts/paths.mjs'
import assert from 'node:assert/strict'

export async function surfaces(dist) {
  const env = { ...process.env, STORYBOOK_DISABLE_TELEMETRY: '1', ARVE_STORYBOOK_MODE: 'portable' }
  delete env.ARVE_PORTAL
  for (const name of ['host', 'portable']) {
    const target = join(dist, name === 'host' ? 'manager' : 'handbook')
    execFileSync(
      join(root, 'node_modules/.bin/storybook'),
      [
        'build',
        '-c',
        name === 'host' ? '.arve' : '.storybook',
        '-o',
        target,
        '--disable-telemetry',
        '--quiet',
      ],
      { cwd: join(root, name), env, stdio: 'inherit' },
    )
    // Storybook project statistics and the template's development manifest
    // are not descriptions of the installed customer's handbook.
    for (const file of ['project.json', 'manifests', 'services'])
      rmSync(join(target, file), { recursive: true, force: true })
  }
  for (const connected of [false, true]) {
    await buildPortal('portal', join(dist, connected ? 'portal-studio' : 'portal'), './storybook/', {
      portable: true,
      connected,
    })
    execFileSync(
      process.execPath,
      ['studio/build.mjs', '--portable', ...(connected ? [] : ['--no-editor'])],
      { cwd: root, env, stdio: 'inherit' },
    )
  }
  const version = (dir) => JSON.parse(readFileSync(join(dist, dir, 'renderer.json'))).version
  assert.equal(version('studio'), version('studio-core'))
}
