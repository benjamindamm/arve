/** One-time export of general shadcn guide pages into the code-owned global guidance registry. */
import {readFile, writeFile} from 'node:fs/promises'

const candidates = [
  'shadcn-barrierefreiheit', 'shadcn-content-design', 'shadcn-gestaltungs-pilot', 'shadcn-mitwirken',
  'shadcn-komponenten-auswahl', 'shadcn-auswahl-und-suche', 'shadcn-destruktive-aktionen',
  'shadcn-felder-und-fehlermeldungen', 'shadcn-systemzustaende', 'shadcn-tabellen-und-listen',
  'shadcn-frameworks', 'shadcn-referenz-pflegen', 'shadcn-release-stand', 'shadcn-technische-anbindung',
]
const labels: Record<string, string> = {
  'access-example': 'Beispiel', 'access-checks': 'Prüfschritte', 'access-rules': 'Regeln', 'access-limits': 'Grenzen',
}
function textOf(node: any): string {
  if (!node || typeof node !== 'object') return ''
  if (node.type === 'text') return node.text ?? ''
  const children = Array.isArray(node.children) ? node.children : []
  if (node.type === 'listitem') return '- ' + children.map(textOf).join('')
  if (node.type === 'list') return children.map(textOf).join('\n') + '\n\n'
  if (node.type === 'heading') return children.map(textOf).join('') + '\n\n'
  return children.map(textOf).join('') + '\n\n'
}
const blockText = (block: any) => textOf(block?.body?.root).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
const labelFor = (name: string) => labels[name] ?? (name.split('-').slice(1).join(' ').replace(/\b\w/g, letter => letter.toUpperCase()) || 'Abschnitt')

const snapshot = JSON.parse(await readFile('scripts/content/handbook-snapshot.json', 'utf8'))
const system = snapshot.systems.find((entry: any) => entry.system.slug === 'shadcn')
const existing = JSON.parse(await readFile('src/docs/global-guidance.json', 'utf8'))
const byId = new Map(existing.entries.map((entry: any) => [entry.id, entry]))
for (const slug of candidates) {
  const page = system.pages.find((entry: any) => entry.slug === slug)
  if (!page) continue
  const sectionSlug = slug.replace(/^shadcn-/, '')
  const id = 'arve.' + sectionSlug
  if (byId.has(id)) continue
  const sections = (page.content ?? []).flatMap((block: any) => {
    if (block.blockType !== 'text' || !block.blockName) return []
    const text = blockText(block)
    return text ? [{key: block.blockName, label: labelFor(block.blockName), text}] : []
  })
  byId.set(id, {id, slug: sectionSlug, title: page.title, summary: page.summary ?? '', sections})
}
const entries = [...byId.values()].sort((a: any, b: any) => a.title.localeCompare(b.title, 'de'))
await writeFile('src/docs/global-guidance.json', JSON.stringify({format: 1, entries}, null, 2) + '\n')
console.log(JSON.stringify({entries: entries.length, ids: entries.map((entry: any) => entry.id)}))
