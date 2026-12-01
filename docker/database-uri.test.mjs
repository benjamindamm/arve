import assert from 'node:assert/strict'
import {test} from 'node:test'
import {databaseURI} from './database-uri.mjs'

test('runtime database properties preserve credentials containing URI delimiters',()=>{
  const uri=new URL(databaseURI({POSTGRES_HOST:'db.internal',POSTGRES_PORT:'5433',POSTGRES_DB:'ux handbook',POSTGRES_USER:'team@company',POSTGRES_PASSWORD:'a:b/@?#%$'}))
  assert.equal(uri.hostname,'db.internal')
  assert.equal(uri.port,'5433')
  assert.equal(decodeURIComponent(uri.username),'team@company')
  assert.equal(decodeURIComponent(uri.password),'a:b/@?#%$')
  assert.equal(decodeURIComponent(uri.pathname),'/ux handbook')
})
test('explicit database URI wins and missing credentials or invalid ports fail',()=>{
  const uri='postgresql://u:p@managed:5432/handbook?sslmode=require'
  assert.equal(databaseURI({DATABASE_URI:uri}),uri)
  assert.throws(()=>databaseURI({}),/POSTGRES_PASSWORD/)
  for(const port of ['0','65536','5432/other'])assert.throws(()=>databaseURI({POSTGRES_PASSWORD:'secret',POSTGRES_PORT:port}),/POSTGRES_PORT/)
})
