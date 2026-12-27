import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { pathToFileURL } from 'node:url'
import { strFromU8, unzipSync } from 'fflate'
import ts from 'typescript'
import { build } from 'vite'
import { generated, json } from '../scripts/paths.mjs'
import { starter } from '../systems/shadcn/view/download.js'

// Check the actual ZIP rather than the manifest that assembled it. This runs
// offline, including in CI, without installing a second copy of React.
export function checkProject(data, stylesheet) {
  const { entryId, props } = data
  const example = entryId + '-' + props.part
  const code = readFileSync(join(generated, 'demos', example + '.jsx'), 'utf8')
  assert.match(code, /export default function /, example)
  assert.doesNotMatch(code, /<Scenario\b|@arve\/|@examples\/|\.bound\/|tanstack-v9|storybook\//, example)
  const css = readFileSync(stylesheet, 'utf8')
  const fonts = {}
  for (const [, name] of css.matchAll(/url\(\.\/([^)]*)\)/g)) {
    fonts[name] = readFileSync(join(dirname(stylesheet), name))
  }
  const files = unzipSync(starter(entryId, props.part, code, css, fonts))
  const text = (path) => strFromU8(files[path])
  assert.equal(text('src/Example.jsx'), code)
  assert.doesNotMatch(text('src/style.css'), /@source\b|\.bound\//)
  assert.match(text('src/main.jsx'), new RegExp(`data-case="${entryId}" data-part="${props.part}"`))
  const { dependencies } = JSON.parse(text('package.json'))
  for (const [path, bytes] of Object.entries(files)) {
    assert(bytes.length && !path.startsWith('/') && !path.includes('..'), path)
    if (!/\.[jt]sx?$/.test(path) || !path.startsWith('src/')) continue
    const source = ts.createSourceFile(path, text(path), ts.ScriptTarget.Latest)
    assert.equal(source.parseDiagnostics.length, 0, example + ' · ' + path)
    for (const statement of source.statements.filter(ts.isImportDeclaration)) {
      const specifier = statement.moduleSpecifier.text
      const context = example + ' · ' + path + ' → ' + specifier
      if (specifier.startsWith('@/') || specifier.startsWith('.')) {
        const file = specifier.startsWith('@/')
          ? 'src/' + specifier.slice(2)
          : posix.join(posix.dirname(path), specifier)
        assert(
          ['', '.ts', '.tsx', '.jsx'].some((ext) => files[file + ext]),
          context,
        )
      } else {
        const name = specifier
          .split('/')
          .slice(0, specifier.startsWith('@') ? 2 : 1)
          .join('/')
        assert(Object.hasOwn(dependencies, name), context)
      }
    }
  }
}

// The examples are client components, but a React project may render the
// initial HTML on the server. Run that first render with no browser globals.
export async function renderExamples(count) {
  const root = mkdtempSync(join(generated, 'render-test-'))
  try {
    for (const [file, code] of Object.entries(json(join(generated, 'project.json')).files)) {
      const dest = join(root, file)
      mkdirSync(dirname(dest), { recursive: true })
      writeFileSync(dest, code)
    }
    writeFileSync(
      join(root, 'entry.js'),
      "export default import.meta.glob('../demos/*.jsx', { eager: true, import: 'default' })",
    )
    await build({
      root,
      configFile: false,
      logLevel: 'error',
      resolve: { alias: { '@': root, '@tanstack/react-table': 'tanstack-v9' } },
      build: { ssr: 'entry.js' },
    })
    const { createElement } = await import('react')
    const { renderToString } = await import('react-dom/server')
    const { default: examples } = await import(pathToFileURL(join(root, 'dist/entry.js')))
    assert.equal(Object.keys(examples).length, count)
    for (const [file, component] of Object.entries(examples)) {
      assert.doesNotThrow(() => assert(renderToString(createElement(component)).trim()), file)
    }
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}
