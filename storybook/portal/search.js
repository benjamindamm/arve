import { searchPatterns } from '../scripts/pattern-index.mjs'
import { normal, searchTerms, sectionTerms } from '../scripts/search-terms.mjs'
import { overviewRole, showsCharts } from '../scripts/overview-templates.mjs'
export { normal }
function clean(text = '') {
  return text
    .replace(/!?(?:\[([^\]]+)\])\([^)]*\)/g, '$1')
    .replace(/[#*_\x60]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function excerpt({ text, heading }, words) {
  const body = text.startsWith(heading + ' ') ? text.slice(heading.length + 1) : text
  if (body.length <= 145) return body
  const value = normal(body)
  const offsets = words.map((word) => value.indexOf(word)).filter((i) => i >= 0)
  const start = offsets.length ? Math.max(0, Math.min(...offsets) - 45) : 0
  const from = start ? body.lastIndexOf(' ', start) + 1 : 0
  const limit = from + 145
  const end = body.length > limit ? body.lastIndexOf(' ', limit) : body.length
  const until = end > from ? end : limit
  return (from ? '… ' : '') + body.slice(from, until).trim() + (until < body.length ? ' …' : '')
}
export function searchPage(page, system, categories = []) {
  const group = page.catalogue && categories.find((c) => c.key === page.catalogue.category)
  return {
    patterns: page.patternIndex?.records,
    id: page.id,
    title: page.title,
    system,
    type: page.type,
    overview: overviewRole(page),
    charts: showsCharts(page) || undefined,
    group: group && { key: group.key, title: group.title, order: categories.indexOf(group) },
    role: page.role,
    order: page.order,
    ...(page.navigation ? { navigation: page.navigation } : {}),
    parent: page.parent,
    chapter: page.storyTitle?.split('/')[0] ?? page.chapter,
    summary: page.summary,
    keywords: [
      page.catalogue?.keywords ?? page.keywords,
      page.component,
      page.searchMetadata?.synonyms?.join(' '),
      page.task?.label,
    ]
      .filter(Boolean)
      .join(' '),
    sections: page.sections
      .filter((s) => s.text || s.data?.title || s.data?.alternativeTitle)
      .map((s) => ({
        name: s.name ?? s.anchor,
        heading: s.text?.match(/^#{2,3} (.+)$/m)?.[1] ?? s.data?.title ?? s.data?.alternativeTitle,
        terms: [
          ...sectionTerms(page.searchMetadata, s.name),
          ...(s.data?.type === 'typeSpecimen' ? [
            ...s.data.families.flatMap(f => [f.name, f.usage, ...f.faces.map(face => face.label)]),
            ...(s.data.scale ?? []).map(r => r.role),
            ...(s.data.reading ? ['Zeilenhöhe', 'Buchstabenabstand', 'Wortabstand'] : []),
            ...(s.data.numbers ? ['Ziffern', 'Tabellenziffern'] : []),
          ].filter(Boolean) : []),
          ...(s.data?.type === 'themeComparison' ? [
            ...s.data.themes.map(t => t.name),
            ...(s.data.toggle ? ['Hover', 'Auswahl', 'ausgewählt', 'gedrückt', 'Tastaturfokus', s.data.toggle] : []),
            ...(s.data.field ? ['Feldgrenze', 'Fokus', 'Fehler'] : []),
            ...Object.values(s.data.messages ?? {}),
          ] : []),
          ...(s.data?.type === 'workflowStudy' ? [s.name, ...s.data.steps.map((step) => step.title)] : []),
        ],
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
  const words = searchTerms(q)
  const hits = []
  for (const page of pages) {
    if (
      (system && page.system !== system) ||
      (type && type !== page.type && !(type === 'overview' && page.overview)) ||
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
    if (q && page.patterns && title !== q) {
      const hit = searchPatterns(page.patterns, query)[0]
      if (hit) {
        const { record, rank } = hit
        best = {
          id: page.id,
          title: page.title,
          system: page.system,
          chapter: page.chapter,
          type: page.type,
          section: record.key,
          heading: record.title,
          snippet: record.summary,
          partial: false,
          rank: rank + 40,
          destination: record.target !== page.id ? { id: record.target, section: record.section } : undefined,
        }
      }
    }
    for (const section of page.sections.length ? page.sections : [{ text: page.summary ?? '' }]) {
      if (q && page.patterns?.some((r) => r.key === section.name)) continue
      const h = normal(section.heading)
      const content = normal(section.text)
      const aliases = (section.terms ?? []).map(normal)
      const scores = words.map(
        (w, i) =>
          head[i] +
          (aliases.some((t) => t.includes(w)) ? 15 : h.includes(w) ? 9 : content.includes(w) ? 3 : 0),
      )
      const matches = scores.filter(Boolean).length
      if (q && !matches && !title.includes(q)) continue
      const rank =
        (title === q ? 100 : title.startsWith(q) ? 22 : 0) +
        (q && aliases.includes(q) ? 30 : 0) +
        (q && keywords.split(' ').includes(q) ? 10 : 0) +
        scores.reduce((n, v) => n + v, 0) +
        matches * 10
      if (best && best.rank >= rank) continue
      best = {
        id: page.id,
        title: page.title,
        system: page.system,
        chapter: page.chapter,
        type: page.type,
        section: title === q ? undefined : section.name,
        heading: title === q ? undefined : section.heading,
        snippet: title === q ? page.summary : excerpt(section, words),
        partial: matches < words.length,
        rank,
      }
    }
    if (best) hits.push(best)
  }
  return hits.sort((a, b) => b.rank - a.rank || a.title.localeCompare(b.title, 'de'))
}
