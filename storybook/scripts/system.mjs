// Build a plain, data-only Storybook from one approved source tree. No privileged
// service, editor, or code from the content directory enters this build.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, realpathSync, lstatSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import { root, repo, json } from './paths.mjs'
import { readHandbook } from './content.mjs'
import { prepareHandbook } from './generate.mjs'
import { catalog } from './catalog.mjs'

export function buildSystem(source, library, dist = join(root, 'dist', 'systems')) {
  const dir = realpathSync(source)
  const handbook = readHandbook(dir)
  const key = handbook.pages[0].systemId
  assert(/^[a-z][a-z0-9-]*$/.test(key) && (!library || library.ref === key), 'Ungültige Systemzuordnung')
  const output = join(dist, key)
  const staging = join(root, '.generated')
  mkdirSync(staging, { recursive: true })
  mkdirSync(dist, { recursive: true })
  assert(!lstatSync(output, { throwIfNoEntry: false })?.isSymbolicLink() && realpathSync(dist) === dist)
  const tmp = mkdtempSync(join(staging, 'book-'))
  try {
    prepareHandbook(handbook, { source: dir, output: tmp, library, view: '../Page' })
    writeFileSync(
      join(tmp, 'Page.jsx'),
      [
        "import { Native } from '../../view/Native'",
        "import model from './docs/navigation.json'",
        'export const Page = ({data}) => <Native data={data} model={model}/>',
      ].join('\n'),
    )
    const config = join(tmp, '.storybook')
    mkdirSync(config)
    writeFileSync(
      join(config, 'main.js'),
      [
        "import {mergeConfig} from 'vite'",
        "export default { framework:'@storybook/react-vite', addons:['@storybook/addon-docs'],",
        "stories:['../docs/**/*.mdx'], staticDirs:[{from:'../public',to:'/'}],",
        'typescript:{reactDocgen:false},viteFinal(config){',
        'config.css={...config.css,postcss:{plugins:[]}}',
        "return mergeConfig(config,{resolve:{dedupe: ['react', 'react-dom', 'clsx', 'tailwind-merge', 'class-variance-authority', '@base-ui/react'],alias:{'@arve':" +
          JSON.stringify(join(repo, 'src')) +
          '}}})}}',
      ].join('\n'),
    )
    execFileSync(join(root, 'node_modules/.bin/storybook'), ['build', '-o', output, '--disable-telemetry'], {
      cwd: tmp,
      stdio: 'inherit',
      env: { ...process.env, STORYBOOK_DISABLE_TELEMETRY: '1' },
    })
    return output
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const source = process.argv[2]
  assert(source, 'Bitte den Inhaltsordner angeben.')
  console.log(
    buildSystem(resolve(source), process.argv[3] ? catalog(json(resolve(process.argv[3]))) : undefined),
  )
}
