import { join } from 'node:path'
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { navigation, bindStory } from './view-model.mjs'
import { generated } from './paths.mjs'

export function generateDocs(
  handbook,
  { out = join(generated, 'docs'), stories, library, view = '../../view/Page' } = {},
) {
  const { pages } = handbook
  function save(file, data) {
    const path = join(out, file)
    const next = data + '\n'
    if (!existsSync(path) || readFileSync(path, 'utf8') !== next) writeFileSync(path, next)
  }

  mkdirSync(out, { recursive: true })
  for (const file of readdirSync(out)) {
    const [, id, suffix] = /^([\w-]+)\.(json|mdx|stories\.jsx)$/.exec(file) ?? []
    if (!id || file === 'navigation.json') continue
    const page = pages.find((p) => p.id === id)
    if (!page || (suffix === 'stories.jsx' && !page.component)) unlinkSync(join(out, file))
  }
  save('navigation.json', JSON.stringify(navigation(handbook)))
  for (const page of pages) {
    let binding = `<Meta title=${JSON.stringify(page.storyTitle)} name="Handbuch" />`
    for (const { data } of page.sections) if (data?.type === 'story') bindStory(data, library)
    if (page.component && stories) {
      stories(page, save)
      binding = `import * as Stories from './${page.id}.stories.jsx'\n\n<Meta of={Stories} name="Handbuch" />`
    }
    save(page.id + '.json', JSON.stringify(page))
    save(
      page.id + '.mdx',
      `import { Meta } from '@storybook/addon-docs/blocks'
import { Page } from '${view}'
import data from './${page.id}.json'

${binding}

<Page data={data}${page.component && stories ? ' stories={Stories}' : ''} />`,
    )
  }
}
