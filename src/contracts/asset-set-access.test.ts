import {test} from 'node:test'
import assert from 'node:assert/strict'
import {assetSetBelongsToSystem} from './asset-set-access'

test('permanent ownership survives source deletion and rejects foreign systems', async () => {
 const payload={findByID:async()=>{throw Error('No source lookup needed')}}
 assert.equal(await assetSetBelongsToSystem(payload,{page:null,designSystem:1},1),true)
 assert.equal(await assetSetBelongsToSystem(payload,{page:null,designSystem:1},2),false)
})

test('legacy sets use the original source only, unknown orphans stay unavailable', async () => {
 const payload={findByID:async()=>({designSystem:1})}
 assert.equal(await assetSetBelongsToSystem(payload,{page:42},1),true)
 assert.equal(await assetSetBelongsToSystem(payload,{page:null},1),false)
})
