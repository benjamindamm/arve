import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

export const hash = (value) => createHash('sha256').update(value).digest('hex')
export function files(root) {
  const result = {}
  for (const name of readdirSync(root, { recursive: true, withFileTypes: true }).filter((e) => e.isFile())) {
    const path = join(name.parentPath, name.name)
    result[path.slice(root.length + 1)] = hash(readFileSync(path))
  }
  return Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)))
}
export function inventory(query) {
  const tables = query("SELECT tablename FROM pg_tables WHERE schemaname='public' ORDER BY tablename").split(
    '\n',
  )
  assert(tables.includes('_pages_v') && tables.includes('users') && tables.includes('media'))
  const clauses = tables.map((name) => {
    assert.match(name, /^[a-z0-9_]+$/)
    return (
      "SELECT '" +
      name +
      "',encode(sha256(convert_to(coalesce(jsonb_agg(to_jsonb(t) ORDER BY to_jsonb(t)::text)::text,'[]'),'UTF8')),'hex') FROM public.\"" +
      name +
      '" t'
    )
  })
  const result = Object.fromEntries(
    query(clauses.join(' UNION ALL '))
      .split('\n')
      .map((s) => s.split('|')),
  )
  assert.equal(Object.keys(result).length, tables.length)
  return result
}
export function checkInventory(actual, expected) {
  for (const key of new Set([...Object.keys(actual), ...Object.keys(expected)]))
    assert.equal(actual[key], expected[key], 'Changed or missing data in ' + key)
}
