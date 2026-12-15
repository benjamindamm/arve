import { mkdirSync, cpSync } from 'node:fs'
import { join } from 'node:path'
import { copyExamples, copyEvidence, writeRoutes } from './assets.mjs'
import { generateDocs } from './docs.mjs'
// The caller selects an isolated output and the trusted native implementation, if any.
export function prepareHandbook(handbook, { source, output, stories, library, view, embeds }) {
  const assets = join(output, 'public')
  mkdirSync(assets, { recursive: true })
  const counts = copyExamples(handbook.pages, assets, embeds)
  copyEvidence(handbook.pages, assets)
  for (const { images } of handbook.pages)
    for (const { path } of images ?? []) {
      cpSync(join(source, path), join(assets, path))
    }
  writeRoutes(handbook.targets, assets)
  generateDocs(handbook, { out: join(output, 'docs'), stories, library, view, embeds })
  return counts
}
