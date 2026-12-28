import { createServer } from 'node:http'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { hash } from 'node:crypto'
import { once } from 'node:events'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'

export function manifest(path) {
  return JSON.parse(execFileSync('tar', ['-xOzf', path, 'package/package.json']))
}

export async function registry(paths, dir) {
  const meta = {},
    archives = {},
    requests = []
  const server = createServer((req, res) => {
    const path = decodeURIComponent(req.url.split('?')[0]).slice(1)
    requests.push(req.method + ' ' + path)
    if (req.method !== 'GET' || !(Object.hasOwn(meta, path) || Object.hasOwn(archives, path))) {
      res.writeHead(404, { 'content-type': 'application/json' }).end('{"error":"Not found"}')
      return
    }
    const data = archives[path]
    res.writeHead(200, {
      'content-type': data ? 'application/octet-stream' : 'application/json',
      'cache-control': 'no-store',
    })
    res.end(data ?? JSON.stringify(meta[path]))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const url = 'http://127.0.0.1:' + server.address().port + '/'
  for (const path of paths) {
    const pkg = manifest(path)
    const { name, version } = pkg
    const key = name + '/-/' + name.split('/').at(-1) + '-' + version + '.tgz'
    const bytes = (archives[key] = readFileSync(path))
    pkg.dist = { tarball: url + key, integrity: 'sha512-' + hash('sha512', bytes, 'base64') }
    meta[name] ??= { name, versions: {} }
    meta[name]['dist-tags'] = { latest: version }
    meta[name].versions[version] = pkg
  }
  const env = {
    npm_config_registry: url,
    npm_config_cache: join(dir, 'cache'),
    npm_config_fetch_retries: '0',
    npm_config_userconfig: join(dir, 'empty.npmrc'),
    npm_config_update_notifier: 'false',
    npm_config_audit: 'false',
    npm_config_fund: 'false',
    NO_COLOR: '1',
  }
  return {
    url,
    env,
    requests,
    meta,
    archives,
    close() {
      server.close()
      server.closeAllConnections()
    },
  }
}

export async function run(cwd, env, cmd, args, status = 0) {
  const child = spawn(cmd, args, {
    cwd,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, ...env },
    timeout: 300000,
  })
  let out = '',
    err = ''
  child.stdout.on('data', (d) => (out += d))
  child.stderr.on('data', (d) => (err += d))
  const [code] = await once(child, 'close')
  assert.equal(code, status, cmd + ' ' + args[0] + '\n' + out.slice(-420) + '\n' + err.slice(-600))
  return { out, err, code }
}
