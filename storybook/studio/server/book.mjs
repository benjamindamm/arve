import { stringify } from 'yaml'
import { isDeepStrictEqual } from 'node:util'
import { parseHandbook, chapterRoles } from '../../scripts/content.mjs'
import { bindStory, navigation, exampleKey, contractKey, templates } from '../../scripts/view-model.mjs'
import { validateSize, check, digest, hash, revision, safeKey, StudioError } from './files.mjs'
import { resolvePageAuthoringSkill } from '../../../src/docs/authoring-skill-binding.ts'
import { setEditorial } from './merge.mjs'

const chapterNames = ['Grundlagen', 'Layouts', 'Patterns', 'Leitfäden', 'Komponenten']
export function scaffold(id, title, profile = 'empty') {
  safeKey(id)
  check(/^[a-z][a-z0-9-]{1,48}$/.test(id), 'Systemkennung muss mit einem Buchstaben beginnen.')
  check(['empty', 'starter'].includes(profile), 'Unbekanntes Profil.')
  const files = new Map([['navigation.yaml', Buffer.from('version: 1\ncategories: []\naliases: {}\n')]])
  function page(file, metadata, body) {
    const binding = resolvePageAuthoringSkill({ ...metadata, pageType: metadata.type }, [])
    const head = {
      ...metadata,
      authoringSkillMode: 'inherit',
      skill: binding.skill,
      skillSource: binding.source,
    }
    files.set(file, Buffer.from('---\n' + stringify(head) + '---\n\n' + body + '\n'))
  }
  page(
    'index.md',
    { id: id + '-home', title, type: 'overview', role: 'home', order: 0, path: '/systems/' + id },
    'Wähle ein Kapitel.',
  )
  chapterRoles.forEach((role, i) => {
    const key = id + '-' + role
    page(
      role + '/index.md',
      {
        id: key,
        title: chapterNames[i],
        type: 'overview',
        role: 'chapter',
        parent: id + '-home',
        chapterRole: role,
        order: (i + 1) * 10,
        path: '/systems/' + id + '/' + role,
      },
      'Für dieses Kapitel liegen noch keine Beiträge vor.',
    )
    if (profile === 'starter') {
      page(
        role + '/start.md',
        {
          id: key + '-start',
          title: 'Erste Schritte',
          type: role,
          role: 'page',
          parent: key,
          order: 10,
          ...(role === 'component' ? { component: 'start' } : {}),
          path: '/systems/' + id + '/' + role + '/start',
        },
        '<!-- section: notes -->\n\n## Offene Fragen\n\nWelche Aufgabe unterstützt diese Seite?',
      )
    }
  })
  return files
}

function bind(page, library) {
  const issues = []
  if (page.presentation && !templates.includes(page.presentation.key + '@' + page.presentation.version))
    issues.push('Die gewählte Darstellung fehlt.')
  if (page.editorial && !['checked', 'draft', 'review', 'clarify'].includes(page.editorial.status))
    issues.push('Unbekannter Redaktionsstatus.')
  for (const { data } of page.sections) {
    if (!data) continue
    if (data.type === 'story') {
      delete data.url
      try {
        bindStory(data, library)
      } catch {
        issues.push('Story oder Parameter nicht verfügbar · ' + data.storyId)
      }
    }
    if (['extensionExample', 'externalEmbed'].includes(data.type)) {
      // Bind exclusively to a reviewed manifest. Never execute a branch-supplied URL.
      const binding = library?.examples?.[exampleKey(data)]
      delete data.asset
      delete data.story
      if (binding) {
        if (!isDeepStrictEqual(binding.props ?? {}, data.props ?? {}))
          issues.push('Unbestätigte Beispieleigenschaften · ' + (data.alternativeTitle || data.entryId))
        else Object.assign(data, { asset: binding.asset, story: binding.story })
      } else issues.push('Beispiel fehlt · ' + (data.alternativeTitle || data.entryId || 'Einbettung'))
      if (binding?.story && !library.stories.some((s) => s.id === binding.story))
        issues.push('Story fehlt · ' + binding.story)
    }
  }
  if (page.contract) {
    page.evidence = library?.contracts?.[contractKey(page.contract)]
    if (!page.evidence) issues.push('Verknüpfter Contract ist nicht verfügbar.')
  }
  return issues
}
export function createBook(files, system) {
  validateSize(files)
  let handbook
  try {
    handbook = parseHandbook(files, { systemId: system.id, privateView: true })
  } catch (e) {
    const message = String(e.message).split('\n')[0].slice(0, 240)
    throw new StudioError('Handbuch prüfen · ' + message)
  }
  const model = navigation(handbook)
  const byId = new Map(handbook.pages.map((p) => [p.id, p]))
  const fingerprints = new Map(),
    issues = new Map()
  const renderVersion = system.renderer ?? '1'
  for (const p of handbook.pages) {
    const missing = bind(p, system.library)
    if (missing.length) issues.set(p.id, missing)
    const { editorial, ...rendered } = p
    const dependencies = new Set(
      [
        p.parent,
        p.task?.page,
        ...Object.values(p.links).map((l) => l.page),
        ...p.sections.map((s) => s.data?.pageSlug),
      ].filter(Boolean),
    )
    const related = model.nav.filter((item) => dependencies.has(item.id) || item.parent === p.id)
    const examples =
      p.contract ||
      p.sections.some((s) => ['extensionExample', 'externalEmbed', 'story'].includes(s.data?.type))
    const binary = (p.images ?? []).map((img) => hash(files.get(img.path)))
    const raw = files.get(p.file)
    const withoutStatus = setEditorial(raw, null)
    fingerprints.set(
      p.id,
      digest([
        hash(editorial ? withoutStatus : raw),
        hash(files.get(p.file.replace(/\.md$/, '.yaml')) ?? ''),
        rendered,
        related,
        binary,
        renderVersion,
        p.role === 'home' ? hash(files.get('navigation.yaml')) : undefined,
        p.chapterRole === 'component' ? model.categories : undefined,
        examples ? [system.library?.ref, system.library?.version, system.library?.stamp] : undefined,
        missing,
      ]),
    )
  }
  return { ...handbook, model, byId, fingerprints, issues, files, stamp: revision(files) }
}

export function changedPages(before, after) {
  const keys = new Set([...before.byId.keys(), ...after.byId.keys()])
  return [...keys].filter(
    (page) =>
      before.fingerprints.get(page) !== after.fingerprints.get(page) ||
      JSON.stringify(before.byId.get(page)?.editorial) !== JSON.stringify(after.byId.get(page)?.editorial),
  )
}
export function pageProof(book, page, previous) {
  return book.fingerprints.get(page) ?? digest(['removed', previous?.fingerprints.get(page)])
}
export function validApproval(record, system, page, fingerprint, key) {
  return Boolean(
    record &&
    record.role === 'publisher' &&
    record.user &&
    record.id === key &&
    record.project === system.project &&
    record.system === system.id &&
    record.page === page &&
    record.fingerprint === fingerprint,
  )
}
export function stateOf(book, page, system, proofs) {
  const e = book.byId.get(page)?.editorial
  if (!e) return 'unassigned'
  if (e.status === 'checked')
    return validApproval(proofs[e.approval], system, page, book.fingerprints.get(page), e.approval)
      ? 'checked'
      : 'clarify'
  return ['draft', 'review', 'clarify'].includes(e.status) ? e.status : 'clarify'
}
