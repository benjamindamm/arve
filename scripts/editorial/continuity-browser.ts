import { createServer } from 'node:http'
import { once } from 'node:events'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import assert from 'node:assert/strict'
import { openBrowser, capture, difference } from './output-browser.mjs'
import { compareViews } from './output-report'
import { widths } from '../../src/editorial/continuity'

async function test() {
  let mode = 'original'
  const dir = mkdtempSync(join(tmpdir(), 'arve-output-'))
  const server = createServer((request, res) => {
    const special = request.url === '/third'
    res.setHeader('content-type', 'text/html; charset=utf-8')
    res.end(`<!doctype html><style>@media(width:390px){td{padding:${mode === 'css' && special ? 24 : 2}px}}</style>
  <main><h1>Tabelle</h1><table><tr><td>Spalte</td></tr></table>
  <a href="${mode === 'link' ? '/changed' : '/same'}" aria-label="${mode === 'label' ? 'Neu' : 'Link'}">Detail</a>
  <button tabindex="${mode === 'tab' ? '-1' : '0'}">Öffnen</button></main>`)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    const address = server.address()
    assert(address && typeof address !== 'string')
    const session = await openBrowser('http://127.0.0.1:' + address.port)
    try {
      for (const path of ['/first', '/second', '/third']) {
        mode = 'original'
        const base = await capture(session, path, dir, widths)
        mode = 'css'
        const result = compareViews(base, await capture(session, path, dir, widths))
        assert.deepEqual(
          result.findings.map((f) => f.width),
          path === '/third' ? [390] : [],
        )
        for (const f of result.findings) assert(await difference(dir, f.before, f.after))
        if (path === '/third')
          for (mode of ['link', 'label', 'tab']) {
            const actual = await capture(session, path, dir, [320])
            const expected = base.views[0]
            assert.equal(actual.views[0].image, expected.image)
            assert.notEqual(
              actual.views[0][mode === 'tab' ? 'keyboard' : 'semantics'],
              expected[mode === 'tab' ? 'keyboard' : 'semantics'],
            )
          }
      }
      console.log('PASS three systems, one 390 px CSS change, keyboard, link and accessible name')
    } finally {
      await session.browser.close()
    }
  } finally {
    server.close()
    rmSync(dir, { recursive: true, force: true })
  }
}
void test()
