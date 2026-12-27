export const foundationTemplate = { key: 'arve.foundations-overview', version: '1.0.0' }
export const foundationTemplateId = foundationTemplate.key + '@' + foundationTemplate.version

const topics = [
  ['palette', 'Farbe', 'Farbrollen und Kontraste auf verschiedenen Hintergründen vergleichen.'],
  [
    'typography',
    'Typografie',
    'Überschriften, Lesetext und Hinweise durch Schrift und Grösse unterscheiden.',
  ],
  ['spacing', 'Abstände', 'Zusammengehörige Felder gruppieren und Abschnitte voneinander trennen.'],
  ['shape', 'Form und Ebenen', 'Kanten, Konturen und Schatten zur Gliederung einsetzen.'],
  ['icons', 'Icons', 'Zeichen und Beschriftung zu einer verständlichen Aktion verbinden.'],
  ['motion', 'Bewegung', 'Übergänge planen und eine Variante mit weniger Bewegung vorsehen.'],
  ['themes', 'Themes und Zustände', 'Auswahl und Fokus auf hellen und dunklen Flächen prüfen.'],
  ['interaction', 'Interaktion', 'Bedienung, Fokus und Rückmeldung mit Tastatur und Touch prüfen.'],
].map(([preview, title, summary]) => ({ preview, title, summary }))

export function isFoundationOverview(page) {
  return page.role === 'chapter' && page.chapterRole === 'foundation' && page.type === 'overview'
}

export function foundationBindingIssue(page) {
  const binding = page.presentation
  if (!isFoundationOverview(page)) {
    if (
      binding?.key === foundationTemplate.key ||
      (page.role === 'chapter' && page.chapterRole === 'foundation')
    )
      return 'Die Grundlagenübersicht benötigt ein Grundlagenkapitel vom Typ overview.'
    return
  }
  if (binding == null) return 'Die Vorlagenbindung für die Grundlagenübersicht fehlt.'
  if (binding.key !== foundationTemplate.key || binding.version !== foundationTemplate.version)
    return `Unpassende Darstellung für die Grundlagenübersicht. Erwartet wird ${foundationTemplateId}.`
}

export function foundationSourceIssue(page, byId) {
  const issue = foundationBindingIssue(page)
  if (issue || !isFoundationOverview(page)) return issue
  for (const { data } of page.sections) {
    if (data?.type === 'presentationCard' && data.pageSlug && !byId.has(data.pageSlug))
      return 'Ziel der Themenkarte fehlt · ' + data.pageSlug
  }
}

export function foundationCardIssue(page) {
  const used = new Set()
  for (const { name, data } of page.sections) {
    if (data?.type !== 'presentationCard') continue
    if (!topics.some((topic) => topic.preview === data.preview)) return name + ' · Unbekannte Themenvorschau.'
    if (used.has(data.preview)) return name + ' · Thema doppelt belegt · ' + data.preview
    used.add(data.preview)
    for (const key of ['title', 'summary', 'pageSlug']) {
      if (data[key] != null && (typeof data[key] !== 'string' || !data[key].trim()))
        return name + ' · Ungültiges Feld ' + key
    }
  }
}

export function foundationCards(cards) {
  const byTopic = new Map(cards.map((card) => [card.data.preview, card]))
  return topics.map((topic) => {
    const card = byTopic.get(topic.preview)
    return {
      ...card,
      data: {
        preview: topic.preview,
        title: card?.data.title ?? topic.title,
        summary: card?.data.summary ?? topic.summary,
        pageSlug: card?.data.pageSlug,
      },
    }
  })
}
