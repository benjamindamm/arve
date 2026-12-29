import { overviewTemplates, showsCharts, templateId } from './overview-templates.mjs'

// Shared by the native Docs generator and the private preview. Never put review records in this model.
export function navigation({ pages, categories, guidance }) {
  const nav = pages
    .map(
      ({ id, title, summary, parent, order, docsId, navigation, catalogue, component, role, chapterRole, sections, presentation }) => ({
        id,
        title,
        summary,
        parent,
        order,
        docsId,
        ...(navigation ? { navigation } : {}),
        catalogue,
        component,
        ...(role === 'chapter' || role === 'subchapter' ? { role, chapterRole } : {}),
        ...(showsCharts({ role, chapterRole, sections, presentation }) ? { charts: true } : {}),
      }),
    )
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'de'))
  return { nav, categories, guidance }
}
export const templates = [
  'arve.color-page@1.0.0',
  ...Object.values(overviewTemplates).map(templateId),
  'arve.content-layout-form-layout@1.0.0',
  'arve.content-layout-label-value@1.0.0',
  'arve.content-layout-card-header@1.0.0',
]

export function exampleKey(data) {
  if (data.type === 'externalEmbed') return 'embed:' + data.asset
  return JSON.stringify([
    data.packageId,
    data.packageVersion,
    data.entryId,
    data.propsSchemaVersion,
    data.props?.part,
  ])
}

export function libraryBindings(pages) {
  const examples = {},
    contracts = {}
  for (const page of pages) {
    for (const { data } of page.sections) {
      if (!['extensionExample', 'externalEmbed'].includes(data?.type)) continue
      examples[exampleKey(data)] = { story: data.story, asset: data.asset, props: data.props ?? {} }
    }
    if (page.contract && page.evidence) contracts[contractKey(page.contract)] = page.evidence
  }
  return { examples, contracts }
}
export function contractKey(contract) {
  return JSON.stringify([contract.library, contract.component, contract.revision])
}

export function storyParams(story, props = {}) {
  if (!props || typeof props !== 'object' || Array.isArray(props)) return null
  const result = {}
  for (const [name, value] of Object.entries(props)) {
    const rule = story.controls?.[name]
    if (
      !/^[a-zA-Z][\w-]*$/.test(name) ||
      Object.hasOwn(Object.prototype, name) ||
      !Array.isArray(rule) ||
      !rule.includes(value) ||
      !['string', 'number', 'boolean'].includes(typeof value) ||
      !/^[a-zA-Z0-9 _-]+$/.test(String(value))
    )
      return null
    result[name] = value
  }
  return result
}
export function storyURL(library, id, props) {
  const story = library?.stories?.find((item) => item.id === id)
  if (!story || !storyParams(story, props)) return null
  const url = new URL('iframe.html', library.url + '/')
  url.searchParams.set('viewMode', 'story')
  url.searchParams.set('id', id)
  if (props && Object.keys(props).length)
    url.searchParams.set(
      'args',
      Object.entries(props)
        .map(([k, v]) => k + ':' + v)
        .join(';'),
    )
  return url.href
}
export function bindStory(data, library) {
  const url = storyURL(library, data.storyId, data.props)
  if (!url || data.ref !== library.ref || data.version !== library.version)
    throw Error('Story oder Parameter nicht verfügbar · ' + data.storyId)
  data.url = url
}
