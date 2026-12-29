import { after } from 'node:test'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { repo, root } from '../scripts/paths.mjs'
import { navigation } from '../scripts/view-model.mjs'

const server = await createServer({
  root,
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  css: { postcss: { plugins: [] } },
  resolve: { alias: { '@arve': join(repo, 'src') }, dedupe: ['react', 'react-dom', 'clsx', 'tailwind-merge', 'class-variance-authority', '@base-ui/react'] },
  oxc: { jsx: { runtime: 'automatic' } },
})
after(() => server.close())
const { Handbook } = await server.ssrLoadModule('/view/Page.jsx')

export function renderHandbook(book, data) {
  return renderToStaticMarkup(createElement(Handbook, { data, model: navigation(book) }))
}
