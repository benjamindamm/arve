import assert from 'node:assert/strict'
import {readFile, writeFile} from 'node:fs/promises'

const [input, output] = process.argv.slice(2)
assert(input && output, 'Usage: node scripts/normalize-schema-baseline.mjs <dump.sql> <scripts/schema/baseline.sql>')
let sql = await readFile(input, 'utf8')
const schema = sql.match(/CREATE SCHEMA ([a-z0-9_]+);/)
assert(schema, 'Dump must contain a named schema')
const name = schema[1]
sql = sql.replaceAll(name + '.', 'public.')
sql = sql.replace(new RegExp(`--\\n-- Name: ${name}; Type: SCHEMA;[\\s\\S]*?CREATE SCHEMA ${name};\\n\\n+`), '')
sql = sql.replace("SELECT pg_catalog.set_config('search_path', '', false);", 'SET search_path = public;')
sql = sql.replace(/^\\(un)?restrict .*\n/gm, '')
const header = '-- Arve baseline schema. Generated from the Payload configuration; see scripts/schema/README.md.\n-- Applied once to an empty database before the reference seed. Never applied to existing data.\n\n'
await writeFile(output, header + sql)
console.log(`Baseline written to ${output}`)
