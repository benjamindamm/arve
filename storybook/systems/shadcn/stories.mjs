import { fileURLToPath } from 'node:url'
export const embeds = Object.fromEntries(
  ['formen', 'flaechen', 'grenzen'].map((name) => [
    'formen/' + name + '.html',
    fileURLToPath(new URL('../../../examples/shadcn-shape-layers/site', import.meta.url)),
  ]),
)
import assert from 'node:assert/strict'
// Public scenario groups from examples/shadcn-examples/handbook, with no URL parser or React root.
const groups = {
  inputs:
    'button button-group input checkbox switch field label input-group input-otp native-select select radio-group combobox slider textarea questionnaire',
  layers:
    'dialog sheet alert-dialog drawer popover context-menu dropdown-menu menubar tooltip hover-card toast',
  navigation: 'breadcrumb carousel command kbd navigation-menu sidebar pagination tabs toggle-group',
  tables: 'calendar date-picker table data-table',
  charts: 'chart chart-area chart-bar chart-line chart-pie chart-radar chart-radial chart-tooltip',
  information:
    'accordion alert attachment aspect-ratio avatar badge card collapsible code-block empty item progress skeleton spinner trace separator scroll-area bubble marker message message-scroller',
}
const parts = { task: 'Aufgabe', compare: 'Vergleich', states: 'Zustaende' }
export function stories(page, save) {
  const group = Object.keys(groups).find((key) => groups[key].split(' ').includes(page.component))
  assert(group, 'Fehlende Szenarien für ' + page.component)
  const entries = page.sections.filter((s) => s.data?.type === 'extensionExample')
  assert(
    entries.length && new Set(entries.map((s) => s.data.props?.part)).size === entries.length,
    page.id + ': fehlende oder doppelte Szenarien',
  )
  const exports = entries.map(({ data }) => {
    const part = data.props.part
    const name = parts[part]
    assert(Object.hasOwn(parts, part) && data.entryId === page.component, page.id + ': Szenario ' + part)
    data.story = page.docsId.replace(/--handbuch$/, '--' + name.toLowerCase())
    return `export const ${name} = {
  name: ${JSON.stringify(data.alternativeTitle)},
  render: () => <Scenario demo={${group}["${page.component}"].${part}} entry="${page.component}"
    part="${part}" css="${data.stylesheet}" />,
}`
  })
  save(
    page.id + '.stories.jsx',
    `import { ${group} } from '../examples/shadcn-examples/handbook/${group}'
import { Scenario } from '../../view/Scenario'
export default { title: ${JSON.stringify(page.storyTitle)}, parameters: { layout: 'fullscreen' } }

${exports.join('\n\n')}`,
  )
}
