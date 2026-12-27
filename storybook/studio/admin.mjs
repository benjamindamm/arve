// Run as the owner of the private workspace while the service is stopped.
import { existsSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { randomBytes } from 'node:crypto'
import { root, json } from '../scripts/paths.mjs'
import { parse, parseHandbook } from '../scripts/content.mjs'
import { configure } from './server/config.mjs'
import { backup, cleanup, restore, transfer } from './server/maintenance.mjs'
import { check, hash, FileAdapter, stableTree, exportTree, StudioError } from './server/files.mjs'
import { createBook } from './server/book.mjs'
import {
  overviewRole,
  overviewSourceIssue,
  overviewTemplates,
  templateId,
} from '../scripts/overview-templates.mjs'
import { catalog } from '../scripts/catalog.mjs'
import { libraryBindings } from '../scripts/view-model.mjs'
import { inside } from './server/config.mjs'

process.umask(0o077)
const [action, source, ...args] = process.argv.slice(2)
function config(path) {
  const raw = json(resolve(path))
  const version = join(root, 'dist', raw.editor ? 'studio' : 'studio-core', 'renderer.json')
  check(existsSync(version), 'Die konfigurierte Variante von Studio zuerst bauen.')
  return { ...raw, renderer: json(version).version }
}
async function run() {
  if (action === 'key') {
    check(process.stdout.isTTY, 'Zugang nur im persönlichen Terminal erzeugen.')
    const token = randomBytes(32).toString('hex')
    return { token, tokenHash: hash(token) }
  }
  if (action === 'restore') return restore(resolve(source), config(args[0]), args[1])
  if (action === 'bindings') {
    const dir = resolve(source)
    const pages = json(join(dir, 'navigation.json')).nav.map(({ id }) => {
      check(/^[a-z][a-z0-9-]*$/.test(id), 'Unbekannte Seitenkennung.')
      return json(join(dir, id + '.json'))
    })
    const bindings = libraryBindings(pages)
    writeFileSync(resolve(args[0]), JSON.stringify(bindings, null, 2) + '\n', {
      flag: 'wx',
      mode: 0o600,
      flush: true,
    })
    return {
      examples: Object.keys(bindings.examples).length,
      contracts: Object.keys(bindings.contracts).length,
    }
  }
  if (['validate', 'init', 'migrate'].includes(action)) {
    const { files, stamp } = stableTree(resolve(source))
    const { pages } = parseHandbook(files, { privateView: action !== 'init' })
    const system = pages[0].systemId
    const library = action === 'validate' && args[0] ? catalog(json(resolve(args[0]))) : undefined
    check(!library || library.ref === system, 'Falsche Systembibliothek.')
    const book = createBook(files, { id: system, library })
    if (action === 'validate') {
      for (const page of pages) {
        const issue = overviewSourceIssue(page, book.byId)
        check(!issue, page.file + ' · ' + issue)
      }
    }
    for (const p of pages)
      check(
        !p.editorial || ['draft', 'clarify', 'review', 'checked'].includes(p.editorial.status),
        p.file + ' · Unbekannter Redaktionsstatus.',
      )
    if (library) check(!book.issues.size, [...book.issues.values()].flat()[0])
    const content = files.get('navigation.yaml').toString()
    const legacy = !Object.hasOwn(parse(content), 'version')
    const result = {
      system,
      pages: pages.length,
      files: files.size,
      stamp,
      version: 1,
      legacy,
      editorial: pages.filter((p) => p.editorial).length,
      authorizations: 'Für Freigaben den geschützten Projektstand prüfen.',
      dependencies: library
        ? 'Geprüft'
        : book.issues.size + ' Seiten mit offenen Abhängigkeiten. Bei Bedarf Bibliothek angeben.',
    }
    if (action === 'validate')
      return {
        ...result,
        overviews: pages.filter(overviewRole).map((page) => ({
          file: page.file,
          template: templateId(overviewTemplates[overviewRole(page)]),
          explicit: Boolean(page.presentation),
        })),
      }
    if (action === 'migrate') {
      result.changes = legacy ? ['navigation.yaml'] : []
      if (!args[0]) return { ...result, dryRun: true }
      if (legacy) {
        const line = content.includes('\r\n') ? '\r\n' : '\n'
        const prefix = content.match(/^(?:---\r?\n)?/)?.[0] ?? ''
        files.set('navigation.yaml', Buffer.from(prefix + 'version: 1' + line + content.slice(prefix.length)))
      }
      const migrated = createBook(files, { id: system })
      result.output = migrated.stamp
    }
    const dest = resolve(args[0])
    check(!inside(resolve(source), dest), 'Neuen Ordner ausserhalb der Quelle wählen.')
    check(stableTree(resolve(source)).stamp === stamp, 'Quelle wurde inzwischen geändert.')
    if (action === 'init') new FileAdapter({ root: dest, managed: true }).initialize(files)
    else exportTree(dest, files)
    return result
  }
  check(
    ['backup', 'cleanup', 'transfer', 'export', 'check', 'working'].includes(action),
    'Unbekannter Befehl. Siehe studio/README.md.',
  )
  const { studio } = await configure(config(source))
  try {
    if (action === 'backup') return await backup(studio, args[0])
    if (action === 'cleanup') return cleanup(studio, { apply: args[0] === '--apply' })
    if (action === 'transfer')
      return await transfer(studio, config(args[0]), args[1], {
        actor: args[2],
        apply: args[3] === '--apply',
      })
    if (action === 'working') {
      const draft = studio.data.drafts[args[0]]
      check(draft, 'Unbekannter Entwurf.')
      check(!draft.blocked && draft.result, 'Entwurf ist unvollständig.')
      const system = studio.systems.get(draft.system)
      await studio.refresh(draft, system)
      const review = studio.review(draft, system)
      check(!review.errors.length, 'Der Entwurf muss zuerst geprüft werden.')
      const dir = resolve(args[1])
      check(
        dir.startsWith(join(studio.root, 'exports') + '/'),
        'Private Ergebnisse nur in den Exportordner der privaten Ablage kopieren.',
      )
      exportTree(dir, review.candidate)
      return { draft: draft.id, stamp: review.stamp, private: true }
    }
    const system = studio.systems.get(args[0])
    check(system, 'Unbekanntes Design-System.')
    const { files, stamp } = await system.adapter.target()
    const book = studio.approvedTarget(system, files)
    if (action === 'export') {
      const dir = resolve(args[1])
      check((await system.adapter.target()).stamp === stamp, 'Das Original hat sich geändert.')
      exportTree(dir, files)
    }
    return { system: system.id, pages: book.pages.length, stamp }
  } finally {
    studio.close()
  }
}
try {
  console.log(JSON.stringify(await run(), null, 2))
} catch (e) {
  console.error(
    e instanceof StudioError
      ? e.message
      : e.name === 'AssertionError'
        ? String(e.message).split('\n')[0].slice(0, 160)
        : 'Bitte Konfiguration, Pfade und Zugriffsrechte prüfen.',
  )
  process.exitCode = 1
}
