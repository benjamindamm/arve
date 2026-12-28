import { references, starts } from '../references.mjs'
const mode = process.env.ARVE_STORYBOOK_MODE ?? (process.env.NODE_ENV === 'production' ? 'preview' : 'dev')
const portable = mode === 'portable'

export default {
  framework: '@storybook/react-vite',
  addons: ['@storybook/addon-docs'],
  stories: ['../Start.mdx'],
  refs: portable ? {} : references(mode),
  viteFinal(config) {
    config.define = {
      ...config.define,
      __HANDBOOKS__: portable ? 'globalThis.__ARVE__.starts' : JSON.stringify(starts(mode)),
    }
    config.css = { ...config.css, postcss: { plugins: [] } }
    return config
  },
}
