/** One-time content mapping: flat guide sections become canonical guide fields. */
import {readFile, writeFile} from 'node:fs/promises'

const chapters = [
  {key: 'method', title: 'Methoden und Auswahl', summary: 'Aufgaben klären, Darstellungen wählen und Abläufe gestalten.'},
  {key: 'accessibility', title: 'Barrierefreiheit und Inhalte', summary: 'Verständliche Texte, Felder und inklusive Gestaltung.'},
  {key: 'operations', title: 'Betrieb und Technik', summary: 'Releases, Frameworks, MCP und die Pflege der Quellen.'},
  {key: 'contribute', title: 'Mitwirken', summary: 'Beiträge vorbereiten, prüfen und übergeben.'},
] as const
const chapterFor: Record<string, string> = {
  'auswahl-und-suche': 'method', 'komponenten-auswahl': 'method', 'gestaltungs-pilot': 'method',
  'destruktive-aktionen': 'method', 'systemzustaende': 'method', 'tabellen-und-listen': 'method',
  barrierefreiheit: 'accessibility', 'content-design': 'accessibility', 'felder-und-fehlermeldungen': 'accessibility',
  frameworks: 'operations', 'release-stand': 'operations', 'technische-anbindung': 'operations', 'referenz-pflegen': 'operations',
  mitwirken: 'contribute',
}
function classify(key: string): 'task' | 'example' | 'rules' | 'states' | 'sources' | 'notes' {
  if (/(example|demo)/.test(key)) return 'example'
  if (/(intro|purpose|wayfinder|decision|goals|scope|guide|stands|handoff)/.test(key)) return 'task'
  if (/(source|evidence|links|original|release)/.test(key)) return 'sources'
  if (/(states|limits|boundary|observations|responsive|archive)/.test(key)) return 'states'
  if (/(rules|checks|criteria|anatomy|select|flow|patterns|data|space|color|current|form|rows|history|message-labels|related|sdk|files|route)/.test(key)) return 'rules'
  return 'notes'
}

const file = 'src/docs/global-guidance.json'
const source = JSON.parse(await readFile(file, 'utf8'))
let retained = 0
const entries = source.entries.map((entry: any) => {
  const fields: Record<string, string[]> = {task: [], example: [], rules: [], states: [], sources: []}
  const notes: string[] = []
  for (const section of entry.sections ?? []) {
    const target = classify(section.key)
    retained += section.text.length
    if (target === 'notes') notes.push(`${section.label}\n\n${section.text}`)
    else fields[target].push(`${section.label}\n\n${section.text}`)
  }
  const template: any = {guide: {}, notes: notes.join('\n\n')}
  for (const [key, values] of Object.entries(fields)) template.guide[key] = values.join('\n\n')
  return {
    id: entry.id, slug: entry.slug, title: entry.title, summary: entry.summary,
    pageScope: 'global', pageType: 'guide', authoringSkillMode: 'detached',
    chapter: chapterFor[entry.slug] ?? 'method',
    template,
  }
})
const output = {format: 2, chapters, entries}
await writeFile(file, JSON.stringify(output, null, 2) + '\n')
const stored = entries.reduce((sum: number, entry: any) => sum + JSON.stringify(entry.template).length, 0)
console.log(JSON.stringify({entries: entries.length, chapters: chapters.length, retainedCharacters: retained, storedCharacters: stored}))
