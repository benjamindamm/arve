import {test} from 'node:test'
import assert from 'node:assert/strict'
import {exampleFrameAllowed} from './frame-policy'

test('CMS embeds cannot share the portal origin, including rewritten artifact URLs', () => {
 const host='https://arve.company.test/systems/demo'
 assert.equal(exampleFrameAllowed('/examples/button.html',host),false)
 assert.equal(exampleFrameAllowed('https://arve.company.test/examples/button.html',host),false)
 assert.equal(exampleFrameAllowed('https://examples.company.test/button.html',host),true)
 assert.equal(exampleFrameAllowed('javascript:alert(1)',host),false)
 assert.equal(exampleFrameAllowed('https://user:pass@examples.company.test/button',host),false)
})

test('same-origin artifacts are explicit to the serverless static publication', () => {
 assert.equal(exampleFrameAllowed('/arve/examples/button.html','https://company.github.io/arve/',true),true)
 assert.equal(exampleFrameAllowed('http://127.0.0.1:3024/demo','http://127.0.0.1:3010'),true)
})
