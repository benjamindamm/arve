import { resolve } from 'node:path'

export default {
  framework: '@storybook/react-vite',
  addons: ['@storybook/addon-docs'],
  stories: ['../Handbook.mdx'],
  typescript: { reactDocgen: false },
  viteFinal(config) {
    config.css = { ...config.css, postcss: { plugins: [] } }
    config.resolve ??= {}
    config.resolve.alias = { ...config.resolve.alias, '@arve': resolve(process.cwd(), '../../src') }
    config.resolve.dedupe = ['react', 'react-dom']
    return config
  },
}
