import {test} from 'node:test'
import assert from 'node:assert/strict'
import {blockAnchor} from './content-outline'
type Block=Parameters<typeof blockAnchor>[0]
test('untitled examples in separate sections have stable individual targets and no empty heading anchor',()=>{
 for(const packageId of ['org.sample.finance','org.sample.booking']){
  const block={blockType:'extensionExample',packageId,alternativeTitle:'Beispiel'} as Block
  assert.equal(blockAnchor(block),undefined)
  assert.equal(blockAnchor({...block,id:'a'}),'block-a')
  assert.equal(blockAnchor({...block,id:'a',blockId:'b'}),'block-b')
 }
})
test('existing heading links retain their public paths',()=>{
 assert.equal(blockAnchor({blockType:'workflowStudy',title:'Fehler und Rückweg'} as Block),'abschnitt-fehler-und-ruckweg')
})
