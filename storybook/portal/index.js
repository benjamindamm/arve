import { findSections, normal as normalize } from './search.js'

export async function loadSystem([ref, { title, url }]) {
  const response = await fetch(url + '/index.json', { signal: AbortSignal.timeout(8000) })
  if (!response.ok) throw Error(title)
  const { entries } = await response.json()
  const root = { children: new Map(), entries: [] }
  const items = []
  for (const entry of Object.values(entries)) {
    if (!['story', 'docs'].includes(entry.type)) continue
    const parts = entry.title.split('/')
    let node = root
    for (const part of parts) {
      if (!node.children.has(part)) node.children.set(part, { name: part, children: new Map(), entries: [] })
      node = node.children.get(part)
    }
    const story = entry.type === 'story'
    const label = story ? entry.name : parts.at(-1)
    const path = '/' + entry.type + '/' + ref + '_' + entry.id
    const content = __SEARCH__[ref]?.[entry.id]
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
      name: normalize(label),
      trail: normalize([title, ...parts].join(' ')),
      terms: normalize([heading, summary, keywords].join(' ')),
    }
    node.entries.push(item)
    items.push(item)
  }
  if (!items.length) throw Error(title)
  return { ref, title, url, root, items }
}

export function search(items, query, { system = '', chapter = '', type = '' } = {}) {
  items = items.filter(
    (i) =>
      (!system || (i.ref ?? 'manual') === system) &&
      (!chapter || i.parts[0] === chapter) &&
      (!type || (i.content?.type ?? i.viewMode) === type),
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
  return items
    .map((item) => {
      const hit = item.content && results.get(item.ref + '/' + item.content.id)
      return hit
        ? {
            item: { ...item, section: hit.section, heading: hit.heading, snippet: hit.snippet },
            rank: Math.max(score(item), hit.rank),
          }
        : { item, rank: score(item) }
    })
    .filter((x) => x.rank > 0)
    .sort((a, b) => b.rank - a.rank)
    .map((x) => x.item)
}

// A chapter's overview represents it in its parent. Other pages list their siblings.
export function quickLinks(system, selected) {
  const { root, items } = system
  const home = items[0]
  const group = selected.parts.slice(0, -1)
  const overview = (node) => node.children.get('Übersicht')?.entries.find((i) => !i.story)
  const target = (node) =>
    overview(node) ||
    node.entries.find((i) => !i.story) ||
    node.entries[0] ||
    [...node.children.values()].map(target).find(Boolean)
  const links = (node) =>
    [...node.children.values()].map((child) => ({ label: child.name, item: target(child) }))
  if (selected === home && home.viewMode === 'docs') return links(root).filter((x) => x.item !== home)
  const parent = group.reduce((node, name) => node.children.get(name), root)
  const leaf = parent.children.get(selected.parts.at(-1))
  const siblings = links(parent).filter((x) => x.item !== overview(parent))
  const back = overview(parent) === selected || !overview(parent) ? home : overview(parent)
  return [
    ...(back !== selected
      ? [{ item: back, label: back === home ? 'Handbuchübersicht' : group.at(-1), back: true }]
      : []),
    ...siblings.flatMap((link) =>
      link.item.parts.join('/') === selected.parts.join('/')
        ? [
            link,
            ...leaf.entries
              .filter((i) => i !== link.item)
              .map((item) => ({ item, label: item.label, variant: true })),
          ]
        : [link],
    ),
  ]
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
      terms: normalize([page.summary, page.keywords, text].join(' ')),
    }
  })
}
