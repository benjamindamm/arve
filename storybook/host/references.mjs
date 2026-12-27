import { readFileSync } from 'node:fs'
import { isAbsolute } from 'node:path'

// These URLs apply to local development and to the two local static servers only.
// Release builds use the separately reviewed list of approved targets.
const handbook = { id: 'shadcn', title: 'shadcn', start: 'handbuch-start--handbuch' }
const local = {
  dev: [{ ...handbook, url: 'http://127.0.0.1:6007' }],
  preview: [{ ...handbook, url: 'http://127.0.0.1:6107/bibliotheken/shadcn' }],
}
local.integration = [
  ...local.preview,
  { id: 'fixture', title: 'Prüfbibliothek', url: 'http://127.0.0.1:6108/fixture' },
]
local.portal = [{ ...handbook, url: 'http://127.0.0.1:6207/bibliotheken/shadcn' }]
local.portalTest = [
  { ...handbook, url: 'http://127.0.0.1:6307/bibliotheken/shadcn' },
  { ...local.integration[1], url: 'http://127.0.0.1:6308/fixture' },
]
function configured(mode) {
  const file =
    mode === 'release' ? process.env.ARVE_RELEASE_REFERENCES_FILE : process.env.ARVE_REFERENCES_FILE
  if (!file) return local[mode] ?? []
  if (!isAbsolute(file)) throw Error('Die Referenzliste benötigt einen absoluten Pfad.')
  const list = JSON.parse(readFileSync(file, 'utf8'))
  if (!Array.isArray(list)) throw Error('Referenzliste erwartet')
  return list
}

export function references(mode, entries = configured(mode)) {
  if (!['dev', 'preview', 'integration', 'portal', 'portalTest', 'release'].includes(mode))
    throw Error('Unbekannte Storybook-Umgebung')
  if (!entries.length) throw Error('Keine freigegebenen Storybook-Ziele konfiguriert')
  const refs = {}
  const approved = mode === 'release' ? configured('release') : []
  for (const { id, title, url, start } of entries) {
    if (
      typeof id !== 'string' ||
      !/^[a-z][a-z0-9-]*$/.test(id) ||
      id in refs ||
      typeof title !== 'string' ||
      !title.trim()
    ) {
      throw Error('Ungültige oder doppelte Referenz: ' + id)
    }
    if (start != null && (typeof start !== 'string' || !/^[\p{L}0-9-]+--[\p{L}0-9-]+$/u.test(start)))
      throw Error('Ungültige Startseite: ' + id)
    if (!URL.canParse(url)) throw Error('Ungültige Storybook-URL: ' + id)
    const target = new URL(url)
    const published = mode === 'release'
    if (
      target.username ||
      target.password ||
      target.search ||
      target.hash ||
      !['https:', 'http:'].includes(target.protocol) ||
      (published &&
        (target.protocol !== 'https:' ||
          !approved.some((ref) => ref.id === id && ref.url === url) ||
          /(^|\.)(localhost|local|test|invalid|example)$|^\d+\.|^\[/.test(target.hostname) ||
          /(^|[.\/-])(draft|preview|fixture|localhost|test)([.\/-]|$)/i.test(
            id + '/' + target.hostname + decodeURIComponent(target.pathname),
          )))
    ) {
      throw Error('Nicht zugelassenes Storybook-Ziel: ' + id)
    }
    refs[id] = { title, url: target.href.replace(/\/$/, '') }
  }
  return refs
}

// The portal needs the local Docs ID. Storybook itself only receives title and URL.
export function portalReferences(mode, entries = configured(mode)) {
  const refs = references(mode, entries)
  for (const { id, start } of entries) {
    if (start) refs[id].start = start
  }
  return refs
}

export function starts(mode) {
  return configured(mode)
    .filter((entry) => entry.start)
    .map(({ id, title, start }) => ({
      title,
      href: './?path=/docs/' + id + '_' + encodeURIComponent(start),
    }))
}
