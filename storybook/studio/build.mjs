import { build } from 'vite'
import { join, relative } from 'node:path'
import { readFileSync, statSync } from 'node:fs'
import { root, repo } from '../scripts/paths.mjs'
import { branding } from '../scripts/branding.mjs'
import { digest, hash } from './server/files.mjs'

const editor = !process.argv.includes('--no-editor')
const portable = process.argv.includes('--portable')
const output = portable ? join(repo, 'packages/arve-cli/dist') : join(root, 'dist')
const base = join(root, 'studio/client')
// Pin the actual preview sources and dependencies. Optional chunks and application
// CSS must not invalidate a review when the text editor is turned off.
const renderer = {
  name: 'studio-renderer-version',
  generateBundle() {
    const seen = new Set()
    const files = new Set([join(root, 'package-lock.json')])
    const visit = (id) => {
      if (seen.has(id) || id.includes('/node_modules/') || id.startsWith('\0')) return
      seen.add(id)
      const file = id.split('?')[0]
      if (file.startsWith(repo + '/') && statSync(file, { throwIfNoEntry: false })?.isFile()) files.add(file)
      for (const dep of this.getModuleInfo(id)?.importedIds ?? []) visit(dep)
    }
    visit(join(base, 'preview.jsx'))
    if (!files.has(join(root, 'view/Page.jsx'))) throw Error('Die Vorschau konnte nicht versioniert werden.')
    const version = digest([...files].sort().map((file) => [relative(repo, file), hash(readFileSync(file))]))
    this.emitFile({ type: 'asset', fileName: 'renderer.json', source: JSON.stringify({ version }) })
  },
}
await build({
  root: base,
  plugins: [branding(portable), renderer],
  publicDir: false,
  css: { postcss: { plugins: [] } },
  resolve: {
    alias: { '@arve': join(repo, 'src') },
    dedupe: ['react', 'react-dom', 'clsx', 'tailwind-merge', '@base-ui/react'],
  },
  oxc: { jsx: { runtime: 'automatic' } },
  define: { __EDITOR__: JSON.stringify(editor) },
  build: {
    outDir: join(output, editor ? 'studio' : 'studio-core'),
    emptyOutDir: true,
    rolldownOptions: {
      onLog(level, log, handler) {
        if (log.code !== 'MODULE_LEVEL_DIRECTIVE') handler(level, log)
      },
      input: { app: join(base, 'index.html'), preview: join(base, 'preview.html') },
    },
  },
})
