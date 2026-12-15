import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import { extname, join } from 'node:path'
import { check, digest, hash, id, StudioError } from './files.mjs'

const types = {
  '.js': 'text/javascript',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
}
const json = (res, data, status = 200) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}
async function body(req) {
  check(req.headers['content-type'] === 'application/json', 'Nur JSON ist zulässig.', 415)
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    check(size <= 7 * 1024 * 1024, 'Anfrage zu gross.', 413)
    chunks.push(chunk)
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString())
    if (!Array.isArray(data) && data && typeof data === 'object') return data
  } catch {}
  throw new StudioError('Anfrage konnte nicht gelesen werden.', 400)
}
export function studioServer({
  studio,
  publicDir,
  origin,
  demo = false,
  sessionSeconds = 3600,
  portalOrigin,
}) {
  const site = new URL(origin)
  const sessions = new Map()
  const failures = new Map()
  const libraries = [...studio.systems.values()].flatMap((s) => (s.library ? [new URL(s.library.url)] : []))
  for (const library of libraries)
    check(library.hostname !== site.hostname, 'Bibliothek und Redaktion benötigen getrennte Hosts.')
  const frames = [...new Set(libraries.map((u) => u.origin))].join(' ')
  const cookieName = 'arveStudio' + site.port
  function auth(user) {
    const session = sessions.get(user.session)
    const current = studio.users().find((u) => u.id === user.id)
    check(
      session && session.until > Date.now() && current && digest(current) === session.version,
      'Sitzung abgelaufen oder Berechtigung geändert. Bitte neu anmelden.',
      401,
    )
  }
  studio.reauthorize = auth
  return createServer({ requestTimeout: 15000, headersTimeout: 10000 }, async (req, res) => {
    const rid = id()
    res.setHeader('Cache-Control', 'private, no-store, max-age=0')
    res.setHeader('Referrer-Policy', 'no-referrer')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('X-Frame-Options', 'SAMEORIGIN')
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin')
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
        "frame-ancestors 'self'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob: " + frames,
        "frame-src 'self' " + frames,
        "connect-src 'self' " + frames,
      ].join('; '),
    )
    try {
      check(req.headers.host === site.host, 'Unzulässiger Host.', 403)
      const { pathname, searchParams } = new URL(req.url, origin)
      if (!pathname.startsWith('/api/')) {
        check(req.method === 'GET' || req.method === 'HEAD', 'Methode nicht erlaubt.', 405)
        const path = pathname === '/' ? '/index.html' : pathname
        check(
          /^\/(?:index\.html|preview\.html|assets\/[a-zA-Z0-9._-]+)$/.test(path) && types[extname(path)],
          'Nicht gefunden.',
          404,
        )
        const file = join(publicDir, path)
        check(statSync(file, { throwIfNoEntry: false })?.isFile(), 'Nicht gefunden.', 404)
        res.setHeader('Content-Type', types[extname(path)])
        createReadStream(file)
          .on('error', () => res.destroy())
          .pipe(res)
        return
      }
      const action = pathname.slice(5)
      const portal = action === 'portal' && portalOrigin && req.headers.origin === portalOrigin
      if (portal) {
        res.setHeader('Access-Control-Allow-Origin', portalOrigin)
        res.setHeader('Access-Control-Allow-Credentials', 'true')
        res.setHeader('Vary', 'Origin')
        res.setHeader('Cross-Origin-Resource-Policy', 'same-site')
      }
      const sid = req.headers.cookie
        ?.split('; ')
        .find((s) => s.startsWith(cookieName + '='))
        ?.slice(cookieName.length + 1)
      const readImage = action === 'image' && req.method === 'GET'
      if (!portal && !readImage) {
        check(
          req.method === 'POST' && req.headers.origin === origin && req.headers['x-arve-studio'] === '1',
          'Anfrage nicht erlaubt.',
          403,
        )
      } else check(req.method === 'GET', 'Methode nicht erlaubt.', 405)
      const payload = req.method === 'POST' ? await body(req) : Object.fromEntries(searchParams)
      if (action === 'session')
        return json(res, { demo, authenticated: Boolean(sessions.get(sid)?.until > Date.now()) })
      if (action === 'logout') {
        sessions.delete(sid)
        res.setHeader('Set-Cookie', cookieName + '=; Path=/api/; HttpOnly; SameSite=Strict; Max-Age=0')
        return json(res, {})
      }
      if (action === 'login') {
        const ip = req.socket.remoteAddress
        const recent = (failures.get(ip) ?? []).filter((time) => time > Date.now() - 60000)
        check(recent.length < 12, 'Bitte nach einer Minute erneut versuchen.', 429)
        const candidate =
          typeof payload.token === 'string' && payload.token.length >= 32 ? hash(payload.token) : null
        const user = studio
          .users()
          .find((u) => (demo ? u.id === 'demo' : candidate && u.tokenHash === candidate))
        if (!user) {
          failures.set(ip, [...recent, Date.now()])
          throw new StudioError('Zugang nicht gültig.', 401)
        }
        for (const [k, s] of sessions) if (s.until <= Date.now()) sessions.delete(k)
        check(sessions.size < 1000, 'Zu viele Sitzungen.', 429)
        const key = randomBytes(32).toString('hex')
        sessions.delete(sid)
        sessions.set(key, { id: user.id, version: digest(user), until: Date.now() + sessionSeconds * 1000 })
        res.setHeader(
          'Set-Cookie',
          cookieName +
            '=' +
            key +
            '; HttpOnly; SameSite=Strict; Path=/api/; Max-Age=' +
            sessionSeconds +
            (site.protocol === 'https:' ? '; Secure' : ''),
        )
        return json(res, {})
      }
      const current = studio.users().find((u) => u.id === sessions.get(sid)?.id)
      const user = { ...current, session: sid }
      auth(user)
      if (readImage) {
        const { type, data } = studio.picture(user, payload)
        res.writeHead(200, { 'Content-Type': type })
        return res.end(data)
      }
      if (portal) {
        const { rows } = await studio.dispatch(user, 'project', { system: payload.system })
        auth(user)
        return json(res, Object.fromEntries(rows.map((p) => [p.docsId, { id: p.id, status: p.status }])))
      }
      const result = await studio.dispatch(user, action, payload)
      auth(user)
      return json(res, action === 'list' ? { ...result, demo, portalOrigin } : result)
    } catch (e) {
      const known = e instanceof StudioError
      if (!known) console.error('Studio', rid, e.code ?? e.name)
      json(
        res,
        {
          message: known ? e.message : 'Vorgang unterbrochen. Stand aktualisieren und erneut prüfen.',
          request: rid,
          ...(e.status === 401 ? { demo } : {}),
        },
        known ? e.status : 500,
      )
    }
  })
}
