import {readdir, readFile} from 'node:fs/promises'
import path from 'node:path'

export type BoundaryFile = {path: string; content: string}

/** Product-UI surfaces may import `src/components/ui`; content renderers may not. */
export const allowedImporters = new Set([
  'src/app/(docs)/layout.tsx',
  'src/docs/arve-workflows.tsx',
  // Interactive examples in Arve’s own guide and editorial training, outside system content.
  'src/docs/guidance-demos.tsx',
  'src/docs/review-demo.tsx',
  'src/docs/copy-button.tsx',
  'src/docs/copy-text-button.tsx',
  'src/docs/copy-value.tsx',
  'src/docs/component-catalogue.tsx',
  'src/docs/pattern-catalogue.tsx',
  'src/docs/editorial-page.tsx',
  'src/docs/handbook-navigation.tsx',
  'src/docs/scroll-area.tsx',
  'src/docs/site-menu.tsx',
])

export const allowedSources = new Set([
  '../../components/ui/**/*.ts',
  '../../components/ui/**/*.tsx',
  '../../docs/arve-workflows.tsx',
  '../../docs/copy-button.tsx',
  '../../docs/copy-value.tsx',
  '../../docs/component-catalogue.tsx',
  '../../docs/editorial-page.tsx',
  '../../docs/handbook-navigation.tsx',
  '../../docs/scroll-area.tsx',
  '../../docs/site-menu.tsx',
  './layout.tsx',
])

const importPattern = /(?:from\s+|import\s*)['"]([^'"]*components\/ui[^'"]*)['"]/g

export function findBoundaryViolations(files: BoundaryFile[], sources: readonly string[]): string[] {
  const violations: string[] = []
  for (const source of sources) if (!allowedSources.has(source)) violations.push(`product-ui.css: unerlaubte @source-Angabe ${source}`)
  for (const file of files) {
    const isUiLayer = file.path.startsWith('src/components/ui/')
    if (!isUiLayer) {
      for (const match of file.content.matchAll(importPattern)) {
        if (!allowedImporters.has(file.path)) violations.push(`${file.path}: Inhaltsschicht importiert ${match[1]}`)
      }
    }
    if (file.content.includes('product-ui.css') && file.path !== 'src/app/(docs)/layout.tsx') {
      violations.push(file.path.startsWith('src/app/(payload)/')
        ? `${file.path}: Admin darf product-ui.css nicht laden`
        : `${file.path}: product-ui.css darf nur im (docs)-Layout geladen werden`)
    }
  }
  return violations
}

async function walk(directory: string): Promise<string[]> {
  const files: string[] = []
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const target = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...await walk(target))
    else if (/\.(ts|tsx)$/.test(entry.name) && !/\.test\.(ts|tsx)$/.test(entry.name)) files.push(target)
  }
  return files
}

async function main() {
  const files: BoundaryFile[] = []
  for (const file of await walk('src')) files.push({path: file.split(path.sep).join('/'), content: await readFile(file, 'utf8')})
  const css = await readFile('src/app/(docs)/product-ui.css', 'utf8')
  const sources = [...css.matchAll(/^@source(?!\s+not)\s+"([^"]+)"/gm)].map(match => match[1])
  const violations = findBoundaryViolations(files, sources)
  console.log(JSON.stringify({status: violations.length ? 'FAIL' : 'PASS', files: files.length, sources, violations}, null, 2))
  if (violations.length) process.exit(1)
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) await main()
