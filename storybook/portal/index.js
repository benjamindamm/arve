import { findSections, normal as normalize } from './search.js'

class IndexError extends Error {}

export async function loadSystem([ref, config], metadata) {
  try {
    const response = await fetch(config.url + '/index.json', { signal: AbortSignal.timeout(8000) })
    if (response.status === 401 || response.status === 403)
      throw new IndexError('Anmeldung oder Berechtigung erforderlich.')
    if (response.status === 404) throw new IndexError('Storybook-Index fehlt (404).')
    if (!response.ok) throw new IndexError('Der Server meldet HTTP ' + response.status + '.')
    return systemFromIndex(ref, config, await response.json(), metadata)
  } catch (error) {
    // Only display our own diagnostics, never the response body of a remote server.
    let reason = 'Netzwerk und Zugriffsrechte prüfen.'
    if (error instanceof IndexError) reason = error.message
    else if (error instanceof SyntaxError) reason = 'Die Antwort enthält keinen gültigen Storybook-Index.'
    else if (error.name === 'TimeoutError') reason = 'Der Server antwortet zu langsam.'
    return { ref, problem: config.title + ' ist nicht erreichbar. ' + reason }
  }
}

export function systemFromIndex(ref, { title, url, start }, index, metadata) {
  const entries = index?.entries
  if (!entries || typeof entries !== 'object' || Array.isArray(entries))
    throw new IndexError('Der Storybook-Index ist ungültig.')
  const root = { children: new Map(), entries: [] }
  const items = []
  for (const [id, entry] of Object.entries(entries)) {
    if (!['story', 'docs'].includes(entry?.type)) continue
    const story = entry.type === 'story'
    if (
      !/^[\p{L}\p{N}_-]+$/u.test(id) ||
      entry.id !== id ||
      typeof entry.title !== 'string' ||
      !entry.title.trim() ||
      (story && (typeof entry.name !== 'string' || !entry.name.trim()))
    )
      throw new IndexError('Ein Storybook-Eintrag ist ungültig.')
    const parts = entry.title
      .split('/')
      .map((part) => part.trim())
      .filter(Boolean)
    if (!parts.length) throw new IndexError('Ein Storybook-Eintrag hat keinen Titel.')
    let node = root
    for (const part of parts) {
      if (!node.children.has(part)) node.children.set(part, { name: part, children: new Map(), entries: [] })
      node = node.children.get(part)
    }
    // Attached MDX and Autodocs can have the very same title but distinct names.
    const extraDoc = !story && node.entries.some((item) => !item.story)
    const docName = !story && typeof entry.name === 'string' ? entry.name.trim() : ''
    const content = metadata?.[entry.id]
    const label = story
      ? entry.name
      : extraDoc
        ? docName || id
        : content?.overview
          ? content.title
          : parts.at(-1)
    const path = '/' + entry.type + '/' + ref + '_' + entry.id
    const { summary, keywords, title: heading } = content || {}
    const item = {
      summary,
      content,
      ref,
      system: title,
      id: entry.id,
      viewMode: entry.type,
      parts,
      label,
      path,
      story,
      extraDoc,
      name: normalize(label),
      trail: normalize([title, ...parts].join(' ')),
      terms: normalize([heading, summary, keywords, content ? '' : docName].join(' ')),
    }
    node.entries.push(item)
    items.push(item)
  }
  if (!items.length) throw new IndexError('Der Index enthält keine Seiten oder Stories.')
  // Keep the tree in Storybook order. All portal entry points use the first item.
  const home = start ? items.findIndex((item) => !item.story && item.id === start) : 0
  if (home > 0) items.unshift(...items.splice(home, 1))
  const problem = home < 0 ? title + ' öffnet den ersten Eintrag. Die konfigurierte Startseite fehlt.' : null
  return { ref, title, url, root, items, problem }
}

// Older documents omit ref. Never infer it from a shared origin and local Docs ID.
export function documentItem(systems, origin, data, activeRef) {
  const ref = data.ref ?? activeRef
  const system = systems.find((s) => s.ref === ref && new URL(s.url).origin === origin)
  return system?.items.find((item) => !item.story && item.id === data.id)
}

// A reference may itself be named "manual". The special scope cannot be a reference ID.
export const manualScope = '@manual'
export const scope = (item) => item.ref ?? manualScope

export function search(items, query, { system = '', chapter = '', type = '' } = {}) {
  items = items.filter(
    (i) =>
      (!system || scope(i) === system) &&
      (!chapter || i.parts[0] === chapter) &&
      (!type || (i.content?.type ?? i.viewMode) === type || (type === 'overview' && i.content?.overview)),
  )
  const text = normalize(query)
  if (!text) return system || chapter || type ? items : items.filter((i) => !i.story).slice(0, 8)
  const words = text.split(' ').map((word) => (word === 'schaltflache' ? 'button' : word))
  const score = (item) =>
    words.reduce(
      (sum, word) =>
        sum +
        (item.name.includes(word)
          ? 10
          : item.trail.includes(word)
            ? 4
            : item.terms.includes(word)
              ? 1
              : -Infinity),
      0,
    ) +
    (item.name === text ? 100 : item.name.startsWith(text) ? 20 : 0) +
    (item.story ? 0 : 2)
  const sections = findSections(
    items.flatMap((i) => (i.content ? [i.content] : [])),
    query,
  )
  const results = new Map(sections.map((hit) => [hit.system + '/' + hit.id, hit]))
  // Redirect catalogue decisions only within the selected system and filter scope.
  for (const hit of sections) {
    if (!hit.destination) continue
    const key = hit.system + '/' + hit.destination.id
    const target = items.find(i => i.ref === hit.system && i.content?.id === hit.destination.id)
    if (!target || results.get(key)?.rank >= hit.rank) continue
    results.delete(hit.system + '/' + hit.id)
    results.set(key, { ...hit, section: hit.destination.section })
  }
  return items
    .map((item) => {
      // Former guide titles still identify a specific section after consolidation.
      const alias = item.viewMode === 'manual' && item.aliases?.find(a => normalize(a.title) === text)
      if (alias) return {
        item: { ...item, heading: alias.title, manualAnchor: alias.anchor },
        rank: 100,
      }
      const hit = item.content && results.get(item.ref + '/' + item.content.id)
      const direct = score(item)
      return hit
        ? {
            item: {
              ...item,
              section: hit.section,
              heading: hit.heading,
              snippet: hit.snippet,
              partial: hit.partial && direct <= 0,
            },
            rank: Math.max(direct, hit.rank),
          }
        : { item, rank: direct }
    })
    .filter((x) => x.rank > 0)
    .sort(
      (a, b) =>
        Number(!!a.item.partial) - Number(!!b.item.partial) ||
        b.rank - a.rank ||
        a.item.label.localeCompare(b.item.label, 'de'),
    )
    .map((x) => x.item)
}

// Keep the chapter order of the Markdown source, while retaining the index
// order for plain stories and libraries without handbook metadata.
export function overviewItem(node) {
  return [...node.children.values()].flatMap((child) => child.entries).find((item) => item.content?.overview)
}

// A chapter's overview represents it in its parent. Other pages list their siblings.
export function quickLinks(system, selected) {
  const { root, items } = system
  const home = items[0]
  const group = selected.parts.slice(0, -1)
  const overview = (node) =>
    overviewItem(node) ?? node.children.get('Übersicht')?.entries.find((i) => !i.story)
  const target = (node) =>
    overview(node) ||
    node.entries.find((i) => !i.story) ||
    node.entries[0] ||
    [...node.children.values()].map(target).find(Boolean)
  const links = (node) => {
    const rows = [...node.children.values()].map((child) => ({ label: child.name, item: target(child) }))
    if (rows.every((row) => Number.isFinite(row.item.content?.order)))
      rows.sort((a, b) => a.item.content.order - b.item.content.order || a.label.localeCompare(b.label, 'de'))
    return rows
  }
  const parent = group.reduce((node, name) => node.children.get(name), root)
  const leaf = parent.children.get(selected.parts.at(-1))
  if (selected === home && !home.story && leaf.entries.length === 1)
    return links(root).filter((x) => x.item !== home)
  const siblings = links(parent).filter((x) =>
    x.item !== overview(parent) && (x.item === selected || x.item.content?.navigation !== 'contextual'))
  // Arrange only complete component directories. Expand the active stories
  // afterwards so each stays immediately below its own documentation.
  if (siblings.every(({item}) => item.content?.type === 'component'))
    siblings.sort((a,b) => a.label.localeCompare(b.label, 'de', { numeric: true, sensitivity: 'base' }))
  const directParent =
    selected.content?.parent && items.find((item) => item.content?.id === selected.content.parent)
  const back = directParent || (overview(parent) === selected || !overview(parent) ? home : overview(parent))
  const entries = siblings.flatMap((link) =>
    link.item.parts.join('/') === selected.parts.join('/')
      ? [
          link,
          ...leaf.entries
            .filter((i) => i !== link.item)
            .map((item) => ({ item, label: item.label, variant: item.story })),
        ]
      : [link],
  )
  if (back !== selected && !entries.some(({ item }) => item === back))
    entries.unshift({
      item: back,
      label: back === home ? 'Handbuchübersicht' : (back.content?.title ?? group.at(-1)),
      back: true,
    })
  return entries
}

export function manualEntries(pages, guide = pages[0].title) {
  const byFile = new Map(pages.map((page) => [page.file, page]))
  return pages.map((page) => {
    const title = page.parentFile ? page.title : guide
    const parts = [title]
    let parent = byFile.get(page.parentFile)
    while (parent?.parentFile) {
      parts.unshift(parent.title)
      parent = byFile.get(parent.parentFile)
    }
    const text = page.body.replace(/\]\([^)]+\)/g, ']').replace(/```arve-demo[\s\S]*?```/g, '')
    return {
      ...page,
      title,
      label: title,
      system: guide,
      parts,
      viewMode: 'manual',
      name: normalize(title),
      trail: normalize([guide, ...parts].join(' ')),
      terms: normalize([page.summary, page.keywords, ...(page.aliases ?? []).map(a => a.title), text].join(' ')),
    }
  })
}
