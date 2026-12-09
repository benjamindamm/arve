import {readdir, readFile} from 'node:fs/promises'
import path from 'node:path'

export type SystemSpecial = {file: string; line: number; kind: string; text: string}
export type GuardVocabulary = {systems: Set<string>; sections: Set<string>}

const javascriptTypes = new Set(['object', 'string', 'number', 'boolean', 'undefined', 'function', 'symbol', 'bigint'])

/** Known slugs from the committed seed: only real system or section names are special cases. */
export async function guardVocabulary(snapshotFile = 'scripts/content/handbook-snapshot.json'): Promise<GuardVocabulary> {
  const snapshot = JSON.parse(await readFile(snapshotFile, 'utf8'))
  const systems = new Set<string>(snapshot.systems.map((seed: any) => seed.system.slug))
  const sections = new Set<string>()
  for (const seed of snapshot.systems as any[]) {
    for (const page of seed.pages) {
      sections.add(page.slug.startsWith(seed.system.slug + '-') ? page.slug.slice(seed.system.slug.length + 1) : page.slug)
    }
  }
  return {systems, sections}
}

/** Report-only scanner for design-system special cases in runtime code. */
export function findSystemSpecials(file: string, source: string, vocabulary?: GuardVocabulary): SystemSpecial[] {
  const found: SystemSpecial[] = []
  const knownSystem = (value: string) => !javascriptTypes.has(value) && (!vocabulary || vocabulary.systems.has(value))
  const knownSection = (value: string) => !vocabulary || vocabulary.sections.has(value)
  const patterns: {kind: string; pattern: RegExp; group: number; accept: (value: string) => boolean}[] = [
    {kind: 'system-branch', pattern: /\b(system|designSystem|systemSlug|pageSystem)\s*[!=]==?\s*['"`]([a-z][a-z0-9-]+)['"`]/g, group: 2, accept: knownSystem},
    {kind: 'slug-branch', pattern: /\b(slug|pageSlug|sectionSlug|componentSlug|librarySlug)\s*[!=]==?\s*['"`]([a-z][a-z0-9-]+)['"`]/g, group: 2, accept: knownSystem},
    {kind: 'object-system', pattern: /\b(system|systemSlug|designSystemSlug)\s*:\s*['"`]([a-z][a-z0-9-]+)['"`]/g, group: 2, accept: knownSystem},
    {kind: 'slug-map-key', pattern: /['"`]([a-z][a-z0-9-]+)-[a-z0-9-]+['"`]\s*:/g, group: 1, accept: knownSystem},
    {kind: 'jsx-system-text', pattern: />\s*[^<>{}]*\b([a-z][a-z0-9-]+)\b[^<>{}]*</g, group: 1, accept: knownSystem},
    {kind: 'systems-path', pattern: /['"`]\/systems\/([a-z][a-z0-9-]+)/g, group: 1, accept: knownSystem},
    {kind: 'section-slug-branch', pattern: /\bsection\s*[!=]==?\s*['"`]([a-z][a-z0-9-]+)['"`]/g, group: 1, accept: knownSection},
    {kind: 'systems-regex', pattern: /\\\/systems\\\/([a-z][a-z0-9-]+)/g, group: 1, accept: knownSystem},
  ]
  // Arve's own product guidance may name a reference system; it is not design-system runtime code.
  const productDocs = new Set(['src/docs/arve-guide.tsx'])
  const lines = source.split('\n')
  if (productDocs.has(file)) return found
  for (const [index, line] of lines.entries()) {
    for (const {kind, pattern, group, accept} of patterns) {
      pattern.lastIndex = 0
      let match: RegExpExecArray | null
      while ((match = pattern.exec(line))) {
        if (!accept(match[group])) continue
        found.push({file, line: index + 1, kind, text: line.trim().slice(0, 200)})
        break
      }
    }
  }
  return found
}

export async function scanRuntimeSources(root = 'src', vocabulary?: GuardVocabulary): Promise<SystemSpecial[]> {
  const files: string[] = []
  async function walk(directory: string) {
    for (const entry of await readdir(directory, {withFileTypes: true})) {
      const target = path.join(directory, entry.name)
      if (entry.isDirectory()) await walk(target)
      else if (/\.(ts|tsx)$/.test(entry.name) && !/\.test\.(ts|tsx)$/.test(entry.name)) files.push(target)
    }
  }
  await walk(root)
  files.sort()
  const found: SystemSpecial[] = []
  for (const file of files) found.push(...findSystemSpecials(file, await readFile(file, 'utf8'), vocabulary))
  return found
}
