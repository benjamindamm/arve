import { randomUUID } from 'node:crypto'
import { createServer } from 'node:http'
import { createReadStream, mkdtempSync, openSync, rmSync, watch } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { ensure, Fault } from './options.mjs'
import { contains, here, plain } from './paths.mjs'
import { checkDirectory, project } from './project.mjs'
import { render } from './render.mjs'
import { resources } from './resources.mjs'
import { loadBook, tree } from './sources.mjs'

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.wasm': 'application/wasm',
  '.avif': 'image/avif',
}
const hostname = '127.0.0.1'
const origin = (server) => 'http://' + hostname + ':' + server.address().port

// A native rebuild can replace the directory while dev is running. Authorise
// only complete Storybook builds, retry on the next request after a failure.
function directoryFor(sb) {
  let checked
  return () => {
    try {
      const stamp = ['index.json', 'index.html', 'iframe.html']
        .map((file) => {
          const info = here(plain(join(sb.dir, file)))
          return [info.ino, info.ctimeMs, info.size].join(':')
        })
        .join('/')
      if (stamp !== checked) checkDirectory(sb.dir, undefined, sb.id)
      checked = stamp
      return sb.dir
    } catch {
      checked = undefined
      return undefined
    }
  }
}

function files(directory, { prefix = '/', portal, live, host = hostname, docgen } = {}) {
  return createServer((req, res) => {
    const stop = (status) => res.writeHead(status).end()
    if (req.headers.host !== host + ':' + req.socket.localPort) return stop(403)
    if (!['GET', 'HEAD'].includes(req.method)) return stop(405)
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    if (portal && req.headers.origin === origin(portal)) {
      res.setHeader('Access-Control-Allow-Origin', req.headers.origin)
      res.setHeader('Access-Control-Allow-Credentials', 'true')
      res.setHeader('Vary', 'Origin')
    }
    try {
      const { pathname, search } = new URL('http://' + hostname + req.url)
      if (prefix !== '/' && (pathname === '/' || pathname === prefix.slice(0, -1)))
        return res.writeHead(302, { location: prefix + search }).end()
      if (!pathname.startsWith(prefix) || pathname.includes('//')) return stop(404)
      let path = decodeURIComponent(pathname.slice(prefix.length))
      if (live && path === '__arve_live') return live(res)
      if (/(^|\/)\.|\\|[\u0000-\u001f]|(^|\/)node_modules(\/|$)/.test(path)) return stop(404)
      const types = docgen && /^storybook\/services\/core\/docgen\/[\p{L}0-9_-]+\.json$/u.test(path)
      const root = types ? docgen() : directory()
      if (types) path = path.slice('storybook/'.length)
      if (!root) return stop(503)
      let file = resolve(root, path)
      if (!contains(root, file)) return stop(404)
      if (here(plain(file))?.isDirectory()) {
        if (!pathname.endsWith('/')) return res.writeHead(302, { location: pathname + '/' + search }).end()
        file = join(file, 'index.html')
      }
      if (!here(file) && path === 'stories.json') file = join(root, 'index.json')
      if (!here(file) && path === 'metadata.json')
        return res.writeHead(200, { 'content-type': 'application/json' }).end('{}')
      const stat = here(plain(file))
      if (!stat?.isFile() || stat.nlink !== 1) return stop(404)
      res.setHeader('Content-Type', mime[extname(file)] ?? 'application/octet-stream')
      if (req.method === 'HEAD') return stop(200)
      // Pin the checked file before a watcher can remove the previous tree.
      const stream = createReadStream(file, { fd: openSync(file, 'r') })
      stream.once('error', () => (res.headersSent ? res.destroy() : stop(404)))
      res.on('close', () => stream.destroy())
      stream.pipe(res)
    } catch {
      return stop(404)
    }
  })
}

export async function listen(server, port, label, signal) {
  if (signal?.aborted) throw signal.reason
  await new Promise((resolve, reject) => {
    const fail = () =>
      reject(new Fault(label + ' konnte Port ' + port + ' nicht öffnen. Einen freien Port wählen.', 1))
    server.once('error', fail)
    server.listen(port, hostname, () => {
      server.off('error', fail)
      resolve()
    })
  })
  if (signal?.aborted) throw signal.reason
  return origin(server)
}

export async function dev(values, connect) {
  const model = project(values.config, { preview: true })
  const port = values.port ?? '6206'
  ensure(/^\d{1,5}$/.test(port) && Number(port) < 65536, '--port benötigt einen freien TCP-Port.')
  const assets = resources()
  const services = [],
    monitors = [],
    subscribers = new Set()
  const stop = new AbortController()
  const interrupt = () => stop.abort(new Fault('Vorschau beendet.', 130))
  const base = mkdtempSync(join(tmpdir(), 'arve-serve-'))
  const make = (...args) => {
    const server = files(...args)
    services.push(server)
    return server
  }
  const urls = new Map()
  const announce = (res) => res.write('data: ' + revision + '\n\n')
  let revision, current, timer
  process.on('SIGINT', interrupt)
  process.on('SIGTERM', interrupt)
  try {
    const libraries = model.systems.filter((s) => s.storybook)
    const dirs = new Map(
      libraries.filter((s) => s.storybook.dir).map((s) => [s.storybook.id, directoryFor(s.storybook)]),
    )
    const docgen = libraries.length === 1 ? dirs.get(libraries[0].storybook.id) : null
    const portal = make(() => current, {
      prefix: model.basePath,
      docgen,
      live: (res) => {
        res.writeHead(200, { 'Content-Type': 'text/event-stream', Connection: 'keep-alive' })
        subscribers.add(res)
        res.on('close', () => subscribers.delete(res))
        announce(res)
      },
    })
    const entry = await listen(portal, Number(port), 'Arve', stop.signal)
    const studio = await connect?.(model, values, entry)
    const host = studio && new URL(studio.origin).hostname === hostname ? 'localhost' : hostname
    const local = async (directory, label) => {
      const localUrl = await listen(make(directory, { portal, host }), 0, label, stop.signal)
      return localUrl.replace(hostname, host)
    }
    const docs = model.systems.some((s) => s.content)
      ? await local(() => (current ? join(current, 'bibliotheken') : undefined), 'Handbücher')
      : undefined
    for (const { storybook: sb } of model.systems)
      if (sb) {
        const url = sb.dir ? await local(dirs.get(sb.id), 'Bibliothek ' + sb.id) : sb.url
        urls.set(sb.id, url)
      }
    function update() {
      const next = randomUUID()
      const destination = join(base, next)
      try {
        const sources = model.systems.map((system) => {
          const url = urls.get(system.storybook?.id)
          if (!system.content) return { system, url }
          const book = loadBook(system, tree(system.content).files, assets.renderer, url)
          ensure(
            book.pages.every(
              (p) => !p.editorial || (p.editorial.status === 'checked' && p.editorial.approval),
            ),
            'Nicht freigegebene Redaktionsstände in ' + system.id + ' nur im privaten Studio prüfen.',
          )
          return { system, url, book, bookUrl: docs + '/' + system.id }
        })
        const refs = render(assets, destination, model, sources, { studio, reload: next })
        const prior = current
        revision = next
        current = destination
        for (const res of subscribers) announce(res)
        if (prior) rmSync(prior, { recursive: true, force: true })
        return refs
      } catch (e) {
        if (destination !== current) rmSync(destination, { recursive: true, force: true })
        throw e
      }
    }
    const refresh = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        try {
          update()
          console.log('Handbuch und Suche aktualisiert.')
        } catch {
          console.error('Quellen prüfen. Die letzte gültige Vorschau bleibt verfügbar.')
        }
      }, 350)
    }
    for (const system of model.systems)
      if (system.content) {
        const monitor = watch(system.content, { recursive: true }, refresh)
        monitor.on('error', () => stop.abort(new Fault('Handbuchordner prüfen und Vorschau neu starten.', 1)))
        monitors.push(monitor)
      }
    const refs = update()
    stop.signal.throwIfAborted()
    console.log('Arve · ' + entry + model.basePath)
    for (const [id, ref] of Object.entries(refs)) console.log(id + ' · ' + ref.url + '/')
    console.log('Mit Strg+C beenden.')
    await new Promise((resolve) => stop.signal.addEventListener('abort', resolve, { once: true }))
    if (stop.signal.reason.status !== 130) throw stop.signal.reason
  } finally {
    clearTimeout(timer)
    for (const monitor of monitors) monitor.close()
    for (const server of services) {
      server.close()
      server.closeAllConnections()
    }
    rmSync(base, { recursive: true, force: true })
    process.off('SIGINT', interrupt)
    process.off('SIGTERM', interrupt)
  }
}
