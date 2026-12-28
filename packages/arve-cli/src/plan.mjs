import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { scaffold } from '../../../storybook/studio/server/book.mjs'
import { context, installChoice } from './discovery.mjs'
import { here, plain } from './paths.mjs'
import { appendSystem, configModel, literals, readConfig } from './project.mjs'
import { resources, sha } from './resources.mjs'
import { ensure, name, version } from './options.mjs'
import { loadBook, tree } from './sources.mjs'

export function stamp(path) {
  const meta = here(plain(path))
  if (!meta) return null
  ensure(
    meta.isFile() && meta.nlink === 1 && meta.size <= 128 * 1024 * 1024,
    'Dateiziel prüfen. Verknüpfungen und Sonderdateien sind gesperrt.',
  )
  return sha(readFileSync(path))
}

function selection(values) {
  const { system: id, title, content, studio = 'off', skills = 'no', ref, start, profile } = values
  const url = values['storybook-url'],
    dir = values['storybook-dir']
  ensure(
    /^[a-z][a-z0-9-]{1,48}$/.test(id ?? '') && !Object.hasOwn(Object.prototype, id ?? ''),
    '--system · 2 bis 49 Zeichen, Kleinbuchstaben, Ziffern und Bindestriche. Mit einem Buchstaben beginnen.',
  )
  ensure(title?.trim() && title.length <= 100, '--title · Einen kurzen Titel angeben.')
  ensure(!(url && dir), 'Entweder --storybook-dir oder --storybook-url wählen.')
  ensure(content || dir || url, '--content, --storybook-url oder --storybook-dir angeben.')
  ensure(
    !content || !(url || dir) || ref,
    '--ref · Bei einer Kombination eine eigene Kennung für die Bibliothek wählen.',
  )
  ensure(dir || url || !(ref || start), '--ref und --start benötigen eine Bibliothek.')
  ensure(
    ['off', 'files', 'git'].includes(studio) && (content || studio === 'off'),
    '--studio · off oder mit einem Handbuch files oder git wählen.',
  )
  ensure(
    !profile || (content && ['empty', 'starter'].includes(profile)),
    '--profile · Für ein neues Handbuch empty oder starter wählen.',
  )
  ensure(['yes', 'no'].includes(skills), '--skills · yes oder no wählen.')
  const storybook =
    url || dir ? { id: ref ?? id, ...(url ? { url } : { dir }), ...(start ? { start } : {}) } : undefined
  return {
    id,
    title: title.trim(),
    ...(content ? { content, studio } : {}),
    ...(storybook ? { storybook } : {}),
  }
}

function skills(plan, assets) {
  const groups = new Map()
  for (const file of assets.list('skills')) {
    const [id, ...path] = file.split('/')
    if (!groups.has(id)) groups.set(id, new Map())
    groups.get(id).set(path.join('/'), assets.read('skills/' + file))
  }
  for (const [id, files] of groups) {
    const dir = join(plan.ctx.root, '.agents/skills', id)
    const hashes = Object.fromEntries([...files].map(([path, data]) => [path, sha(data)]))
    files.set(
      '.arve.json',
      Buffer.from(JSON.stringify({ package: name, version, files: hashes }, null, 2) + '\n'),
    )
    const all = [...files].map(([key, bytes]) => ({ path: join(dir, key), bytes }))
    const conflict = all.some(({ path, bytes }) => {
      const before = plan.observe(path)
      return before !== null && before !== sha(bytes)
    })
    if (conflict) {
      plan.conflicts.push(dir)
      continue
    }
    for (const { path, bytes } of all) plan.write(path, bytes)
  }
}

export function planInit(root, values) {
  const ctx = context(root)
  const system = selection(values)
  const assets = resources()
  const before = new Map(),
    writes = [],
    conflicts = [],
    empty = [],
    existing = new Set()
  const observe = (path) => {
    if (!before.has(path)) before.set(path, stamp(path))
    return before.get(path)
  }
  const write = (path, bytes) => {
    if (observe(path) === sha(bytes)) existing.add(path)
    else writes.push({ path, bytes, after: sha(bytes) })
  }
  for (const file of ctx.watched) observe(file)
  const install = installChoice(ctx, values['no-install'])
  const loc = { root, file: ctx.config, base: root }
  const current = observe(ctx.config) ? readConfig(loc) : null
  let source, config
  if (current) {
    const known = current.raw.systems.find((s) => s.id === system.id)
    source = readFileSync(ctx.config, 'utf8')
    if (known) {
      const { library, ...stored } = known
      ensure(
        isDeepStrictEqual({ studio: 'off', ...stored }, { studio: 'off', ...system }),
        'arve.config.ts · Diese Systemkennung ist schon anders belegt. Bestehende Einträge bleiben erhalten.',
      )
    } else source = appendSystem(source, system)
  } else
    source =
      'export default ' +
      JSON.stringify({ schemaVersion: 1, project: system.id, systems: [system] }, null, 2) +
      '\n'
  config = configModel(literals(source), loc, { allowNew: true, strictStart: true })
  const selected = config.systems.find((item) => item.id === system.id)
  let book
  if (system.content) {
    let files
    const dir = selected.content
    ensure(!here(dir) || here(dir).isDirectory(), '--content benötigt ein Verzeichnis.')
    if (here(dir) && readdirSync(dir).length) {
      const snapshot = tree(dir)
      files = snapshot.files
      for (const [path, bytes] of files) {
        const target = join(dir, path)
        before.set(target, sha(bytes))
        existing.add(target)
      }
    } else {
      empty.push(dir)
      files = scaffold(system.id, system.title, values.profile ?? 'empty')
      for (const [path, bytes] of files) write(join(dir, path), bytes)
    }
    book = loadBook(selected, files, assets.renderer)
  }
  if (selected.storybook?.dir)
    for (const key of ['index.json', 'index.html', 'iframe.html']) observe(join(selected.storybook.dir, key))
  for (const [path] of config.inputs) if (here(path)?.isFile()) observe(path)
  if (values.skills === 'yes') skills({ ctx, observe, write, conflicts }, assets)
  write(ctx.config, Buffer.from(source))
  return { ctx, selected, before, writes, existing, conflicts, empty, book, install, values }
}

export function invocation(ctx) {
  if (ctx.manager.includes('yarn')) return 'yarn arve'
  if (ctx.manager.includes('pnpm')) return 'pnpm exec arve'
  if (ctx.manager === 'npm') return 'npx arve'
  return 'arve'
}

export function describe(plan) {
  const { ctx, selected, writes, existing, conflicts, install, before, book } = plan
  const file = (path) => relative(ctx.root, path)
  const out = [
    'Projekt  ' + ctx.root,
    'Paket    ' +
      name +
      '@' +
      version +
      ' · ' +
      ctx.manager +
      (install ? ' installieren' : ' lokal verwenden'),
    'System   ' + selected.title + ' (' + selected.id + ')',
    'Portal   ' + invocation(ctx) + ' dev',
    (install ? 'Ändern   ' : 'Behalten ') + file(ctx.file),
    (install ? (before.get(ctx.lock) ? 'Ändern   ' : 'Anlegen  ') : 'Behalten ') +
      (install || before.get(ctx.lock) ? file(ctx.lock) : 'vorhandene Paketverwaltung'),
  ]
  if (selected.storybook) {
    out.push(
      'Original ' +
        (selected.storybook.url ?? file(selected.storybook.dir) + ' · dev zeigt die lokale Adresse'),
      'Suche    Eigener Storybook-Index. Weitere Bibliotheken einzeln mit arve init ergänzen.',
    )
  }
  if (book) out.push('Handbuch ' + file(selected.content) + ' · ' + book.pages.length + ' Seiten')
  if (selected.studio !== 'off')
    out.push(
      'Studio   ' +
        (selected.studio === 'git'
          ? 'Vorschlag über Git'
          : 'Ordner vergleichen, verwaltetes Ziel übernehmen'),
      'Vor dem Start private Ablage, Konten und Rollen ausserhalb des Projekts einrichten. Keine Anmeldung oder Übertragung bei init.',
    )
  for (const path of existing) out.push('Behalten ' + file(path))
  for (const path of conflicts)
    out.push('Konflikt ' + file(path) + ' · lokale Anleitung vollständig auslassen')
  for (const { path } of writes) out.push((before.get(path) ? 'Ergänzen ' : 'Anlegen  ') + file(path))
  if (!install && !writes.length) out.push('Keine Änderungen.')
  return out.join('\n')
}
