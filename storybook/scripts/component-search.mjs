import { normal, searchTerms } from './search-terms.mjs'

// Category hints describe a group, not every single item in it.
export function searchComponents(entries, query, synonyms = {}) {
  const q = normal(query)
  if (!q) return entries
  const phrase = normal(Object.hasOwn(synonyms, q) ? synonyms[q] : q)
  const words = searchTerms(phrase)
  const score = (entry) => {
    const title = normal(entry.title)
    const name = normal(entry.component)
    const identifiers = [title, name]
    if (identifiers.includes(phrase)) return 1000
    const keywords = normal(entry.catalogue?.keywords)
    const text = normal([entry.catalogue?.description, entry.summary].join(' '))
    if (!words.length) return title.includes(phrase) ? 1 : 0
    const scores = words.map((word) =>
      identifiers.includes(word)
        ? 50
        : identifiers.some((value) => value.startsWith(word))
          ? 30
          : identifiers.some((value) => value.includes(word))
            ? 20
            : keywords.split(' ').includes(word)
              ? 10
              : keywords.includes(word)
                ? 5
                : text.includes(word)
                  ? 1
                  : 0,
    )
    if (scores.includes(0)) return 0
    return scores.reduce((sum, value) => sum + value, 0) / words.length
  }
  return entries
    .map((entry) => ({ entry, score: score(entry) }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, 'de', { numeric: true }))
    .map((hit) => hit.entry)
}
