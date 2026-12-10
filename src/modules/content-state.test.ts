import {test} from 'node:test'
import assert from 'node:assert/strict'
import {projectModuleContent} from './content-state'
import {snapshotModuleState} from './publication-state'
import {resolveExampleBlocks} from './example-resolution'

const binding = {moduleId:'arve.external-examples',moduleVersion:'0.4.0',moduleApiVersion:1,enabled:false}
const page: {content:any[]} = {content:[{blockType:'externalEmbed',url:'https://example.test/demo',title:'Demo',alternativeText:'Lesbare Alternative'}]}

test('published disabled modules override valid origins while preserving content', () => {
 const state=snapshotModuleState({moduleConfiguration:{published:true,revision:'a'.repeat(64),modules:[binding]}})
 const [resolved]=resolveExampleBlocks(projectModuleContent([page],state),{allowed:['https://example.test'],blocked:[]})
 assert.equal(resolved.content[0].embedState,'disabled')
 assert.equal(resolved.content[0].moduleAlternative.includes('Lesbare Alternative'),true)
 assert.deepEqual(page.content[0],{blockType:'externalEmbed',url:'https://example.test/demo',title:'Demo',alternativeText:'Lesbare Alternative'})
})

test('a second system remains enabled and draft configurations retain legacy behavior', () => {
 const state=snapshotModuleState({moduleConfiguration:{published:false,revision:null,modules:[binding]}})
 const [resolved]=resolveExampleBlocks(projectModuleContent([page],state),{allowed:['https://example.test'],blocked:[]})
 assert.equal(resolved.content[0].embedState,'enabled')
})

test('package examples cannot execute when their module is disabled', () => {
 const state=snapshotModuleState({moduleConfiguration:{published:true,revision:'a'.repeat(64),modules:[binding]}})
 const pages=[{content:[{blockType:'extensionExample',packageId:'acme.examples',packageVersion:'1.0.0',entryId:'button',exampleState:'enabled',exampleRenderUrl:'https://example.test/demo',alternativeText:'Button'}]}]
 const [result]=resolveExampleBlocks(projectModuleContent(pages,state),{allowed:[],blocked:[]})
 assert.equal(result.content[0].exampleState,'disabled')
 assert.equal(result.content[0].exampleRenderUrl,null)
})
