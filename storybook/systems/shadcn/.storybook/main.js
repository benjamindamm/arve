import { readFileSync } from 'node:fs'
import { mergeConfig } from 'vite'
import { resolve } from 'node:path'

const sources = resolve('.generated/examples/shadcn-examples')

// Same order as the handbook tree, including each chapter's entry page.
const { nav } = JSON.parse(readFileSync('.generated/docs/navigation.json', 'utf8'))
function chapterOrder(parent) {
  const order = ['Übersicht']
  for (const child of nav.filter((item) => item.parent === parent)) {
    if (child.catalogue) continue
    order.push(child.title)
    if (nav.some((item) => item.parent === child.id)) order.push(chapterOrder(child.id))
  }
  return order
}
const root = nav.find((item) => !item.parent)
export default {
  storySorts: [{ order: ['Handbuch', ...chapterOrder(root?.id)], method: 'alphabetical', locales: 'de' }],
  framework: '@storybook/react-vite',
  stories: ['../.generated/docs/**/*.mdx', '../.generated/docs/**/*.stories.jsx'],
  addons: ['@storybook/addon-docs'],
  staticDirs: [{ from: '../.generated/public', to: '/' }],
  typescript: { reactDocgen: false },
  viteFinal(config) {
    config.css = { ...config.css, postcss: { plugins: [] } }
    config.resolve = { ...config.resolve, dedupe: ['react', 'react-dom', 'clsx', 'tailwind-merge', 'class-variance-authority', '@base-ui/react'] }
    config.build = {
      ...config.build,
      rolldownOptions: {
        ...config.build?.rolldownOptions,
        onLog(level, log, handler) {
          // This preview is a browser-only build. There is no server-component boundary.
          if (log.code !== 'MODULE_LEVEL_DIRECTIVE') handler(level, log)
        },
      },
    }
    return mergeConfig(config, {
      // Avoid a full preview reload the first time a code listing or ZIP is opened in dev.
      optimizeDeps: { include: ['react-markdown', 'prism-react-renderer', 'fflate'] },
      resolve: {
        alias: [
          { find: '@/components/ui', replacement: resolve(sources, '.bound/ui') },
          { find: '@tanstack/react-table', replacement: 'tanstack-v9' },
          { find: '@/registry/bases/base', replacement: resolve(sources, '.bound') },
          {
            find: '@/app/(create)/components/icon-placeholder',
            replacement: resolve(sources, 'registry/icons.jsx'),
          },
          { find: '@arve', replacement: resolve('../../../src') },
          { find: '@examples', replacement: resolve('../../../examples/shadcn-examples') },
          { find: 'cn', replacement: resolve(sources, 'src/lib/utils.ts') },
        ],
      },
    })
  },
}
