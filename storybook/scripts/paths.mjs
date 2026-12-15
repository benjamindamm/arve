import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { readFileSync } from 'node:fs'

export const root = fileURLToPath(new URL('../', import.meta.url))
export const repo = resolve(root, '..')
export const system = resolve(root, 'systems/shadcn')
export const generated = resolve(system, '.generated')
export const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
