import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { readFileSync } from 'node:fs'

export const root = fileURLToPath(new URL('../', import.meta.url))
export const repo = resolve(root, '..')
export const system = /* @__PURE__ */ resolve(root, 'systems/shadcn')
export const generated = /* @__PURE__ */ resolve(system, '.generated')
export const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
