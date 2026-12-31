import { skillDocuments } from './manual-skills.mjs'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import { portalReferences, references } from '../host/references.mjs'
import { managerRevision } from '../host/.arve/entry.mjs'
import { branding } from './branding.mjs'
import { readHandbook } from './content.mjs'
import { readManual } from './manual.mjs'
import { root } from './paths.mjs'
import { serve } from './preview.mjs'
import { searchPage } from '../portal/search.js'

export async function buildPortal(
  mode,
  output = resolve(root, 'dist', mode, 'arve'),
  manager = '../',
  { withLegacy = false, portable = false, connected = false, showcase = false } = {},
) {
  const refs = portable ? {} : portalReferences(mode)
  const metadata = {}
  const redirects = new Map()
  const manual = readManual(undefined, redirects)
  const directories = []
  const studio = portable ? '' : process.env.ARVE_STUDIO_ORIGIN || ''
  if (
    studio &&
    (new URL(studio).origin !== studio ||
      !(
        studio.startsWith('https://') ||
        (mode !== 'release' && /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(studio))
      ))
  )
    throw Error('Ungültige Studio-Adresse')
  // A custom library can share an ID with the demo. Only explicit sources belong to it.
  const sources = portable ? {} : JSON.parse(process.env.ARVE_PORTAL_CONTENT || '{}')
  const demo = mode !== 'release' && !process.env.ARVE_REFERENCES_FILE
  for (const ref of Object.keys(refs)) {
    const dir = sources[ref] ?? (demo ? resolve(root, 'systems', ref, 'content') : undefined)
    if (!dir || (!sources[ref] && !existsSync(resolve(dir, 'navigation.yaml')))) continue
    directories.push(dir)
    const { pages, categories } = readHandbook(dir, { systemId: ref })
    metadata[ref] = Object.fromEntries(pages.map((page) => [page.docsId, searchPage(page, ref, categories)]))
  }
  await build({
    root: resolve(root, 'portal'),
    plugins: [branding(portable), {
      name: 'arve-skill-documents',
      resolveId(id) { if (id === 'virtual:arve-skills') return id },
      load(id) { if (id === 'virtual:arve-skills') return 'export default ' + JSON.stringify(skillDocuments()) },
    }],
    resolve: {
      dedupe: [
        'react',
        'react-dom',
        'clsx',
        'tailwind-merge',
        'class-variance-authority',
        '@base-ui/react',
        'zod',
      ],
    },
    oxc: { jsx: { runtime: 'automatic' } },
    base: './',
    css: { postcss: { plugins: [] } },
    define: {
      __REFS__: portable ? 'globalThis.__ARVE__.refs' : JSON.stringify(refs),
      __MANAGER__: JSON.stringify(manager),
      __MANAGER_REVISION__: JSON.stringify(managerRevision),
      __WITH_LEGACY__: JSON.stringify(withLegacy),
      __STUDIO_SHOWCASE__: JSON.stringify(showcase),
      __STUDIO__: portable && connected ? 'globalThis.__ARVE__.studio' : JSON.stringify(studio),
      __SEARCH__: portable ? 'globalThis.__ARVE__.search' : JSON.stringify(metadata),
      __MANUAL__: JSON.stringify(manual),
      __FORMER_GUIDES__: JSON.stringify(Object.fromEntries(redirects)),
    },
    build: {
      outDir: output,
      emptyOutDir: true,
      rolldownOptions: {
        onLog(level, log, handler) {
          if (log.code !== 'MODULE_LEVEL_DIRECTIVE') handler(level, log)
        },
      },
    },
  })
  return directories
}

function preview(mode) {
  const port = mode === 'portalTest' ? 6306 : 6206
  const origin = 'http://127.0.0.1:' + port
  const servers = [serve(mode, port, '/handbuch/', origin)]
  if (!process.env.ARVE_REFERENCES_FILE)
    servers.push(serve('shadcn', port + 1, '/bibliotheken/shadcn/', origin))
  if (mode === 'portalTest') servers.push(serve('fixture', port + 2, '/fixture/', origin))
  console.log('Arve', origin + '/handbuch/arve/')
  return servers
}

export function buildHost(mode, output = resolve(root, 'dist', mode)) {
  references(mode)
  execFileSync(
    resolve(root, 'node_modules/.bin/storybook'),
    ['build', '-c', '.arve', '-o', output, '--disable-telemetry'],
    { cwd: resolve(root, 'host'), stdio: 'inherit', env: { ...process.env, ARVE_STORYBOOK_MODE: mode } },
  )
}

export async function buildPortalWithHost(mode) {
  buildHost(mode)
  await buildPortal(mode)
}

async function run(action) {
  if (action === 'serve') return preview('portal')
  const mode = { build: 'portal', test: 'portalTest', release: 'release' }[action]
  if (action === 'build' && !process.env.ARVE_REFERENCES_FILE)
    execFileSync('npm', ['run', 'build:shadcn'], { cwd: root, stdio: 'inherit' })
  await buildPortalWithHost(mode)
  if (action === 'test') {
    const servers = preview(mode)
    try {
      await import('../tests/portal.mjs')
    } finally {
      for (const server of servers) server.close()
    }
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await run(process.argv[2])
