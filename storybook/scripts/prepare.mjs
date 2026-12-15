import { fileURLToPath } from 'node:url'
import { rmSync } from 'node:fs'
import { join } from 'node:path'
import { stories, embeds } from '../systems/shadcn/stories.mjs'
import { generated, system, json } from './paths.mjs'
import { prepareNative } from './native.mjs'
import { prepareHandbook } from './generate.mjs'
import { catalog } from './catalog.mjs'
import { readHandbook } from './content.mjs'

export function prepare(fresh = true) {
  const source = process.env.ARVE_CONTENT || join(system, 'content')
  const handbook = readHandbook(source)
  if (fresh) {
    rmSync(generated, { recursive: true, force: true })
    prepareNative()
  }
  const library = process.env.ARVE_LIBRARY ? catalog(json(process.env.ARVE_LIBRARY)) : undefined
  const counts = prepareHandbook(handbook, { source, output: generated, stories, embeds, library })
  console.log(
    handbook.pages.length,
    'Seiten,',
    Object.keys(counts).length,
    'Paketversionen,',
    Object.values(counts).reduce((a, b) => a + b, 0),
    'Verwendungen',
  )
}

if (process.argv[1] === fileURLToPath(import.meta.url)) prepare()
