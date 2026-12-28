import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { accounts, configuration, configure } from '../../../storybook/studio/server/config.mjs'
import { studioServer } from '../../../storybook/studio/server/http.mjs'
import { runAdmin } from '../../../storybook/studio/commands.mjs'
import { catalog } from '../../../storybook/scripts/catalog.mjs'
import { plain, contains, here, jsonFile, overlaps } from './paths.mjs'
import { ensure, Fault, version } from './options.mjs'
import { address, project } from './project.mjs'
import { libraryFor } from './sources.mjs'
import { client } from './render.mjs'
import { resources, sha } from './resources.mjs'
import { listen } from './dev.mjs'

const help =
  'Studio benötigt --settings <Datei> oder ARVE_STUDIO_CONFIG. Private Ablage und Konten ausserhalb des Projekts einrichten. Persönliche Zugänge mit arve studio admin key erzeugen.'
function outside(model, path) {
  const p = plain(resolve(path), 'Privater Pfad')
  ensure(
    !overlaps(model.root, p),
    'Private Einstellungen, Zugänge und Arbeitsbereich ausserhalb des Projekts ablegen.',
  )
  return p
}

export function readSettings(model, file) {
  ensure(file, help)
  const path = outside(model, file)
  const raw = jsonFile(path, 'Studio-Einstellungen')
  const result = configuration.safeParse(raw)
  ensure(
    result.success && !raw.renderer,
    'Studio-Einstellungen, absolute Pfade, Systeme und Adapter prüfen. Die CLI bestimmt die Darstellungsfassung.',
  )
  const config = result.data
  ensure(config.project === model.project, 'Die private Konfiguration gehört zu einem anderen Projekt.')
  const port = config.port ?? 6406
  const origin = config.origin ?? 'http://127.0.0.1:' + port
  ensure(
    address(origin, 'Studio') === origin &&
      (origin.startsWith('https://') || new URL(origin).port === String(port)),
    'Studio-Origin und Port passen nicht zusammen.',
  )
  if (config.portalOrigin)
    ensure(
      address(config.portalOrigin, 'Portal') === config.portalOrigin && config.portalOrigin !== origin,
      'Portal-Origin prüfen.',
    )
  const home = outside(model, config.home)
  ensure(
    here(home)?.isDirectory(),
    'Den privaten Studio-Arbeitsbereich vor dem Start ausserhalb des Projekts anlegen.',
  )
  const secrets = [
    config.usersFile,
    ...config.systems
      .flatMap((s) => [s.tokenFile, s.provider?.tokenFile, s.deployment?.tokenFile])
      .filter(Boolean),
  ]
  for (const secret of secrets) {
    const target = outside(model, secret)
    ensure(
      !contains(home, target) && here(target)?.isFile() && here(target).nlink === 1,
      'Konten und Zugangsdaten getrennt von der privaten Ablage speichern.',
    )
  }
  let users
  try {
    users = accounts(config.usersFile)
  } catch {}
  ensure(users?.length, 'Persönliche Konten, Rollen und Systemrechte einrichten. ' + help)
  const ids = new Set()
  for (const item of config.systems) {
    const system = model.systems.find((s) => s.id === item.id)
    ensure(
      !ids.has(item.id) && system?.content && system.studio === item.kind,
      'System oder Adapter passt nicht zur Projektdatei. Handbuch und studio prüfen.',
    )
    ids.add(item.id)
    ensure(
      users.some((u) => u.systems.includes(item.id) || u.systems.includes('*')),
      'Kein Konto ist diesem System zugeordnet.',
    )
    if (item.kind === 'files') {
      const folder = plain(item.root)
      ensure(
        item.managed ? !overlaps(model.root, folder) : folder === system.content,
        'Als Ordner die zugeordnete Handbuchquelle wählen. Ein verwaltetes Original gehört ausserhalb des Projekts.',
      )
      for (const input of item.inputs)
        for (const source of [input.root, input.base].filter(Boolean)) {
          ensure(
            !overlaps(source, model.root) || source === system.content,
            'Im Projekt nur die zugeordnete Quelle als Arbeitskopie verwenden.',
          )
        }
    }
    ensure(
      Boolean(item.library) === Boolean(system.library),
      'Bibliothek in Projekt und privater Konfiguration zuordnen.',
    )
    if (item.library) {
      const url = address(item.library.url, 'Studio-Bibliothek')
      ensure(
        new URL(url).hostname !== new URL(origin).hostname,
        'Eingebettete Bibliothek und Studio benötigen getrennte Hostnamen.',
      )
      const expected = libraryFor(system, url)
      const actual = catalog(item.library)
      ensure(
        expected.contentStamp === actual.contentStamp,
        'Katalog, erlaubte Controls und Version der Bibliothek stimmen nicht überein.',
      )
    }
  }
  ensure(ids.size > 0, 'Es fehlt ein für dieses Projekt eingerichtetes System.')
  return { ...config, port, origin, renderer: resources().renderer }
}

export function connection(model, values, portal) {
  const file = values.settings ?? process.env.ARVE_STUDIO_CONFIG
  if (!file) return
  const { systems, origin, portalOrigin } = readSettings(model, file)
  ensure(portalOrigin === portal, 'portalOrigin muss der lokalen Portaladresse entsprechen · ' + portal)
  const host = new URL(origin).hostname
  for (const system of model.systems)
    if (system.storybook?.url)
      ensure(
        new URL(system.storybook.url).hostname !== host,
        'Eingebettete Bibliotheken unter einem anderen Hostnamen als Studio starten.',
      )
  return { origin, ids: new Set(systems.map((s) => s.id)) }
}

export async function studio(values) {
  process.umask(0o077)
  const model = project(values.config)
  const config = readSettings(model, values.settings ?? process.env.ARVE_STUDIO_CONFIG)
  const publicDir = mkdtempSync(join(tmpdir(), 'arve-studio-'))
  const controller = new AbortController()
  const interrupt = () => controller.abort(new Fault('Studio beendet.', 130))
  let service, server
  process.on('SIGINT', interrupt)
  process.on('SIGTERM', interrupt)
  try {
    client(resources(), config.editor ? 'studio' : 'studio-core', publicDir, model.brand)
    service = (await configure(config)).studio
    const { origin, portalOrigin, sessionSeconds, port } = config
    server = studioServer({ studio: service, publicDir, origin, portalOrigin, sessionSeconds })
    await listen(server, port, 'Studio', controller.signal)
    console.log(
      'Arve Studio · ' + origin + ' · ' + model.project + (config.editor ? ' · mit Editor' : ' · Vergleich'),
    )
    await new Promise((resolve) => controller.signal.addEventListener('abort', resolve, { once: true }))
  } catch (e) {
    if (e instanceof Fault) throw e
    throw new Fault(
      'Studio konnte nicht starten. Belegte Ablage, Pfade, Adapter und private Einstellungen prüfen.',
      1,
    )
  } finally {
    if (server?.listening) {
      await new Promise((resolve) => {
        server.close(resolve)
        server.closeAllConnections()
      })
    }
    if (service) {
      await service.queue
      service.close()
    }
    process.off('SIGINT', interrupt)
    process.off('SIGTERM', interrupt)
    rmSync(publicDir, { recursive: true, force: true })
  }
}

export function proofOf(project, id, stamp, renderer, library) {
  return {
    schemaVersion: 1,
    project,
    system: id,
    version,
    stamp,
    renderer,
    library: library?.contentStamp ?? null,
  }
}

export async function admin(values, args) {
  process.umask(0o077)
  const [action, source, system, destination] = args
  const arity = { key: [1], validate: [2, 3], init: [3], check: [3], export: [4] }
  ensure(
    Object.hasOwn(arity, action) && arity[action].includes(args.length),
    'Aktion und Argumente prüfen · arve studio admin --help',
  )
  if (action === 'key')
    ensure(
      !process.env.CI && process.stdin.isTTY && process.stdout.isTTY,
      'Zugang nur im persönlichen Terminal ohne Umleitung oder CI erzeugen.',
    )
  if (action === 'init')
    ensure(!here(plain(resolve(system))), 'Für das verwaltete Original einen neuen Ordner wählen.')
  const priv = action === 'check' || action === 'export'
  const model = priv || values.config ? project(values.config) : null
  const settings = priv ? readSettings(model, source) : null
  if (settings)
    ensure(
      settings.systems.some((s) => s.id === system),
      'Diese Systemkennung ist nicht privat eingerichtet.',
    )
  if (action === 'export') {
    const target = outside(model, destination)
    ensure(
      !here(target) &&
        !here(plain(target + '.arve.json')) &&
        !overlaps(settings.home, target) &&
        !settings.systems.some(
          (item) =>
            item.kind === 'files' &&
            [item.root, ...item.inputs.flatMap((i) => [i.root, i.base])]
              .filter(Boolean)
              .some((dir) => overlaps(dir, target)),
        ),
      'Einen neuen Exportpfad ausserhalb der privaten Ablage und aller Quellen wählen.',
    )
  }
  function receipt({ dir, system, book, stamp }) {
    const proof = proofOf(model.project, system.id, stamp, settings.renderer, system.library)
    const bytes = JSON.stringify(proof, null, 2) + '\n'
    writeFileSync(dir + '.arve.json', bytes, { flag: 'wx', mode: 0o600, flush: true })
    return {
      system: system.id,
      pages: book.pages.length,
      stamp,
      receipt: sha(bytes),
      catalog: proof.library ?? undefined,
    }
  }
  try {
    const result = await runAdmin(args, () => settings, receipt)
    console.log(JSON.stringify(result, null, 2))
  } catch {
    throw new Fault(
      priv
        ? 'Geschützten Stand, unveränderte Freigaben und Dienstsperre prüfen. Zum Export Studio beenden.'
        : 'Quelle, Seitenstruktur, Freigaben und Bibliotheksbindung prüfen. Vorhandene Ziele bleiben erhalten.',
      1,
    )
  }
}
