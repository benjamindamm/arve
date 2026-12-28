import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import assert from 'node:assert/strict'

// Runtime code is prebundled. Keep the licence text even if minification removed a header.
export function notices(repo) {
  const storybook = join(repo, 'storybook')
  const editor = join(storybook, 'studio/editor')
  const seen = new Map()
  const pending = [
    ...[
      '@base-ui/react',
      'react',
      'react-dom',
      'clsx',
      'tailwind-merge',
      'class-variance-authority',
      'lucide-react',
      'react-markdown',
      'remark-gfm',
      'mdast-util-from-markdown',
      'yaml',
      '@storybook/icons',
    ].map((d) => [storybook, d]),
    ...['acorn', 'zod'].map((d) => [repo, d]),
    ...Object.keys(JSON.parse(readFileSync(join(editor, 'package.json'))).dependencies).map((d) => [
      editor,
      d,
    ]),
  ]
  while (pending.length) {
    const [root, id] = pending.pop()
    if (id.startsWith('@types/')) continue
    let folder = root
    while (!existsSync(join(folder, 'node_modules', id, 'package.json'))) {
      assert.notEqual(folder, repo, 'Missing dependency ' + id)
      folder = dirname(folder)
    }
    folder = join(folder, 'node_modules', id)
    const info = JSON.parse(readFileSync(join(folder, 'package.json')))
    const tag = info.name + '@' + info.version
    if (seen.has(tag)) continue
    const file = readdirSync(folder)
      .sort()
      .find((f) => /^licen[cs]e(\.(txt|md))?$/i.test(f))
    assert(file, 'Missing notice ' + tag)
    seen.set(tag, readFileSync(join(folder, file), 'utf8'))
    for (const dep of Object.keys(info.dependencies ?? {})) pending.push([folder, dep])
  }
  for (const [file, source] of [
    ['Storybook', 'https://github.com/storybookjs/storybook/blob/v11.0.6/LICENSE'],
    ['Nunito', 'https://github.com/google/fonts/blob/main/ofl/nunitosans/OFL.txt'],
  ])
    seen.set(
      file + ' · ' + source,
      readFileSync(resolve(import.meta.dirname, 'notices', file + '.txt'), 'utf8'),
    )
  return [...seen]
    .sort(([a], [b]) => a.localeCompare(b, 'en'))
    .map(([id, body]) => id + '\n\n' + body.trim() + '\n')
    .join('\n----------------------------------------\n\n')
}
