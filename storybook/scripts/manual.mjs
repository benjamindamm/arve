import { addSkillPages } from './manual-skills.mjs'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve, posix, sep } from 'node:path'
import { parse } from 'yaml'
import { repo } from './paths.mjs'

export const manualDir = resolve(repo, 'docs/arve-handbuch')
const demos = new Set(['locations', 'removal', 'projects', 'pilot', 'form', 'colors', 'review', 'discovery', 'builder', 'architecture'])

function relative(file, target) {
  return posix.join(posix.dirname(file), target)
}

export function readManual(dir = manualDir, redirects = new Map()) {
  const aliases = []
  const files = readdirSync(dir, { recursive: true })
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.split(sep).join('/'))
  const pages = files
    .map((file) => {
      const source = readFileSync(resolve(dir, file), 'utf8').replaceAll('\r\n', '\n')
      const match = /^---\n([\s\S]*?)\n---\n([\s\S]+)$/.exec(source)
      if (!match || !/^([a-z0-9]+(-[a-z0-9]+)*\/)*[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(file))
        throw Error('Ungültige Handbuchdatei ' + file)
      const metadata = parse(match[1])
      // Old resource addresses now lead to sections in the five chapters.
      if (typeof metadata?.manualTarget === 'string' && Object.keys(metadata).length === 1) {
        const [target, anchor] = metadata.manualTarget.split('#')
        aliases.push({ path: '/handbuch/' + file.slice(0, -3), target, anchor, title: match[2].trim() })
        return null
      }
      // Former manual addresses are retained without indexing the content twice.
      if (metadata?.redirectTo && Object.keys(metadata).length === 1) {
        if (!/^[a-z][a-z0-9-]*$/.test(metadata.redirectTo)) throw Error('Ungültige Weiterleitung ' + file)
        redirects.set('/handbuch/' + file.slice(0, -3), metadata.redirectTo)
        return null
      }
      const fields = [
        'title',
        'icon',
        'summary',
        'pageType',
        'pageScope',
        'order',
        'keywords',
        'parent',
        'authoringSkillMode',
      ]
      if (!metadata || Object.keys(metadata).some((key) => !fields.includes(key)))
        throw Error('Unbekannte oder private Metadaten in ' + file)
      const {
        title,
        icon,
        summary,
        pageType,
        pageScope,
        order,
        keywords = '',
        parent,
        authoringSkillMode = 'detached',
      } = metadata
      const body = match[2].trim()
      if (
        pageScope !== 'global' ||
        (icon !== undefined &&
          !['search', 'example', 'review', 'system', 'conversation', 'design'].includes(icon)) ||
        authoringSkillMode !== 'detached' ||
        !['overview', 'guide'].includes(pageType) ||
        (posix.basename(file) === 'index.md' && pageType !== 'overview') ||
        !Number.isInteger(order) ||
        ![title, summary, body].every((v) => typeof v === 'string' && v.trim()) ||
        typeof keywords !== 'string' ||
        (parent !== undefined && typeof parent !== 'string')
      )
        throw Error('Ungültige Metadaten in ' + file)
      const slug = file.replace(/\.md$/, '').replace(/(^|\/)index$/, '')
      const path = slug ? '/handbuch/' + slug : '/handbuch'
      const parentFile = parent ? relative(file, parent) : file === 'index.md' ? null : 'index.md'
      if (body.includes('```arve-flow')) {
        const flow = body.match(/^```arve-flow\n([\s\S]+?)\n```$/m)?.[1]?.split('\n')
        if (flow?.length !== 5 || flow.some(line => !/^[^|]+ [|] [^|]+$/.test(line)))
          throw Error('Ablauf benötigt fünf Schritte mit Titel und Kurztext in ' + file)
      }
      const examples = [...body.matchAll(/^```arve-demo\n([^\n]+)\n```$/gm)].map((m) => m[1])
      if (
        new Set(examples).size !== examples.length ||
        examples.length !== (body.match(/^```arve-demo/gm) || []).length ||
        examples.some((key) => !demos.has(key))
      )
        throw Error('Ungültige Übung in ' + file)
      return {
        file,
        title,
        icon,
        summary,
        pageScope,
        pageType,
        authoringSkillMode,
        order,
        keywords,
        path,
        parentFile,
        body,
        links: {},
      }
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order)
  if (dir === manualDir) addSkillPages(pages)
  const byFile = new Map(pages.map((p) => [p.file, p]))
  if (
    pages[0]?.file !== 'index.md' ||
    new Set(pages.map((p) => p.title)).size !== pages.length ||
    new Set(pages.map((p) => p.path)).size !== pages.length
  )
    throw Error('Handbuch benötigt eine Startseite und eindeutige Titel und Pfade')
  for (const {target, ...alias} of aliases) {
    const page = byFile.get(target)
    if (!page || page.pageType !== 'overview' || !alias.anchor ||
        !page.body.split('\n').some(line => line.startsWith('## ') &&
          line.slice(3).toLowerCase().replaceAll(' ', '-') === alias.anchor))
      throw Error('Ungültiger Handbuchabschnitt für ' + alias.path)
    page.aliases ??= []
    page.aliases.push(alias)
  }
  for (const page of pages) {
    for (const [, link] of page.body.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https?:\/\//.test(link)) continue
      const [file, anchor] = link.split('#')
      const target = byFile.get(file ? relative(page.file, file) : page.file)
      if (
        !target ||
        (anchor &&
          !target.body
            .split('\n')
            .some(
              (line) => line.startsWith('## ') && line.slice(3).toLowerCase().replaceAll(' ', '-') === anchor,
            ))
      )
        throw Error('Unbekannter Link in ' + page.file + ': ' + link)
      page.links[link] = target.path
    }
    const parent = byFile.get(page.parentFile)
    if (
      page.file === 'index.md'
        ? page.parentFile
        : !parent || parent.pageType !== 'overview' || parent.order >= page.order
    )
      throw Error('Ungültiges Elternkapitel in ' + page.file)
  }
  return pages
}
