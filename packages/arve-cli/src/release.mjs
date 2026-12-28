import { z } from 'zod'
import { dirname, join, resolve } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { readFileSync } from 'node:fs'
import { ensure } from './options.mjs'
import { address, validate } from './project.mjs'
import { contains, jsonFile, overlaps, plain } from './paths.mjs'
import { sha } from './resources.mjs'
import { loadBook, tree } from './sources.mjs'
import { proofOf } from './studio.mjs'

const id = z.string().regex(/^[a-z][a-z0-9-]{0,63}$/)
const digest = z.string().regex(/^[a-f0-9]{64}$/)
const path = z
  .string()
  .min(1)
  .max(1024)
  .regex(/^[^\u0000-\u001f]+$/)
const ref = { id, url: path }
const handbook = { ...ref, dir: path, stamp: digest }
export const releaseSchema = z.strictObject({
  schemaVersion: z.literal(1),
  project: id,
  systems: z
    .array(
      z.strictObject({
        id,
        handbook: z
          .union([
            z.strictObject({ ...handbook, source: z.literal('studio'), receipt: digest }),
            z.strictObject({ ...handbook, source: z.literal('baseline') }),
          ])
          .optional(),
        storybook: z
          .strictObject({
            ...ref,
            version: z.string().regex(/^(?:v?\d+(?:\.\d+){0,3}(?:-[a-zA-Z0-9.]+)?|[a-f0-9]{7,64})$/),
            catalog: digest.optional(),
          })
          .optional(),
      }),
    )
    .min(1),
})

function target(input, key) {
  ensure(input.id === key, 'Abweichende Referenzkennung für ' + key + '.')
  const url = address(input.url, 'Freigabe ' + key)
  const { hostname, pathname } = new URL(url)
  ensure(
    url.startsWith('https://') &&
      hostname.includes('.') &&
      !/^\d+\.|^\[|\.($|localhost$|local$|test$|invalid$|example$|internal$)/i.test(hostname) &&
      !/(?:^|[./-])(?:draft|preview|localhost|fixture|test|staging|dev)(?:$|[./-])/i.test(
        hostname.slice(0, hostname.lastIndexOf('.')) + pathname,
      ) &&
      !/[%\\]|\/\.{1,2}(\/|$)/.test(input.url),
    'Für ' + key + ' eine freigegebene öffentliche HTTPS-Adresse ohne Vorschaupfad verwenden.',
  )
  if (input.version) {
    const parts = pathname.split('/')
    ensure(
      parts.some((part) => part === input.version || part === 'v' + input.version),
      'Die versionierte Bibliotheksadresse muss die eindeutige Fassung als Pfadsegment enthalten.',
    )
  }
  return url
}

function approved(model, system, input, file, assets, url) {
  const dir = plain(resolve(dirname(file), input.dir))
  ensure(
    !overlaps(dir, model.out) &&
      !contains(dir, file) &&
      (!overlaps(dir, model.root) || (input.source === 'baseline' && dir === system.content)),
    'Nur die bestätigte Quelle verwenden. Export, Freigabeliste und Ausgabe getrennt ablegen.',
  )
  const { files, stamp } = tree(dir, true)
  ensure(stamp === input.stamp, 'Prüfsumme des Handbuchs stimmt nicht · ' + system.id)
  const book = loadBook(system, files, assets.renderer, url)
  if (input.source === 'baseline') {
    ensure(
      system.studio === 'off' && book.pages.every((p) => !p.editorial),
      'Ein Ausgangsbestand erfordert studio off und Seiten ohne Redaktionskopf.',
    )
  } else {
    const proof = plain(dir + '.arve.json')
    const data = jsonFile(proof, 'Exportnachweis', 8192)
    ensure(
      sha(readFileSync(proof)) === input.receipt &&
        isDeepStrictEqual(data, proofOf(model.project, system.id, stamp, assets.renderer, book.library)) &&
        book.pages.every((p) => !p.editorial || (p.editorial.status === 'checked' && p.editorial.approval)),
      'Exportnachweis passt nicht zu Projekt, System, Stand, Bibliothek oder Darstellung. Erneut prüfen und exportieren.',
    )
  }
  return book
}

export function release(model, filename, assets) {
  ensure(
    filename,
    'Die vertrauenswürdige Freigabeliste mit --release <Datei> oder ARVE_RELEASE_FILE angeben.',
  )
  const file = plain(resolve(filename), 'Freigabeliste')
  ensure(!contains(model.root, file), 'Die Freigabeliste ausserhalb des Projekts bereitstellen.')
  const list = validate(releaseSchema, jsonFile(file, 'Freigabeliste'), 'Freigabeliste')
  ensure(list.project === model.project, 'Die Freigabe gehört zu einem anderen Projekt.')
  const selected = new Set()
  return list.systems.map((item) => {
    const system = model.systems.find((s) => s.id === item.id)
    ensure(system && !selected.has(item.id), 'Unbekanntes oder doppeltes System in der Freigabe.')
    selected.add(item.id)
    ensure(
      Boolean(item.storybook) === Boolean(system.storybook) &&
        Boolean(item.handbook) === Boolean(system.content),
      'Unvollständige Freigabe für ' + system.id + '. Alle Referenzen des Systems angeben.',
    )
    const url = item.storybook ? target(item.storybook, system.storybook.id) : undefined
    if (!item.handbook) {
      ensure(!item.storybook.catalog, 'Eine reine Storybook-Referenz braucht keinen Beispielkatalog.')
      return { system, url }
    }
    const bookUrl = target(item.handbook, system.id)
    ensure(
      new URL(bookUrl).pathname === model.basePath + 'bibliotheken/' + system.id,
      'Adresse des Handbuchs prüfen. Erwarteter Teilbaum ' + model.basePath + 'bibliotheken/' + system.id,
    )
    const book = approved(model, system, item.handbook, file, assets, url)
    if (system.library) {
      ensure(
        item.storybook.version === system.library.version &&
          item.storybook.catalog === book.library.contentStamp,
        'Bibliotheksversion oder Katalog weicht vom freigegebenen Stand ab.',
      )
    } else ensure(!item.storybook?.catalog, 'Für die Katalogfreigabe fehlt die Projektbindung.')
    return { system, url, bookUrl, book }
  })
}
