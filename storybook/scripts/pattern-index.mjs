import { normal, searchTerms, sectionTerms } from './search-terms.mjs'

// One decision can lead to a section on another page. Observations always
// stay attached to their evidence, even when they reference several rules.
export function patternIndex(page, pages) {
  const metadata = page.searchMetadata
  const { items = {}, categories = {} } = metadata?.catalogue ?? {}
  const records = new Map()
  function add(key, source, fallback) {
    const spec = items[key] ?? {}
    const data = source?.data
    const observed = data?.type === 'workflowStudy'
    const target = pages.get(observed ? page.id : (spec.target ?? data?.pageSlug ?? fallback?.id))
    const section = observed ? key : spec.section
    const part = target?.sections.find((s) => section && [s.name, s.anchor].includes(section))
    if (!target || (section && !part) || records.has(key))
      throw Error(page.file + ' · Ungültiges Katalogziel ' + key)
    const category =
      spec.category || data?.caption?.match(/^Kategorie: ([^·]+)/)?.[1].trim() || 'Weitere Themen'
    if (Object.keys(categories).length && spec.category && !Object.hasOwn(categories, category))
      throw Error(page.file + ' · Unbekannte Kategorie ' + category)
    records.set(key, {
      key,
      category,
      context: spec.context,
      situation: spec.situation,
      kind: observed ? 'observation' : 'guide',
      title: spec.title || data?.title || target.title,
      summary: spec.question || data?.summary || target.summary,
      aliases: [
        ...new Set(
          [
            ...(spec.aliases ?? []),
            ...sectionTerms(metadata, key),
            ...sectionTerms(target.searchMetadata, section),
            data?.title,
          ].filter(Boolean),
        ),
      ],
      target: target.id,
      section,
      anchor: source?.anchor,
      relations: metadata?.patterns?.find((p) => p.patternId === key)?.relations,
      text: observed
        ? data.steps.flatMap((s) => [s.title, s.description, s.next]).join(' ')
        : [target.title, data?.summary, part?.text?.replace(/\]\([^)]+\)/g, ']')].filter(Boolean).join(' '),
    })
  }
  for (const s of page.sections)
    if (['presentationCard', 'workflowStudy'].includes(s.data?.type)) add(s.name, s)
  for (const [key, spec] of Object.entries(items)) if (!records.has(key) && spec.target) add(key)
  const covered = new Set([...records.values()].map((r) => r.target))
  for (const child of pages.values())
    if (child.parent === page.id && !covered.has(child.id)) add(child.id, null, child)
  for (const key of Object.keys(items))
    if (!records.has(key)) throw Error(page.file + ' · Fehlender Katalogeintrag ' + key)
  return { categories, records: [...records.values()] }
}

export function searchPatterns(records, query, filters = {}) {
  const q = normal(query)
  const words = searchTerms(q)
  const hits = []
  for (const record of records) {
    if (Object.entries(filters).some(([key, values]) => values.length && !values.includes(record[key])))
      continue
    let rank = 0
    if (q) {
      const title = normal(record.title)
      const aliases = record.aliases.map(normal)
      const tags = normal([record.category, record.context, record.situation].join(' '))
      const summary = normal(record.summary)
      const body = normal(record.text)
      const exact = [title, normal(record.key), ...aliases].includes(q)
      const scores = words.map((w) =>
        title.includes(w)
          ? 12
          : tags.includes(w)
            ? 8
            : aliases.some(
                  (a) =>
                    a.includes(w) && (!a.includes(' ') || searchTerms(a).every((t) => words.includes(t))),
                )
              ? 6
              : summary.includes(w)
                ? 4
                : body.includes(w)
                  ? 1
                  : 0,
      )
      if (!exact && (!words.length || scores.includes(0))) continue
      rank = (exact ? 200 : 0) + (title.startsWith(q) ? 15 : 0) + scores.reduce((n, s) => n + s, 0)
    }
    hits.push({ record, rank })
  }
  return hits.sort(
    (a, b) =>
      b.rank - a.rank ||
      a.record.kind.localeCompare(b.record.kind) ||
      a.record.title.localeCompare(b.record.title, 'de'),
  )
}
