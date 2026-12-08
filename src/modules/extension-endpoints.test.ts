import {test} from 'node:test'
import assert from 'node:assert/strict'
import {checkEmbedHeaders, extensionPackageOptions, extensionPackageOptionsEndpoint, extensionPackageResolveEndpoint} from './extension-endpoints'

test('the picker inventory exposes the registered reference package without render URLs', async () => {
  const response = await extensionPackageOptionsEndpoint.handler({user: {id: 1}} as any) as Response
  assert.equal(response.status, 200)
  const body = await response.json() as any
  const reference = body.packages.find((item: any) => item.id === 'com.acme.reference-examples' && item.version === '1.4.2')
  assert(reference)
  assert.equal(reference.framework.name, 'static-html')
  const entry = reference.entries.find((item: any) => item.id === 'date-picker')
  assert(entry)
  assert.equal(entry.propsSchemaVersion, 1)
  assert.equal(entry.propsSchema.properties.label.maxLength, 80)
  assert.deepEqual(entry.propsSchema.required, ['label'])
  assert(!JSON.stringify(body).includes('renderUrl'))
  assert(!JSON.stringify(body).includes('examples.acme.invalid'))
})

test('the picker inventory requires an authenticated user', async () => {
  await assert.rejects(() => extensionPackageOptions({} as any), /Anmeldung erforderlich/)
  await assert.rejects(async () => { await extensionPackageOptionsEndpoint.handler({} as any) }, /Anmeldung erforderlich/)
})

test('the editor resolves only a registered binding and omits blocked render URLs', async () => {
  const url = 'http://localhost/api/extension-packages/resolve?package=com.acme.reference-examples&version=1.4.2&entry=date-picker'
  const enabled = await extensionPackageResolveEndpoint.handler({
    user: {id: 1}, url, payload: {find: async () => ({docs: []})},
  } as any) as Response
  const enabledBody = await enabled.json() as any
  assert.equal(enabledBody.state, 'enabled')
  assert.equal(enabledBody.renderUrl, 'https://examples.acme.invalid/1.4.2/date-picker/index.html')

  const blocked = await extensionPackageResolveEndpoint.handler({
    user: {id: 1}, url, payload: {find: async () => ({docs: [{origin: 'https://examples.acme.invalid'}]})},
  } as any) as Response
  const blockedBody = await blocked.json() as any
  assert.equal(blockedBody.state, 'blocked')
  assert.equal(blockedBody.origin, 'https://examples.acme.invalid')
  assert.equal(blockedBody.renderUrl, undefined)

  const missing = await extensionPackageResolveEndpoint.handler({
    user: {id: 1}, url: url.replace('date-picker', 'missing'), payload: {find: async () => ({docs: []})},
  } as any) as Response
  assert.equal((await missing.json() as any).state, 'unavailable')
  await assert.rejects(async () => {
    await extensionPackageResolveEndpoint.handler({url, payload: {find: async () => ({docs: []})}} as any)
  }, /Anmeldung erforderlich/)
})

test('the advisory framing check reports denied, allowed and unknown without following redirects', async () => {
  const deniedXfo = await checkEmbedHeaders('https://storybook.example/story', ['https://arve.example.com'], async () => new Response(null, {status: 200, headers: {'x-frame-options': 'DENY'}}))
  assert.equal(deniedXfo.status, 'denied')
  assert.equal(deniedXfo.reason, 'x-frame-options')
  const deniedCsp = await checkEmbedHeaders('https://storybook.example/story', ['https://arve.example.com'], async () => new Response(null, {status: 200, headers: {'content-security-policy': "frame-ancestors 'none'"}}))
  assert.equal(deniedCsp.status, 'denied')
  const allowed = await checkEmbedHeaders('https://storybook.example/story', ['https://arve.example.com'], async () => new Response(null, {status: 200, headers: {'content-security-policy': "default-src 'none'; frame-ancestors https://arve.example.com"}}))
  assert.equal(allowed.status, 'allowed')
  const absent = await checkEmbedHeaders('https://storybook.example/story', ['https://arve.example.com'], async () => new Response(null, {status: 200}))
  assert.equal(absent.status, 'allowed')
  assert.equal(absent.reason, 'headers-absent')
  const redirect = await checkEmbedHeaders('https://storybook.example/story', ['https://arve.example.com'], async () => new Response(null, {status: 302}))
  assert.equal(redirect.status, 'unknown')
  assert.equal(redirect.reason, 'redirect')
  const network = await checkEmbedHeaders('https://storybook.example/story', ['https://arve.example.com'], async () => { throw new Error('offline') })
  assert.equal(network.status, 'unknown')
})
