import {test} from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup} from 'react-dom/server'
import {ExternalEmbed} from './external-embed'

const base = {url: 'https://storybook.example/story', title: 'Story', height: 480, alternativeTitle: 'Titel', alternativeText: 'Lesbare Alternative'}

test('SSR never starts an iframe before validating the browser origin', () => {
  const html = renderToStaticMarkup(ExternalEmbed({...base, embedState: 'enabled'}))
  assert.doesNotMatch(html, /<iframe/)
  assert.match(html, /Lesbare Alternative/)
})

test('blocked and unavailable URL embeds keep the stored alternative', () => {
  for (const [state, label] of [['blocked', 'Beispiel gesperrt'], ['unavailable', 'Beispiel nicht verfügbar']] as const) {
    const html = renderToStaticMarkup(ExternalEmbed({...base, embedState: state}))
    assert.match(html, new RegExp(label))
    assert.match(html, /Titel/)
    assert.match(html, /Lesbare Alternative/)
    assert.doesNotMatch(html, /<iframe/)
  }
})
