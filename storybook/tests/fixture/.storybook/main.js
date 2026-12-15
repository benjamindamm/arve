export default {
  framework: '@storybook/react-vite',
  stories: ['../Button.stories.jsx'],
  viteFinal(config) {
    config.css = { ...config.css, postcss: { plugins: [] } }
    return config
  },
}
