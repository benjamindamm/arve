import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { build } from 'vite'
import { repo, root } from '../../scripts/paths.mjs'
import { branding } from '../../scripts/branding.mjs'
import { scenario, index } from './fixture.mjs'

export async function buildShowcase(outDir) {
  const dir = join(root, 'studio/client')
  const data = await scenario()
  await build({
    root: dir,
    base: './',
    publicDir: false,
    plugins: [
      branding(),
      {
        name: 'arve-static-exercise',
        enforce: 'pre',
        transformIndexHtml: {
          order: 'pre',
          handler: (html) =>
            html
              .replace('src="/main.jsx"', 'src="/showcase.jsx"')
              .replace(' Studio</title>', ' Studio · Demo</title>'),
        },
        resolveId(id, importer) {
          if (id === 'virtual:exercise') return '\0arve-example'
          if (id === './transport' && importer?.startsWith(dir + '/'))
            return join(import.meta.dirname, 'offline.js')
        },
        load(id) {
          if (id === '\0arve-example') return 'export default ' + JSON.stringify(data)
        },
      },
    ],
    css: { postcss: { plugins: [] } },
    resolve: { alias: { '@arve': join(repo, 'src') }, dedupe: ['react', 'react-dom', 'zod', 'lucide-react', 'clsx', 'tailwind-merge', 'class-variance-authority', '@base-ui/react'] },
    oxc: { jsx: { runtime: 'automatic' } },
    define: { __EDITOR__: 'false' },
    build: {
      outDir,
      emptyOutDir: true,
      rolldownOptions: {
        input: { app: join(dir, 'index.html'), preview: join(dir, 'preview.html') },
        onLog(level, log, handler) {
          if (log.code !== 'MODULE_LEVEL_DIRECTIVE') handler(level, log)
        },
      },
    },
  })
  const sample = join(outDir, 'beispiel')
  mkdirSync(sample)
  for (const name of ['iframe.html', 'example.js', 'style.css']) {
    writeFileSync(join(sample, name), readFileSync(join(import.meta.dirname, 'beispiel', name)))
  }
  writeFileSync(join(sample, 'index.json'), JSON.stringify(index))
  for (const file of readdirSync(outDir, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue
    const text = readFileSync(join(file.parentPath, file.name), 'utf8')
    assert.doesNotMatch(
      text,
      /\/api\/|tokenHash|arveStudio\d+|sample\.invalid|\/tmp\/arve-|\/home\/dev\/|https?:\/\/(?:127\.0\.0\.1|localhost)/,
      file.name,
    )
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await buildShowcase(join(root, 'dist/studio-demo'))
