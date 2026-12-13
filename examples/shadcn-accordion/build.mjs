import { build } from 'esbuild'
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const library = resolve(
  '../../src/contracts/libraries/shadcn/30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90/package/library',
)
const site = 'site-1.0.0'
await mkdir(site, { recursive: true })
const read = (path) => readFile(resolve(library, path), 'utf8')
// Use the bound registry source. Supply its two build-time placeholders locally.
const output = await build({
  absWorkingDir: process.cwd(),
  entryPoints: ['course.jsx'],
  outfile: site + '/course.js',
  bundle: true,
  jsx: 'automatic',
  minify: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  metafile: true,
  alias: {
    'reference-accordion': library + '/sources/shadcn/apps/v4/registry/bases/base/ui/accordion.tsx.source',
  },
  loader: { '.source': 'tsx' },
  plugins: [
    {
      name: 'registry-slots',
      setup(build) {
        build.onResolve({ filter: /^(cn|@\/app\/\(create\)\/components\/icon-placeholder)$/ }, (args) => ({
          path: args.path,
          namespace: 'slots',
        }))
        build.onLoad({ filter: /.*/, namespace: 'slots' }, () => ({
          resolveDir: process.cwd(),
          loader: 'jsx',
          contents: `
     export const cn=(...names)=>names.filter(Boolean).join(' ')
     export const IconPlaceholder=({lucide,className,'data-slot':slot})=>
       <svg data-slot={slot} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
         <path d={lucide==='ChevronDownIcon'?'M6 9l6 6 6-6':'M6 15l6-6 6 6'}/>
       </svg>`,
        }))
      },
    },
  ],
})
const packages = new Set(
  Object.keys(output.metafile.inputs).flatMap(
    (path) => path.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1] ?? [],
  ),
)
const notices = [await read('sources/shadcn/LICENSE.md.source'), await readFile('Inter-LICENSE.txt', 'utf8')]
for (const name of packages) {
  const dir = resolve('../../node_modules', name)
  const license = await readFile(dir + '/LICENSE', 'utf8').catch(() => readFile(dir + '/LICENSE.md', 'utf8'))
  notices.push(name + '\n' + license)
}
await writeFile(site + '/licenses.txt', notices.join('\n\n'))
const fonts = (await read('fonts.css'))
  .split('@font-face')
  .slice(1, 3)
  .map((f) => '@font-face' + f)
  .join('')
  .replaceAll('./assets/fonts/', './')
for (const name of ['Inter-Regular.ttf', 'Inter-Medium.ttf'])
  await copyFile(library + '/assets/fonts/' + name, site + '/' + name)
await writeFile(
  site + '/course.css',
  [
    fonts,
    (await read('tokens.css')).replace(/^@import.*$/gm, ''),
    (await read('components/accordion/layout.css')).replace(/^@import.*$/gm, ''),
    await readFile('course.css', 'utf8'),
  ].join('\n'),
)
await copyFile('index.html', site + '/index.html')
