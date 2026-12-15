import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('..', import.meta.url)))
import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync as mkdir,
  readdirSync as list,
  copyFileSync as copy,
} from 'node:fs'
import { resolve } from 'node:path'
const revision = '30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90'
const repo = process.env.ARVE_SOURCE || '../..'
const library = resolve(repo, 'src/contracts/libraries/shadcn', revision, 'package/library')
const source = library + '/sources/shadcn'
const registry = source + '/apps/v4/registry/bases/base'
const get = (path) => read(path, 'utf8')
const entries = JSON.parse(
  get(repo + '/extension-packages/dev.arve.shadcn-examples/2.0.0/manifest.json'),
).entries
const target = '.bound'
mkdir(target, { recursive: true })
const modules = []
for (const folder of ['ui', 'hooks']) {
  const path = registry + '/' + folder
  mkdir(target + '/' + folder, { recursive: true })
  for (const file of list(path).sort()) {
    if (!/\.tsx?\.source$/.test(file) || file.includes('.test.')) continue
    let code = get(path + '/' + file)
    // The exported DayButton calls ref.current.focus() but misses the ref binding.
    if (file === 'calendar.tsx.source') {
      const slot = '<Button\n      variant="ghost"\n      size="icon"\n      data-day='
      if (!code.includes(slot)) throw Error('Review CalendarDayButton focus correction')
      code = code.replace(slot, slot.replace('<Button', '<Button ref={ref}'))
    }
    write(target + '/' + folder + '/' + file.replace('.source', ''), code)
    if (folder === 'ui') modules.push(file.split('.')[0])
  }
}
write(target + '/index.js', modules.map((key) => 'export * from "./ui/' + key + '"').join('\n'))
const keys = entries.map((e) => e.id)
if (process.argv.includes('--originals')) keys.push('accordion')
const css = ['tokens.css', ...keys.map((k) => 'components/' + k + '/layout.css')]
  .map((p) => get(library + '/' + p).replace(/^@import.*$/gm, ''))
  .join('\n')
write(
  target + '/layout.css',
  get(library + '/fonts.css')
    .split('@font-face')
    .slice(1, 4)
    .map((s) => '@font-face' + s)
    .join('')
    .replaceAll('./assets/fonts/', './') + css,
)
for (const n of ['Regular', 'Medium', 'SemiBold'])
  copy(library + '/assets/fonts/Inter-' + n + '.ttf', target + '/Inter-' + n + '.ttf')
if (!process.argv.includes('--originals')) {
  const archive = repo + '/examples/shadcn-handbook/site-1.0.0/'
  const comparisons = {}
  for (const k of keys) {
    const html = get(archive + k + '.html')
    const start = html.indexOf('<details class="compare">')
    if (start < 0) throw Error(k)
    comparisons[k] = html.slice(start, html.indexOf('</main>'))
  }
  write(target + '/comparisons.json', JSON.stringify(comparisons))
  write(
    target + '/comparison.css',
    [
      'component-comparisons-contract',
      'component-comparisons',
      'comparisons/forms-feedback',
      'comparisons/navigation-layers',
      'comparisons/data-content',
    ]
      .map((name) => get(repo + '/examples/shadcn-handbook/styles/' + name + '.css'))
      .join('\n')
      .replace(/^@import.*$/gm, ''),
  )
}
write(
  target + '/licenses.txt',
  get(source + '/LICENSE.md.source') + '\n' + get(repo + '/examples/shadcn-accordion/Inter-LICENSE.txt'),
)
