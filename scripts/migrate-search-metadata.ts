import assert from 'node:assert/strict'
import pg from 'pg'
import {upgradeSearchMetadata} from './lib/search-metadata-migration'
assert(process.env.DATABASE_URI,'DATABASE_URI required')
const client=new pg.Client({connectionString:process.env.DATABASE_URI});await client.connect()
try{console.log(JSON.stringify(await upgradeSearchMetadata(client,{apply:process.argv.includes('--apply')})))}finally{await client.end()}
