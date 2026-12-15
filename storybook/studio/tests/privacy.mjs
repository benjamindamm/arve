import { strict as assert } from 'node:assert'
import { execFileSync } from 'node:child_process'
import {
  readFileSync,
  writeFileSync,
  appendFileSync,
  mkdirSync,
  readdirSync,
  rmSync,
  mkdtempSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildSystem } from '../../scripts/system.mjs'
import { buildPortal } from '../../scripts/portal.mjs'
import { root, json } from '../../scripts/paths.mjs'
import { configure } from '../server/config.mjs'
import { hash, id, FileAdapter, writeJSON } from '../server/files.mjs'
import { seed, author, publisher, people, file, page, png } from './helpers.mjs'

const work = mkdtempSync(join(tmpdir(), 'arve-privacy-'))
const configPath = join(work, 'studio.json')
const cfg = {
  project: 'public',
  usersFile: join(work, 'accounts.json'),
  home: join(work, 'private'),
  systems: [{ kind: 'files', id: 'pilot', title: 'Pilot', root: join(work, 'original'), managed: true }],
}
const admin = (...args) =>
  JSON.parse(
    execFileSync(process.execPath, [join(root, 'studio/admin.mjs'), ...args], {
      encoding: 'utf8',
      stdio: 'pipe',
    }),
  )
const hidden = ['notiz', 'kommentar', 'bild', 'entwurf'].map((k) => k + '-' + id())
const visible = 'freigegeben-' + id()
let studio
try {
  writeJSON(configPath, cfg)
  writeJSON(
    cfg.usersFile,
    people.map((p) => ({ ...p, tokenHash: hash(id()) })),
  )
  new FileAdapter(cfg.systems[0]).initialize(seed())
  const renderer = json(join(root, 'dist/studio-core/renderer.json')).version
  studio = (await configure({ ...cfg, renderer })).studio
  let view = await studio.dispatch(author, 'create', { op: id(), title: hidden[3], system: 'pilot', page })
  const draft = view.draft.id
  const edit = async (user, action, extra = {}) =>
    (view = await studio.dispatch(user, action, { page, draft, token: view.token, op: id(), ...extra }))
  const folder = view.draft.folder
  mkdirSync(join(folder, 'assets'))
  const name = hidden[2] + '.png'
  writeFileSync(join(folder, 'assets', name), png)
  appendFileSync(join(folder, file), '\n' + visible + '\n\n![Bild](../assets/' + name + ' "Team")\n')
  await edit(author, 'open', { refresh: true })
  await edit(author, 'note', { note: hidden[0] })
  await edit(author, 'comment', { text: hidden[1], section: 'notes' })
  await edit(author, 'select', { choice: 'keep', key: view.changes.find((c) => c.kind === 'placement').key })
  await edit(publisher, 'approve', { seen: view.proof })
  const approval = view.selected.approval.id
  await edit(publisher, 'integrate')
  const system = studio.systems.get('pilot')
  assert(!system.adapter.target().files.has('assets/' + name))
  studio.close()
  const content = join(work, 'export')
  admin('export', configPath, 'pilot', content)
  const compiled = buildSystem(content, undefined, join(work, 'public'))
  const refs = join(work, 'references.json')
  writeJSON(refs, [{ id: 'pilot', title: 'Pilot', url: 'http://127.0.0.1:6397/library' }])
  process.env.ARVE_REFERENCES_FILE = refs
  process.env.ARVE_PORTAL_CONTENT = JSON.stringify({ pilot: content })
  delete process.env.ARVE_STUDIO_ORIGIN
  const portal = join(work, 'portal')
  await buildPortal('portalTest', portal)
  let count = 0
  for (const dir of [content, compiled, portal]) {
    let positive = false
    const forbidden = [...hidden, draft, ...(dir === content ? [] : [approval])]
    for (const item of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (!item.isFile()) continue
      count++
      const bytes = readFileSync(join(item.parentPath, item.name))
      positive ||= bytes.includes(visible)
      for (const key of forbidden) {
        assert(!item.name.includes(key) && !bytes.includes(key), 'Private Daten in ' + item.name)
      }
    }
    assert(positive, 'Öffentlicher Prüftext fehlt in ' + dir)
  }
  // A copied ID in a later original must not grant a fresh export.
  const project = system.adapter.target()
  appendFileSync(join(system.adapter.resolve(), file), '\nNachträgliche Änderung\n')
  assert.throws(() => admin('export', configPath, 'pilot', join(work, 'blocked')), /Freigaben/)
  assert.notEqual(system.adapter.target().stamp, project.stamp)
  console.log(
    count,
    'Dateien geprüft · Freigegebener Text vorhanden. Entwurf, abgewähltes Bild, Gespräch und persönliche Daten fehlen. Veraltete Freigabe blockiert.',
  )
} finally {
  studio?.close()
  rmSync(work, { recursive: true, force: true })
}
