import {test} from 'node:test'
import assert from 'node:assert/strict'
import {normalizeEmbedUrl, normalizeOrigin, resolveEmbedState, resolveExternalEmbed, validateExternalEmbedBlocks} from './embed-validation'

const payloadWith = (allowed: string[], blocked: string[] = []) => ({
  find: async ({collection}: any) => ({docs: collection === 'extension-origins' ? allowed.map(origin => ({origin})) : blocked.map(origin => ({origin}))}),
})
const embed = (overrides: Record<string, unknown> = {}) => ({blockType: 'externalEmbed', url: 'https://storybook.example/story', title: 'Story', height: 480, alternativeText: 'Alternative', ...overrides})

test('origins and embed URLs are normalized and restricted', () => {
  assert.equal(normalizeOrigin('https://storybook.example/'), 'https://storybook.example')
  assert.equal(normalizeOrigin('http://127.0.0.1:3021'), 'http://127.0.0.1:3021')
  for (const value of ['*', 'https://storybook.example/path', 'http://storybook.example', 'https://user:pass@storybook.example', 'javascript:alert(1)']) {
    assert.throws(() => normalizeOrigin(value), /HTTPS|Origin|Pfad|Zugangsdaten|ungültig/, value)
  }
  assert.equal(normalizeEmbedUrl('https://storybook.example/iframe.html?id=button').origin, 'https://storybook.example')
  assert.equal(normalizeEmbedUrl('http://127.0.0.1:3021/embed.html').origin, 'http://127.0.0.1:3021')
  for (const value of ['javascript:alert(1)', 'data:text/html,x', 'http://storybook.example/x', 'https://user:pass@storybook.example/x']) {
    assert.throws(() => normalizeEmbedUrl(value), /HTTPS|Zugangsdaten|ungültig/, value)
  }
})

test('the resolver distinguishes enabled, blocked and unavailable', async () => {
  assert.equal((await resolveExternalEmbed(payloadWith(['https://storybook.example']), 'https://storybook.example/story')).state, 'enabled')
  assert.equal((await resolveExternalEmbed(payloadWith(['https://storybook.example'], ['https://storybook.example']), 'https://storybook.example/story')).state, 'blocked')
  assert.equal((await resolveExternalEmbed(payloadWith([]), 'https://storybook.example/story')).state, 'unavailable')
  assert.equal((await resolveExternalEmbed(payloadWith(['https://storybook.example']), 'not a url')).state, 'unavailable')
})

test('new URL embeds require an allowlisted, non-blocked origin and a valid height', async () => {
  await validateExternalEmbedBlocks({data: {content: [embed()]}, originalDoc: null, req: {payload: payloadWith(['https://storybook.example']), context: {}}} as any)
  await assert.rejects(() => validateExternalEmbedBlocks({data: {content: [embed({url: 'https://other.example/story'})]}, originalDoc: null, req: {payload: payloadWith(['https://storybook.example']), context: {}}} as any), /nicht freigegeben/)
  await assert.rejects(() => validateExternalEmbedBlocks({data: {content: [embed()]}, originalDoc: null, req: {payload: payloadWith(['https://storybook.example'], ['https://storybook.example']), context: {}}} as any), /gesperrt/)
  await assert.rejects(() => validateExternalEmbedBlocks({data: {content: [embed({height: 10})]}, originalDoc: null, req: {payload: payloadWith(['https://storybook.example']), context: {}}} as any), /Höhe/)
})

test('an unchanged legacy embed with a removed origin stays editable', async () => {
  const legacy = embed({url: 'https://old.example/story'})
  await validateExternalEmbedBlocks({data: {content: [legacy]}, originalDoc: {content: [legacy]}, req: {payload: payloadWith([]), context: {}}} as any)
})

test('resolveEmbedState is the pure shared rule', () => {
  assert.equal(resolveEmbedState('https://a.example/x', ['https://a.example'], []).state, 'enabled')
  assert.equal(resolveEmbedState('https://a.example/x', ['https://a.example'], ['https://a.example']).state, 'blocked')
  assert.equal(resolveEmbedState('https://a.example/x', [], ['*']).state, 'blocked')
  assert.equal(resolveEmbedState('https://b.example/x', ['https://a.example'], []).state, 'unavailable')
  assert.equal(resolveEmbedState('javascript:alert(1)', ['https://a.example'], []).state, 'unavailable')
})
