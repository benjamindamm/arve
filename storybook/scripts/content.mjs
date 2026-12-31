import { validateTypeSpecimen } from './type-specimen.mjs'
import { themeIssue } from './theme-comparison.mjs'
import { patternIndex } from './pattern-index.mjs'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join, posix } from 'node:path'
import { parse as yaml } from 'yaml'
import { pictures, imageType, picturePath } from './media.mjs'
import { toId } from 'storybook/internal/csf'
import { sectionsFor } from '../../src/docs/page-structure.ts'
import { resolvePageAuthoringSkill } from '../../src/docs/authoring-skill-binding.ts'
import { system } from './paths.mjs'
import { foundationCardIssue, isFoundationOverview } from './foundation-overview.mjs'
import { overviewBindingIssue } from './overview-templates.mjs'

// Cache parsed inputs, never the mutable page objects enriched by the generators.
const cache = new Map()
export function parse(source) {
  let value = cache.get(source)
  if (value === undefined) {
    value = yaml(source, { maxAliasCount: 0, uniqueKeys: true })
    if (cache.size >= 350) cache.delete(cache.keys().next().value)
    if (source.length < 100_000) cache.set(source, value)
  }
  return structuredClone(value)
}
export const chapterRoles = ['foundation', 'layout', 'pattern', 'guide', 'component']
export const pathPattern = /^\/systems\/[a-z][a-z0-9-]*(?:\/[\w-]+)*$/
export const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/
export const marker = /^<!-- (section|block|text): ([\w-]+) -->$/gm
const key = /^[a-z][a-z0-9-]*$/
const knownBlocks = new Set([
  'study',
  'presentationCard',
  'workflowStudy',
  'spacingScale',
  'spacingRelations',
  'spacingInset',
  'layoutSpecimen',
  'colorPalette',
  'themeComparison',
  'typeSpecimen',
  'contrastComparison',
  'motionRoles',
  'motionDuration',
  'motionCurves',
  'extensionExample',
  'externalEmbed',
  'story',
])
const permittedMetadata = new Set([
  'id',
  'title',
  'type',
  'role',
  'parent',
  'order',
  'chapterRole',
  'navigation',
  'pathMode',
  'summary',
  'component',
  'authoringSkillMode',
  'authoringSkill',
  'searchMetadata',
  'skill',
  'skillSource',
  'path',
  'presentation',
  'catalogue',
  'contract',
  'sources',
  'implementations',
  'editorial',
])
const anchor = (text) =>
  'abschnitt-' +
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function parsePage(source, blocks, file) {
  const header = frontmatter.exec(source)
  assert(header, file + ': fehlende Metadaten')
  const page = parse(header[1])
  for (const prop of Object.keys(page))
    assert(permittedMetadata.has(prop), file + ': unbekanntes Feld ' + prop)
  assert.match(page.id, key)
  assert(
    page.id.length <= 120 && !Object.hasOwn(Object.prototype, page.id) && page.id !== 'navigation',
    file + ': reservierte Seitenkennung',
  )
  assert(page.title?.trim() && !/[\n\r"/<>\\{}]/.test(page.title), 'Ungültiger Titel in ' + file)
  assert.match(page.path, pathPattern)
  if (page.editorial !== undefined) {
    const e = page.editorial
    assert(
      e &&
        typeof e.status === 'string' &&
        (!('approval' in e) || /^[a-zA-Z0-9_-]{1,100}$/.test(e.approval)) &&
        Object.keys(e).every((k) => ['status', 'approval'].includes(k)),
      file + ': ungültiger Redaktionskopf',
    )
  }
  if (page.navigation !== undefined)
    assert(page.navigation === 'contextual' && page.role === 'page' && page.type === 'foundation', file + ': Navigation')
  assert(Number.isFinite(page.order), file + ': Reihenfolge fehlt')
  assert(
    !page.authoringSkillMode || ['inherit', 'override', 'detached'].includes(page.authoringSkillMode),
    file + ': Skill-Modus',
  )
  if (page.authoringSkillMode === 'override') assert(page.authoringSkill, file + ': Skill fehlt')
  for (const link of page.sources ?? []) assert(/^https?:\/\//.test(link.url), file + ': ungültige Quelle')
  assert(['home', 'chapter', 'subchapter', 'page'].includes(page.role), file + ': unbekannte Seitenrolle')
  assert.equal(page.type === 'component', !!page.component, file + ': Komponentenbindung')
  if (page.component) assert.match(page.component, key)
  const canonical = sectionsFor(page.type).map((s) => s.key)
  assert(canonical.length, file + ': unbekannter Seitentyp ' + page.type)
  let previous = -1
  const body = source.slice(header[0].length).trim()
  // These templates derive the entire catalogue from children, even before
  // the first entry is added. Do not require placeholder copy.
  const catalogue = page.role === 'chapter' && ['component', 'pattern'].includes(page.chapterRole)

  assert(
    (body || isFoundationOverview(page) || catalogue) && !/<!--\s*(block|section|text)\b/.test(body.replace(marker, '')),
    file + ': fehlender Text oder ungültige Markierung',
  )
  const parts = body.split(marker)
  const sections = []
  const seen = new Set()
  function push(section) {
    const { data, name, text } = section
    const heading = text?.match(/^## (.+)$/m)?.[1]
    const title = data?.title || heading
    if (title) {
      const id = anchor(title)
      if (!sections.some((s) => s.anchor === id)) section.anchor = id
    }
    if (name) {
      assert(
        name !== 'intro' && name.length <= 120 && !Object.hasOwn(Object.prototype, name),
        file + ': reservierte Abschnittskennung ' + name,
      )
      assert(!seen.has(name), file + ': doppelte Kennung ' + name)
      seen.add(name)
    }
    sections.push(section)
  }
  if (parts[0].trim()) push({ text: parts[0].trim() })
  for (let i = 1; i < parts.length; i += 3) {
    const [kind, name, raw] = parts.slice(i, i + 3)
    const text = raw.trim()
    if (kind === 'block') {
      assert(Object.hasOwn(blocks, name), file + ': Daten fehlen für ' + name)
      assert(knownBlocks.has(blocks[name]?.type), file + ': unbekannter Block ' + name)
      if (blocks[name].type === 'typeSpecimen') validateTypeSpecimen(blocks[name], file)
      if (blocks[name].type === 'themeComparison') {
        const issue = themeIssue(blocks[name])
        assert(!issue, file + ': ' + issue)
      }
      push({ name, data: blocks[name] })
      assert(!text, file + ' · Text nach einem Block benötigt eine eigene Markierung.')
    } else {
      if (kind === 'section') {
        const current = canonical.indexOf(name)
        assert(current > previous, file + ': ungültige Abschnittsfolge bei ' + name)
        previous = current
      }
      assert(text, file + ': leerer Abschnitt ' + name)
      push({ name, text })
    }
  }
  for (const name of Object.keys(blocks)) {
    assert(
      sections.some((s) => s.name === name && s.data),
      file + ': ungenutzte Daten ' + name,
    )
  }
  const images = pictures(file, sections)
  return { ...page, file, sections, ...(images.length ? { images } : {}) }
}

export function readHandbook(dir = join(system, 'content'), options = {}) {
  const files = new Map()
  for (const file of readdirSync(dir, { recursive: true })) {
    if (/\.(md|yaml)$/.test(file) || picturePath.test(file)) files.set(file, readFileSync(join(dir, file)))
  }
  return parseHandbook(files, options)
}

export function parseHandbook(input, { systemId, privateView = false } = {}) {
  const text = (key) => {
    assert(input.has(key), 'Datei fehlt · ' + key)
    const value = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(input.get(key))
    assert(
      !/^(?:<{7}|>{7}|={7}|\|{7})(?:\s|$)/m.test(value) && !value.includes('\0'),
      key + ' · Offener Dateikonflikt. Bitte die Arbeitskopie extern klären.',
    )
    return value
  }
  const {
    categories = [],
    aliases = {},
    guidance = [],
    nextSteps = {},
    version = 1,
  } = parse(text('navigation.yaml'))
  assert.equal(version, 1, 'Unbekannte Formatversion der Navigation')
  for (const item of guidance) assert(/^https?:\/\/|^\/handbuch\//.test(item.url), 'Ungültiger Leitfaden')
  const sources = [...input.keys()]
  for (const file of sources.filter((f) => picturePath.test(f))) imageType(file, input.get(file))
  const files = sources.filter((f) => f.endsWith('.md') && f !== 'MIGRATION.md')
  for (const f of sources.filter((f) => f.endsWith('.yaml') && f !== 'navigation.yaml')) {
    assert(files.includes(f.replace(/\.yaml$/, '.md')), 'Verwaiste Blockdaten ' + f)
  }
  const pages = files.sort().map((file) => {
    const companion = file.replace(/\.md$/, '.yaml')
    const page = parsePage(text(file), input.has(companion) ? parse(text(companion)) : {}, file)
    if (!privateView && page.editorial) {
      assert(
        page.editorial.status === 'checked' && page.editorial.approval,
        file + ': Entwurf ausserhalb des privaten Arbeitsbereichs',
      )
      delete page.editorial
    }
    for (const image of page.images ?? [])
      assert(input.has(image.path), file + ': fehlendes Bild ' + image.path)
    return page
  })
  const byId = new Map(pages.map((p) => [p.id, p]))
  const byFile = new Map(pages.map((p) => [p.file, p]))
  assert.equal(byId.size, pages.length, 'Doppelte Kennung')
  assert.equal(pages.filter((p) => p.role === 'home').length, 1)
  const home = pages.find((p) => p.role === 'home')
  const id = systemId ?? home.path.split('/')[2]
  const prefix = '/systems/' + id
  assert.equal(home.path, prefix, 'Falsche Systemzuordnung')
  assert(!home.parent, 'Systemstart hat eine Elternseite')
  const chapters = pages.filter((p) => p.role === 'chapter')
  assert.deepEqual(
    chapters.map((p) => p.chapterRole).sort(),
    [...chapterRoles].sort(),
    'Kapitelrollen unvollständig oder doppelt',
  )
  const targets = new Map()
  const bindings = pages.map((p) => ({ ...p, pageType: p.type }))
  for (const p of pages) {
    assert(p === home || p.path.startsWith(prefix + '/'), p.file + ': fremdes System')
    const parent = byId.get(p.parent)
    if (p.role === 'home') assert(p.type === 'overview', 'Der Systemstart benötigt eine Übersicht.')
    if (p.role === 'chapter') assert(parent === home, p.file + ': Kapitel muss unter dem Systemstart liegen')
    if (p.role === 'subchapter')
      assert(
        parent?.role === 'chapter' && p.chapterRole === 'layout' && p.chapterRole === parent.chapterRole,
        p.file + ': ungültiges Unterkapitel',
      )
    if (p.role === 'page')
      assert(['chapter', 'subchapter'].includes(parent?.role), p.file + ': ungültige Elternseite')
    if (!privateView) {
      const issue = overviewBindingIssue(p)
      if (issue && (p.presentation != null || !isFoundationOverview(p))) assert.fail(p.file + ' · ' + issue)
      if (issue) console.warn(p.file + ' · ' + issue + ' Die Leseansicht verwendet die Standardvorlage.')
    }
    if (isFoundationOverview(p)) {
      const issue = foundationCardIssue(p)
      if (issue) assert.fail(p.file + ' · ' + issue)
    }
    const trail = [p]
    while (trail[0].parent) {
      const parent = byId.get(trail[0].parent)
      assert(parent && !trail.includes(parent), 'Ungültige Hierarchie bei ' + p.file)
      trail.unshift(parent)
    }
    assert.equal(trail[0].role, 'home')
    const binding = resolvePageAuthoringSkill({ ...p, pageType: p.type }, bindings)
    assert(
      p.skill === binding.skill && p.skillSource === binding.source,
      p.file + ': veraltete Skill-Zuordnung',
    )
    const names = trail.slice(1).map((p) => p.title)
    if (p.role === 'home') names.push('Handbuch', 'Start')
    if (['chapter', 'subchapter'].includes(p.role)) names.push('Übersicht')
    p.systemId = id
    p.storyTitle = names.join('/')
    p.docsId = toId(p.storyTitle, 'Handbuch')
    assert(!targets.has(p.path), 'Doppeltes Ziel ' + p.path)
    targets.set(p.path, p.docsId)
    if (p.catalogue) assert(categories.some((c) => c.key === p.catalogue.category))
    if (p.component) {
      p.task = nextSteps[p.component] ?? nextSteps.default
      assert(!p.task || (p.task.label && byId.has(p.task.page)), p.id + ': ungültige Weiterführung')
    }
    p.links = {}
    if (p.role === 'chapter' && p.chapterRole === 'pattern') {
      for (const pattern of p.searchMetadata?.patterns ?? []) {
        for (const { target, section } of pattern.relations ?? []) {
          const destination = byId.get(target)
          assert(
            destination &&
              (!section || destination.sections.some((s) => [s.name, s.anchor].includes(section))),
            p.file + ' · Unbekanntes Regelziel im Ablauf ' + pattern.patternId + ' · ' + target,
          )
        }
      }
    }
    for (const { text, data } of p.sections) {
      if (data?.pageSlug && !(privateView && isFoundationOverview(p) && data.type === 'presentationCard'))
        assert(byId.has(data.pageSlug), p.file + ': ungültige Karte ' + data.pageSlug)
      for (const [, href] of (text ?? '').matchAll(/(?<!!)\[[^\]\n]*\]\(([^)]+)\)/g)) {
        if (/^https?:\/\//.test(href) || href.startsWith('/handbuch/') || href.startsWith('/handbook/icons/')) continue
        const [path, fragment] = href.split('#')
        const target = path ? byFile.get(posix.join(posix.dirname(p.file), path)) : p
        assert(target, p.file + ': unbekannter Link ' + href)
        if (fragment)
          assert(
            target.sections.some((s) => [s.anchor, s.name].includes(fragment)),
            p.file + ': fehlender Abschnitt ' + href,
          )
        p.links[href] = { page: target.id, fragment }
      }
    }
  }
  for (const p of pages.filter((p) => p.navigation === 'contextual')) {
    assert(pages.some((other) => other.parent === p.parent && !other.navigation &&
      Object.values(other.links).some((link) => link.page === p.id)), p.file + ': Verweis von einer Themenseite fehlt')
  }
  assert.equal(new Set(targets.values()).size, pages.length, 'Kollision der Storybook-IDs')
  for (const [path, target] of Object.entries(aliases)) {
    assert(pathPattern.test(path) && path.startsWith(prefix + '/'), 'Fremde Weiterleitung')
    assert(targets.has(target), 'Kein Ziel für ' + path + ' → ' + target)
    assert(!targets.has(path) || targets.get(path) === targets.get(target))
    targets.set(path, targets.get(target))
  }
  const patterns = chapters.find(p => p.chapterRole === "pattern")
  patterns.patternIndex = patternIndex(patterns, byId)
  return { pages, targets, categories, guidance }
}
