import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { resolve, extname, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain',
}

export function serve(name, port, prefix, hostOrigin = 'http://127.0.0.1:6106') {
  const base = resolve(fileURLToPath(new URL('../dist/', import.meta.url)), name)
  return createServer((req, res) => {
    const { pathname, search } = new URL('http://127.0.0.1' + req.url)
    if (req.headers.origin === hostOrigin) {
      res.setHeader('Access-Control-Allow-Origin', req.headers.origin)
      res.setHeader('Access-Control-Allow-Credentials', 'true')
      res.setHeader('Vary', 'Origin')
    }
    if (pathname === '/' || pathname === prefix.slice(0, -1)) {
      return res.writeHead(302, { Location: prefix + search }).end()
    }
    if (!pathname.startsWith(prefix)) return res.writeHead(404).end()
    let path
    try {
      path = resolve(base, decodeURIComponent(pathname.slice(prefix.length)))
    } catch {
      return res.writeHead(400).end()
    }
    if (path !== base && !path.startsWith(base + sep)) return res.writeHead(404).end()
    if (statSync(path, { throwIfNoEntry: false })?.isDirectory()) {
      if (!pathname.endsWith('/')) return res.writeHead(302, { Location: pathname + '/' + search }).end()
      path = resolve(path, 'index.html')
    }
    const file = createReadStream(path)
    file.on('error', () => res.writeHead(404).end())
    file.on('open', () => {
      res.setHeader('Content-Type', types[extname(path)] ?? 'application/octet-stream')
      file.pipe(res)
    })
  }).listen(port, '127.0.0.1', () => console.log(name, 'http://127.0.0.1:' + port + prefix))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  serve('host', 6106, '/handbuch/')
  serve('shadcn', 6107, '/bibliotheken/shadcn/')
}
