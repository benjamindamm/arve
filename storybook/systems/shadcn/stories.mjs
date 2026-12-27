import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'
export const embeds = Object.fromEntries(
  ['formen', 'flaechen', 'grenzen'].map((name) => [
    'formen/' + name + '.html',
    fileURLToPath(new URL('../../../examples/shadcn-shape-layers/site', import.meta.url)),
  ]),
)
const parts = { task: 'Aufgabe', compare: 'Vergleich', states: 'Zustaende' }
export function stories(page, save) {
  const entries = page.sections.filter((s) => s.data?.type === 'extensionExample')
  assert(
    entries.length && new Set(entries.map((s) => s.data.props?.part)).size === entries.length,
    page.id + ': fehlende oder doppelte Szenarien',
  )
  const imports = []
  const exports = entries.map(({ data }) => {
    const part = data.props.part
    const name = parts[part]
    assert(Object.hasOwn(parts, part) && data.entryId === page.component, page.id + ': Szenario ' + part)
    const file = page.component + '-' + part + '.jsx'
    assert(
      /^[a-z0-9-]+\.jsx$/.test(file) && existsSync(new URL('./.generated/demos/' + file, import.meta.url)),
      'Fehlendes Beispiel ' + file,
    )
    imports.push(
      `import Demo${name} from '../demos/${file}'`,
      `import code${name} from '../demos/${file}?raw'`,
    )
    data.story = page.docsId.replace(/--handbuch$/, '--' + name.toLowerCase())
    data.storyExport = name
    return `export const ${name} = {
  name: ${JSON.stringify(data.alternativeTitle)},
  parameters: { docs: { source: { type: 'code', language: 'jsx', format: false, code: code${name} } } },
  render: () => <Scenario demo={Demo${name}} entry="${page.component}"
    part="${part}" css="${data.stylesheet}" />,
}`
  })
  save(
    page.id + '.stories.jsx',
    `${imports.join('\n')}
import { Scenario } from '../../view/Scenario'
export default { title: ${JSON.stringify(page.storyTitle)}, parameters: { layout: 'fullscreen' } }

${exports.join('\n\n')}`,
  )
}
