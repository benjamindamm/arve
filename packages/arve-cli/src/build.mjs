import {
  chmodSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  rmdirSync,
} from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { ensure } from './options.mjs'
import { here, plain, jsonFile } from './paths.mjs'
import { project } from './project.mjs'
import { release } from './release.mjs'
import { render } from './render.mjs'
import { resources, save, sha } from './resources.mjs'

// An existing output remains replaceable only while its entire tree
// (including directory names) still matches the last completed build.
const marker = 'arve-build.json'
function fingerprint(dir) {
  const rows = []
  const visit = (folder, prefix) => {
    for (const name of readdirSync(folder).sort()) {
      const path = join(folder, name)
      const file = here(path)
      if (!prefix && name === marker) continue
      if (file.isDirectory()) {
        rows.push([prefix + name + '/'])
        visit(path, prefix + name + '/')
      } else {
        ensure(file.isFile() && file.nlink === 1, 'Ausgabe enthält Verknüpfungen oder Sonderdateien.')
        rows.push([prefix + name, sha(readFileSync(path))])
      }
    }
  }
  visit(dir, '')
  return sha(JSON.stringify(rows))
}
function previous(dir, project) {
  const info = here(plain(dir))
  if (!info) return null
  ensure(info.isDirectory(), 'Das Ausgabeziel ist keine eigene Arve-Ausgabe.')
  if (!readdirSync(dir).length) return 'empty'
  const manifest = join(dir, marker)
  ensure(
    here(manifest)?.isFile() && here(manifest).nlink === 1,
    'Fremder Zielordner. Ein leeres outDir wählen.',
  )
  const data = jsonFile(manifest, 'Ausgabemarkierung')
  ensure(
    data.format === 1 && data.project === project && data.sha256 === fingerprint(dir),
    'Zielordner gehört zu einem anderen Projekt oder wurde verändert. Ein leeres outDir wählen.',
  )
  return sha(readFileSync(manifest))
}

export function publishTree(model, generate) {
  const { out, project } = model
  const prior = previous(out, project)
  const parent = dirname(out)
  mkdirSync(parent, { recursive: true })
  const lock = join(parent, '.' + basename(out) + '.arve-build')
  ensure(
    !here(lock),
    'Ein Build ist aktiv oder wurde unterbrochen. Sicherung neben dem Ausgabeordner prüfen.',
  )
  mkdirSync(lock, { mode: 0o700 })
  const staging = mkdtempSync(join(lock, 'next-'))
  const last = join(lock, 'previous')
  try {
    generate(staging)
    const sha256 = fingerprint(staging)
    save(staging, marker, JSON.stringify({ format: 1, project, sha256 }) + '\n')
    chmodSync(staging, 0o777 & ~process.umask())
    ensure(previous(staging, project), 'Neue Ausgabe unvollständig.', 1)
    ensure(previous(out, project) === prior, 'Ausgabe während des Builds verändert.', 1)
    if (prior) renameSync(out, last)
    try {
      ensure(!here(out), 'Ausgabeziel ist inzwischen belegt.', 1)
      renameSync(staging, out)
    } catch (e) {
      if (prior && !here(out)) renameSync(last, out)
      throw e
    }
    if (prior) rmSync(last, { recursive: true })
    return sha256
  } finally {
    rmSync(staging, { recursive: true, force: true })
    if (!here(last)) rmdirSync(lock)
  }
}

export function build(values) {
  const model = project(values.config, { release: true })
  const assets = resources()
  const selected = release(model, values.release ?? process.env.ARVE_RELEASE_FILE, assets)
  const digest = publishTree(model, (dir) => render(assets, dir, model, selected))
  console.log(
    'Leseansicht · ' + model.out + '\nBereitstellen unter ' + model.basePath + '\nSHA-256 · ' + digest,
  )
}
