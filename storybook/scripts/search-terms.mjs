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

export function searchTerms(q) {
  return [
    ...new Set(
      q
        .split(' ')
        .filter((w) => w && !stop.has(w))
        .map(stem),
    ),
  ]
}

// A synonym points at one particular decision or observation. Match it at
// that section in the portal, Studio and in the embedded catalogue alike.
export function sectionTerms(metadata, name) {
  if (!metadata || !name) return []
  const guidance = metadata.guidance?.find((g) => g.section === name)
  const pattern = metadata.patterns?.find((p) => p.patternId === name)
  return [...(guidance?.synonyms ?? []), ...(pattern?.synonyms ?? [])]
}
