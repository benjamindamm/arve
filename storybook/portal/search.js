export const normal = (value) =>
  String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('ß', 'ss')
    .replace(/[^\p{L}\d]+/gu, ' ')
    .trim()
const stop = new Set(
  'wie ich was wer wo wann eine ein einen einer einem der die das dem den von welche welchen welcher brauche brauchen finde zeige zu und ist kann man soll muss ich mit auf im an fur zum am womit aus mir meine'.split(
    ' ',
  ),
)
const synonym = new Map([
  ['schaltflache', 'button'],
  ['knopf', 'button'],
  ['schriftgrosse', 'typografie'],
  ['schriftart', 'typografie'],
  ['schriftgrossen', 'typografie'],
  ['symbol', 'icon'],
  ['losche', 'loschen'],
  ['suche', 'suchen'],
])
function stem(word) {
  const value = synonym.get(word) ?? word
  return value.length >= 6 ? value.replace(/(?:ieren|iere|en|er|e|n|s)$/, '') : value
}
function clean(text = '') {
  return text
    .replace(/!?(?:\[([^\]]+)\])\([^)]*\)/g, '$1')
    .replace(/[#*_\x60]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}
export function searchPage(page, system) {
  return {
    id: page.id,
    title: page.title,
    system,
    type: page.type,
    chapter: page.storyTitle?.split('/')[0] ?? page.chapter,
    summary: page.summary,
    keywords: [
      page.catalogue?.keywords ?? page.keywords,
      page.component,
      JSON.stringify(page.searchMetadata ?? {}),
      page.task?.label,
    ]
      .filter(Boolean)
      .join(' '),
    sections: page.sections
      .filter((s) => s.text || s.data?.title || s.data?.alternativeTitle)
      .map((s) => ({
        name: s.name ?? s.anchor,
        heading: s.text?.match(/^## (.+)$/m)?.[1] ?? s.data?.title ?? s.data?.alternativeTitle,
        text: clean(
          s.text ??
            [s.data?.title, s.data?.summary, s.data?.description, s.data?.alternativeText]
              .filter(Boolean)
              .join(' '),
        ),
      })),
  }
}
export function findSections(pages, query, { system = '', type = '', chapter = '' } = {}) {
  const q = normal(query)
  const words = [
    ...new Set(
      q
        .split(' ')
        .filter((w) => w && !stop.has(w))
        .map(stem),
    ),
  ]
  const hits = []
  for (const page of pages) {
    if (
      (system && page.system !== system) ||
      (type && type !== page.type) ||
      (chapter && chapter !== page.chapter)
    )
      continue
    const title = normal(page.title),
      summary = normal(page.summary),
      keywords = normal(page.keywords)
    const head = words.map((w) =>
      title.includes(w) ? 25 : keywords.includes(w) ? 14 : summary.includes(w) ? 9 : 0,
    )
    let best
    for (const section of page.sections.length ? page.sections : [{ text: page.summary ?? '' }]) {
      const h = normal(section.heading)
      const content = normal(section.text)
      const scores = words.map((w, i) => head[i] + (h.includes(w) ? 9 : content.includes(w) ? 3 : 0))
      const matches = scores.filter(Boolean).length
      if (q && !matches && !title.includes(q)) continue
      const rank =
        (title === q ? 100 : title.startsWith(q) ? 22 : 0) + scores.reduce((n, v) => n + v, 0) + matches * 10
      if (best && best.rank >= rank) continue
      const start = Math.max(
        0,
        Math.min(...words.map((w) => content.indexOf(w)).filter((x) => x >= 0), content.length) - 45,
      )
      const offset = words.some((w) => content.includes(w)) ? start : 0
      const snippet =
        (offset ? '… ' : '') +
        section.text.slice(offset, offset + 145) +
        (section.text.length > offset + 145 ? ' …' : '')
      best = {
        id: page.id,
        title: page.title,
        system: page.system,
        chapter: page.chapter,
        type: page.type,
        section: section.name,
        heading: section.heading,
        snippet,
        rank,
      }
    }
    if (best) hits.push(best)
  }
  return hits.sort((a, b) => b.rank - a.rank || a.title.localeCompare(b.title, 'de'))
}
