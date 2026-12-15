// Local, disposable training data only. No live checkout, account or database access.
import { join } from 'node:path'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { root, system, generated, json } from '../scripts/paths.mjs'
import { libraryBindings } from '../scripts/view-model.mjs'
import { FileAdapter, stableTree, digest, id } from './server/files.mjs'
import { setEditorial } from './server/merge.mjs'
import { Studio } from './server/service.mjs'
import { serve } from '../scripts/preview.mjs'

export function demoLibrary(port) {
  const docs = join(generated, 'docs')
  const pages = json(join(docs, 'navigation.json')).nav.map((p) => json(join(docs, p.id + '.json')))
  const dist = join(root, 'dist/shadcn')
  const entries = json(join(dist, 'index.json')).entries
  const stories = Object.values(entries)
    .filter((item) => item.type === 'story')
    .map(({ id, title, name }) => ({ id, title, name }))
  const stamp = digest(readdirSync(join(dist, 'assets')).sort())
  return {
    ref: 'shadcn',
    title: 'shadcn',
    version: stamp.slice(0, 12),
    stamp,
    stories,
    url: 'http://localhost:' + port + '/bibliotheken/shadcn',
    ...libraryBindings(pages),
  }
}
const demoUser = { id: 'demo', name: 'Redaktion', roles: ['admin', 'author', 'publisher'], systems: ['*'] }
const users = () => [
  demoUser,
  { id: 'design', name: 'Designteam', roles: ['reviewer'], systems: ['*'] },
  { id: 'agent', name: 'Agent', roles: ['agent'], systems: ['*'] },
]

export async function demoStudio({ home, editor, port, renderer, withLibrary = true }) {
  const adapter = new FileAdapter({ root: join(home, 'handbook'), managed: true })
  const library = demoLibrary(port + 1)
  const cover = 'assets/button.png'
  const button = 'komponenten/button.md'
  const spacing = 'grundlagen/abstaende.md'
  const sample = (name) =>
    readFileSync(
      join(
        generated,
        'public',
        Object.values(library.contracts).find((c) => c.files['preview.png']?.includes('/' + name + '/'))
          .files['preview.png'],
      ),
    )
  if (!existsSync(adapter.root)) {
    const { files } = stableTree(join(system, 'content'))
    files.set(cover, sample('button'))
    files.set(
      button,
      Buffer.from(
        files
          .get(button)
          .toString()
          .replace(
            '<!-- section: sources -->',
            '![Button im Entwurf](../' + cover + ' "Arve · Beispiel")\n\n<!-- section: sources -->',
          ),
      ),
    )
    adapter.initialize(files)
  }
  const studio = new Studio({
    root: join(home, 'private'),
    project: 'demo',
    users,
    editor,
    renderer,
    systems: [{ id: 'shadcn', title: 'shadcn', adapter, library }],
  })
  if (!Object.keys(studio.data.drafts).length) {
    const v = await studio.dispatch(demoUser, 'create', {
      op: id(),
      system: 'shadcn',
      title: 'Button und Touch-Bedienung',
      page: 'shadcn-button',
      assign: 'agent',
    })
    const { folder } = v.draft
    const change = (name, fn, status) =>
      writeFileSync(
        join(folder, name),
        setEditorial(Buffer.from(fn(readFileSync(join(folder, name), 'utf8'))), { status }),
      )
    change(
      button,
      (s) =>
        s
          .replace(
            'Ein Button verändert etwas oder startet einen Vorgang. Für einen Ortswechsel ist ein Link besser.',
            'Ein Button löst eine Aktion aus. Führt die Aktion nur auf eine andere Seite, verwende einen Link.',
          )
          .replace(
            'Nutze für häufiges Antippen die grössere Fläche und ausreichend Abstand zur nächsten Aktion.',
            'Wähle auf Touchscreens die grössere Fläche. Prüfe auch den Abstand zur nächsten Aktion, damit ein Tipp das richtige Ziel trifft.',
          ),
      'review',
    )
    change(
      spacing,
      (s) =>
        s.replace(
          'Beginne mit der engsten Beziehung.',
          'Beginne mit der engsten Beziehung und prüfe die Abstände auch auf einem schmalen Bildschirm.',
        ),
      'draft',
    )
    writeFileSync(join(folder, cover), sample('button-group'))
    const updated = await studio.dispatch(demoUser, 'open', {
      draft: v.draft.id,
      refresh: true,
      page: 'shadcn-button',
    })
    await studio.dispatch(users()[2], 'comment', {
      op: id(),
      draft: v.draft.id,
      token: updated.token,
      page: 'shadcn-button',
      section: 'anatomy',
      text: 'Ich habe die Hinweise zu Touch-Zielen ergänzt. Passt das Bild der Button-Gruppe zum Beispiel?',
    })
  }
  const libraryServer = withLibrary
    ? serve('shadcn', port + 1, '/bibliotheken/shadcn/', 'http://127.0.0.1:' + port)
    : null
  return { studio, libraryServer }
}
