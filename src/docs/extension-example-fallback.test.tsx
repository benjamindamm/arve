import {test} from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup} from 'react-dom/server'
import {ExampleAlternative} from './extension-example-fallback'

test('a failed example offers a retry while preserving the stored alternative', () => {
  const html = renderToStaticMarkup(<ExampleAlternative state="failed" alternative={{title: 'Button', text: 'Lesbare Alternative'}} onRetry={() => {}} />)
  assert.match(html, /Beispiel nicht erreichbar/)
  assert.match(html, /Button/)
  assert.match(html, /Lesbare Alternative/)
  assert.match(html, /Erneut versuchen/)
})

test('blocked and unavailable states stay without a retry', () => {
  for (const state of ['blocked', 'unavailable'] as const) {
    const html = renderToStaticMarkup(<ExampleAlternative state={state} alternative={{text: 'x'}} />)
    assert.doesNotMatch(html, /Erneut versuchen/)
  }
})
