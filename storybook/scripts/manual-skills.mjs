import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { resolve, posix } from 'node:path'
import { repo } from './paths.mjs'
import manifest from '../../packages/arve-cli/skills.json' with { type: 'json' }

// This directory describes Arve's bundled instructions, never a customer's workspace.
const groups = {
  'Designsystem aufbauen': {
    'design-system-discovery': 'Bestandsaufnahme für ein Designsystem',
    'design-system-builder': 'Mit dem Builder Seiten erstellen',
  },
  Grundlagen: {
    color: 'Farbe und visuelle Zustände',
    typography: 'Typografie',
    spacing: 'Abstände und Grössen',
    'shape-layers': 'Form und Ebenen',
    icons: 'Icons',
    animation: 'Animation',
    interaction: 'Interaktion',
  },
  Layouts: {
    'page-types': 'Seitentypen',
    'page-layouts': 'Seitenlayouts',
    'content-layouts': 'Inhaltslayouts',
  },
  'Komponenten und Muster': {
    component: 'Komponenten',
    pattern: 'UX-Patterns',
    loading: 'Laden und Fortschritt',
    'data-visualization': 'Datenvisualisierung',
  },
  'Technische Ergänzung': { 'ui-contracts': 'UI Contracts' },
}

export function skillDocuments() {
  const documents = {}
  for (const [file, expected] of Object.entries(manifest)) {
    if (!/^arve-[a-z-]+\/(references\/)?[A-Za-z0-9-]+\.md$/.test(file)) throw Error('Ungültiger Skillpfad')
    const bytes = readFileSync(resolve(repo, '.agents/skills', file))
    if (createHash('sha256').update(bytes).digest('hex') !== expected)
      throw Error('Skill vor Aufnahme ins Handbuch prüfen: ' + file)
    const body = bytes.toString().replace(/^---\n[\s\S]*?\n---\n/, '').trim()
    const links = {}
    for (const [, href] of body.matchAll(/\]\(([^)]+)\)/g)) {
      const target = posix.join(posix.dirname(file), href.split('#')[0])
      if (Object.hasOwn(manifest, target)) links[href] = target
    }
    documents[file] = {body, links, title: body.match(/^# (.+)$/m)?.[1] ?? posix.basename(file)}
  }
  return documents
}

export function addSkillPages(pages) {
  const index = pages.find(p => p.file === 'autoren-skills.md')
  const end = index.body
  index.body = ''
  let order = 400
  for (const [heading, entries] of Object.entries(groups)) {
    index.body += '## ' + heading + '\n\n'
    for (const [key, title] of Object.entries(entries)) {
      const id = ['ui-contracts', 'design-system-discovery', 'design-system-builder'].includes(key) ? 'arve-' + key : 'arve-' + key + '-handbook'
      if (!Object.hasOwn(manifest, id + '/SKILL.md')) throw Error('Skill fehlt: ' + id)
      const file = 'skills/' + id + '.md'
      index.body += '- [' + title + '](' + file + ')\n'
      pages.push({
        ...index, file, title, summary: id, keywords: heading + ' ' + title, order: order++,
        pageType: 'guide', path: '/handbuch/skills/' + id, parentFile: index.file,
        body: '', links: {}, skillId: id, icon: undefined,
      })
    }
    index.body += '\n'
  }
  index.body += end
}
