import { join } from 'node:path'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { id, FileAdapter } from '../server/files.mjs'
import { scaffold } from '../server/book.mjs'
import { Studio } from '../server/service.mjs'

export const png = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
  'base64',
)
export function temporary(t) {
  const root = mkdtempSync(join(tmpdir(), 'arve-studio-test-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  return root
}
export const people = ['author', 'reviewer', 'publisher', 'reader', 'agent', 'admin'].map((role) => ({
  id: role,
  name: 'User ' + role,
  roles: [role],
  systems: ['*'],
}))
export const [author, reviewer, publisher, reader, agent, admin] = people
export const page = 'pilot-guide-start'
export const file = 'guide/start.md'
export const seed = () => scaffold('pilot', 'Pilot', 'starter')
export function fixture(
  t,
  { editor = false, system, home, users = () => people, integrations, renderer } = {},
) {
  const root = home ?? temporary(t)
  if (!system) {
    const adapter = new FileAdapter({ root: join(root, 'target'), managed: true })
    adapter.initialize(seed())
    system = { id: 'pilot', title: 'Pilot', adapter }
  }
  const config = {
    root: join(root, 'private'),
    project: 'tests',
    users,
    systems: [system],
    editor,
    integrations,
    renderer,
  }
  let studio
  function restart(changes) {
    studio?.close()
    Object.assign(config, changes)
    studio = new Studio(config)
  }
  restart()
  t.after(() => studio?.close())
  const run = (user, action, payload = {}) => studio.dispatch(user, action, { op: id(), ...payload })
  const act = (user, action, view, extra = {}) =>
    run(user, action, { draft: view.draft.id, token: view.token, page: view.selected.id, ...extra })
  const open = (view, extra = {}) => act(publisher, 'open', view, { refresh: true, ...extra })
  const approve = (view) => act(publisher, 'approve', view, { seen: view.proof })
  return {
    run,
    act,
    open,
    approve,
    system,
    root,
    restart,
    config,
    get studio() {
      return studio
    },
  }
}
