import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { existsSync } from 'node:fs'
import { root, json } from '../scripts/paths.mjs'
import { check } from './server/files.mjs'
import { studioServer } from './server/http.mjs'

process.umask(0o077)
const demo = process.argv.includes('--demo')
const config = demo ? {} : json(resolve(process.argv[2]))
const port = Number(config.port ?? process.env.STUDIO_PORT ?? 6406)
const origin = config.origin ?? 'http://127.0.0.1:' + port
const editor = demo ? !process.argv.includes('--no-editor') : config.editor === true
const home = demo
  ? resolve(process.env.STUDIO_HOME ?? join(homedir(), '.local/share/arve-studio/demo'))
  : config.home
const publicDir = join(root, 'dist', editor ? 'studio' : 'studio-core')
check(existsSync(join(publicDir, 'index.html')), 'Bitte die passende Studio-Oberfläche bauen.')
const renderer = json(join(publicDir, 'renderer.json')).version
const { studio, libraryServer } = demo
  ? await (await import('./demo.mjs')).demoStudio({ home, port, editor, renderer })
  : await (await import('./server/config.mjs')).configure({ ...config, home, renderer })
const portalOrigin = demo ? 'http://127.0.0.1:6206' : config.portalOrigin
const server = studioServer({
  studio,
  publicDir,
  origin,
  portalOrigin,
  demo,
  sessionSeconds: config.sessionSeconds,
})
server.listen(port, '127.0.0.1', () =>
  console.log('Arve Studio', origin, '·', demo ? 'Isolierte Demo' : config.project, '·', home),
)
for (const signal of ['SIGTERM', 'SIGINT'])
  process.once(signal, () => {
    libraryServer?.close()
    server.close(async () => {
      await studio.queue
      studio.close()
    })
  })
