import assert from 'node:assert/strict'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { readManual } from '../scripts/manual.mjs'
import { pagesURL, publicReference, writeLinks } from '../scripts/pages.mjs'
import { system } from '../scripts/paths.mjs'

function workspace(t) {
  const dir = mkdtempSync(join(tmpdir(), 'arve-pages-test-'))
  t.after(() => rmSync(dir, { recursive: true }))
  return dir
}

test('Pages keeps the deployment prefix and accepts only clean HTTPS base URLs', () => {
  assert.equal(pagesURL('https://org.github.io').pathname, '/')
  assert.equal(pagesURL('https://org.github.io/design/arve').pathname, '/design/arve/')
  for (const value of [
    'http://org.github.io/arve/',
    'https://user:pass@org.github.io/',
    'https://org.github.io/?path=preview',
    'https://org.github.io/arve/#link',
  ])
    assert.throws(() => pagesURL(value), /Pages-Adresse/)
})

test('Pages rejects drafts and unverified approvals before building search or previews', (t) => {
  const dir = workspace(t)
  cpSync(join(system, 'content'), dir, { recursive: true })
  const file = join(dir, 'index.md')
  const original = readFileSync(file, 'utf8')
  for (const data of ['status: draft', 'status: checked, approval: copied']) {
    writeFileSync(file, original.replace(/^---\n/, '---\neditorial: {' + data + '}\n'))
    assert.throws(() => publicReference(dir), /Studio-Arbeitsstand/)
  }
})

test('The product manual rejects editorial metadata', (t) => {
  const dir = workspace(t)
  writeFileSync(
    join(dir, 'index.md'),
    '---\ntitle: Arve\nsummary: Start\npageScope: global\npageType: overview\norder: 0\neditorial: {status: draft}\n---\nIntern',
  )
  assert.throws(() => readManual(dir), /private Metadaten/)
})

test('Direct links preserve filters, unknown anchors and the original HTML under a subpath', (t) => {
  const dir = workspace(t)
  const from = '/systems/demo/button'
  const path = '/docs/demo_button--docs'
  mkdirSync(join(dir, from), { recursive: true })
  const file = join(dir, from, 'index.html')
  writeFileSync(file, '<html><head></head><body>Original</body></html>')
  writeLinks(dir, [
    { from, path, sections: ['keyboard'] },
    { from: '/handbuch', path: '/handbuch' },
  ])
  function destination(route) {
    const href = new URL('https://org.github.io/arve' + route)
    const file = join(dir, href.pathname.slice('/arve'.length), 'index.html')
    const script = readFileSync(file, 'utf8').match(/<script>(.*?)<\/script>/)[1]
    let result
    const location = {
      href: href.href,
      hash: href.hash,
      search: href.search,
      replace: (url) => {
        result = url
      },
    }
    runInNewContext(script, { location, URL })
    return result
  }
  assert(readFileSync(file, 'utf8').includes('<body>Original</body>'))
  assert.equal(destination(from + '/').searchParams.get('path'), path)
  const section = destination(from + '/#keyboard')
  assert.equal(section.pathname, '/arve/')
  assert.equal(section.searchParams.get('section'), 'keyboard')
  assert.equal(destination(from + '/#old-anchor'), undefined)
  assert.equal(destination(from + '/?filter=all#keyboard'), undefined)
  assert.equal(destination('/handbuch/#beispiel').href, 'https://org.github.io/arve/?path=/handbuch#beispiel')
})
