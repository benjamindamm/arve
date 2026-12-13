import { build } from 'esbuild'
import { createRequire } from 'node:module'
import { readFile, writeFile, copyFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createElement, version as reactVersion } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
const require = createRequire(import.meta.url)
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const version = '1.0.0',
  site = 'site-' + version
const snapshot = JSON.parse(
  await readFile('../../scripts/content/handbook-snapshot.json', 'utf8'),
).systems.find((s) => s.system.slug === 'shadcn')
const library = resolve('../../src/contracts/libraries/shadcn', snapshot.contractRevision, 'package/library')
const read = (path) => readFile(resolve(library, path), 'utf8')
const pages = snapshot.pages.filter((p) => p.component && p.component !== 'accordion')
const entries = []
await mkdir(site, { recursive: true })
// Convert the earlier comparison matrices into portable HTML at build time.
const ssr = await build({
  absWorkingDir: process.cwd(),
  entryPoints: ['../../src/docs/component-comparisons.tsx'],
  bundle: true,
  platform: 'node',
  packages: 'external',
  jsx: 'automatic',
  write: false,
  loader: { '.css': 'empty' },
  plugins: [
    {
      name: 'isolated-reference',
      setup(b) {
        b.onResolve({ filter: /site-anchor$/ }, () => ({ path: 'anchor', namespace: 'local' }))
        b.onLoad({ filter: /.*/, namespace: 'local' }, () => ({
          contents: 'export function SiteAnchor(){return null}',
        }))
      },
    },
  ],
})
const mod = {}
new Function('require', 'module', ssr.outputFiles[0].text)(require, mod)
let totals = [0, 0]
for (const p of pages) {
  const key = p.component,
    title = p.template.component.example.split('\n')[0]
  const contract = {
    ...p.contract,
    sources: { interface: 'cem' },
    files: { cem: { content: await read('components/' + key + '/interface.json') } },
  }
  const sections = ['variants', 'states']
    .map((section, i) => {
      const html = renderToStaticMarkup(
        createElement(mod.exports.ComponentComparisons, { component: key, contract, section }),
        { identifierPrefix: section },
      )
      if (!html) return ''
      const count = (html.match(/data-comparison-id=/g) || []).length
      totals[i] += count
      return (
        '<details class="compare"><summary>' +
        (i ? 'Zustände' : 'Varianten') +
        ' vergleichen</summary>' +
        html +
        '</details>'
      )
    })
    .join('')
  if (!sections) throw new Error('Missing comparisons for ' + key)
  const html =
    '<!doctype html><html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    title.replaceAll('&', '&amp;').replaceAll('<', '&lt;') +
    '</title><link rel="stylesheet" href="site.css"><script defer src="site.js"></script></head><body><main id="root"><div id="live" data-case="' +
    key +
    '"></div>' +
    sections +
    '</main></body></html>'
  await writeFile(site + '/' + key + '.html', html)
  entries.push({
    id: key,
    title,
    description: p.title + ' · ' + title,
    propsSchemaVersion: 1,
    propsSchema: { type: 'object', properties: {} },
    renderUrl: 'http://127.0.0.1:3031/shadcn-handbook/' + version + '/' + key + '.html',
  })
}
console.log('pages, variants, states', pages.length, ...totals)
await writeFile(
  '../../extension-packages/dev.arve.shadcn-handbook/' + version + '/manifest.json',
  JSON.stringify(
    {
      formatVersion: 1,
      id: 'dev.arve.shadcn-handbook',
      version,
      arveApi: { moduleApiVersion: 1 },
      framework: { name: 'react', version: reactVersion },
      static: { directory: 'examples/shadcn-handbook/' + site },
      entries,
    },
    null,
    2,
  ) + '\n',
)
const fonts = (await read('fonts.css'))
  .split('@font-face')
  .slice(1, 4)
  .map((f) => '@font-face' + f)
  .join('')
  .replaceAll('./assets/fonts/', './')
for (const name of ['Inter-Regular.ttf', 'Inter-Medium.ttf', 'Inter-SemiBold.ttf'])
  await copyFile(library + '/assets/fonts/' + name, site + '/' + name)
const css = await Promise.all(
  [
    'component-comparisons-contract',
    'component-comparisons',
    'comparisons/forms-feedback',
    'comparisons/navigation-layers',
    'comparisons/data-content',
  ].map((name) => readFile('../../src/docs/' + name + '.css', 'utf8')),
)
const base = await Promise.all(
  ['button', 'input', 'checkbox', 'switch'].map((name) => read('components/' + name + '/layout.css')),
)
await writeFile(
  site + '/site.css',
  [fonts, await read('tokens.css'), ...base, ...css, await readFile('site.css', 'utf8')]
    .join('\n')
    .replace(/^@import.*$/gm, ''),
)
const out = await build({
  absWorkingDir: process.cwd(),
  entryPoints: ['main.jsx'],
  bundle: true,
  jsx: 'automatic',
  minify: true,
  metafile: true,
  outfile: site + '/site.js',
  define: { 'process.env.NODE_ENV': '"production"' },
})
const notices = [
  await read('sources/shadcn/LICENSE.md.source'),
  await readFile('../shadcn-accordion/Inter-LICENSE.txt', 'utf8'),
]
for (const name of new Set(
  Object.keys(out.metafile.inputs).flatMap((p) => p.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1] ?? []),
)) {
  const path = resolve('../../node_modules', name)
  const license = await readFile(path + '/LICENSE', 'utf8').catch(() =>
    readFile(path + '/LICENSE.md', 'utf8'),
  )
  notices.push(name + '\n' + license)
}
await writeFile(site + '/licenses.txt', notices.join('\n\n'))
