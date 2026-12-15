// Only the official Pages build uses these historic, already published URLs.
// Never merge a developer's static export or a Studio workspace into the site.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { repo } from './paths.mjs'

export const revision = 'a29932ad2ff1a46ddceaf916c54c640bc9e98930'
export const archive = join(repo, '.runtime/pages-archive', revision)
const expected = 'd63c615d2d3631d6c1a975c4fd94e186ab5839820ac2262198b6f623c03dc5bc'
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex')

export function verifyArchive(directory) {
  const files = []
  function visit(name) {
    const path = join(directory, name)
    const info = lstatSync(path)
    if (info.isDirectory()) {
      const children = readdirSync(path)
      assert(children.length, 'Leeres Verzeichnis im öffentlichen Archiv')
      for (const child of children) visit(name ? name + '/' + child : child)
    } else {
      assert(info.isFile(), 'Unerwarteter Dateityp im öffentlichen Archiv')
      files.push([name, digest(readFileSync(path))])
    }
  }
  visit('')
  files.sort(([a], [b]) => (a < b ? -1 : a === b ? 0 : 1))
  assert.equal(
    digest(JSON.stringify(files)),
    expected,
    'Das öffentliche Archiv ist unvollständig oder verändert.',
  )
  return files.length
}

export function prepareArchive() {
  if (lstatSync(archive, { throwIfNoEntry: false })) return verifyArchive(archive)
  const parent = dirname(archive)
  mkdirSync(parent, { recursive: true })
  const work = mkdtempSync(join(parent, 'restore-'))
  try {
    const tar = join(work, 'public.tar')
    const source = join(work, 'out')
    mkdirSync(source)
    execFileSync('git', ['archive', '--format=tar', '--output=' + tar, revision], { cwd: repo })
    execFileSync('tar', ['-xf', tar, '-C', source])
    const count = verifyArchive(source)
    renameSync(source, archive)
    return count
  } finally {
    rmSync(work, { recursive: true, force: true })
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--revision')) console.log(revision)
  else console.log(prepareArchive(), 'geprüfte öffentliche Dateien aus', revision)
}
