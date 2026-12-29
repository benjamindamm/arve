// Local read-only lookup. A matching entry is evidence, never proof of team approval.
import { createHash } from 'node:crypto'
import { readHandbook } from './content.mjs'
import { searchPatterns } from './pattern-index.mjs'

const [query, directory] = process.argv.slice(2)
if (query === undefined) throw Error('Aufruf: node scripts/patterns.mjs "Suchbegriff" [Inhaltsordner]')
const { pages } = readHandbook(directory)
const chapter = pages.find((p) => p.patternIndex)
const byId = new Map(pages.map((p) => [p.id, p]))
function source(id, section) {
  const page = byId.get(id)
  const part = section && page.sections.find((s) => [s.anchor, s.name].includes(section))
  return {
    id,
    file: page.file,
    section,
    ...(part?.data ? { blocks: page.file.replace(/\.md$/, '.yaml') } : {}),
    fingerprint: createHash('sha256')
      .update(JSON.stringify(part || page.sections))
      .digest('hex'),
  }
}
const hits = searchPatterns(chapter.patternIndex.records, query)
console.log(
  JSON.stringify(
    {
      system: chapter.systemId,
      catalogue: source(chapter.id),
      approval: 'unverified',
      hits: hits.map(({ record }) => ({
        key: record.key,
        kind: record.kind,
        title: record.title,
        summary: record.summary,
        category: record.category,
        situation: record.situation,
        context: record.context,
        source: source(record.target, record.section),
        related: record.relations?.map((r) => ({ why: r.why, source: source(r.target, r.section) })),
      })),
    },
    null,
    2,
  ),
)
