import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { writeFileSync, appendFileSync } from 'node:fs'
import { GitAdapter } from '../server/git.mjs'
import { exportTree } from '../server/files.mjs'
import { temporary, seed, file } from './helpers.mjs'

export function repository(t, { mode = 'direct', provider, files = seed() } = {}) {
  const root = temporary(t)
  const remote = join(root, 'remote.git')
  const prefix = 'packages/design/handbook'
  const cwd = join(root, 'external')
  const env = { HOME: root, PATH: process.env.PATH, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' }
  const exec = (dir, ...args) =>
    execFileSync('git', ['-c', 'core.hooksPath=/dev/null', ...args], {
      cwd: dir,
      env,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim()
  const git = (...args) => exec(cwd, ...args)
  const raw = (...args) => exec(remote, ...args)
  exec(root, 'init', '--bare', '-b', 'main', remote)
  exec(root, 'init', '-b', 'main', cwd)
  git('config', 'user.name', 'Test Author')
  git('config', 'user.email', 'example@arve.invalid')
  git('remote', 'add', 'origin', remote)
  const content = join(cwd, prefix)
  exportTree(content, files)
  writeFileSync(join(cwd, 'code.txt'), 'unrelated')
  function send(msg, branch = 'incoming') {
    git('add', '.')
    git('commit', '-m', msg)
    git('push', 'origin', 'HEAD:refs/heads/' + branch)
    return git('rev-parse', 'HEAD')
  }
  const start = send('Initial', 'main')
  git('switch', '-c', 'incoming')
  const adapter = new GitAdapter({ root: join(root, 'git'), remote, prefix, mode, provider })
  const change = (text = 'External', name = file) => appendFileSync(join(content, name), '\n' + text + '\n')
  return {
    root,
    remote,
    prefix,
    cwd,
    content,
    git,
    raw,
    send,
    change,
    adapter,
    start,
    system: { id: 'pilot', title: 'Pilot', adapter },
  }
}
