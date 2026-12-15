import config from '../.storybook/main.js'
export default {
  ...config,
  ...(process.env.ARVE_PORTAL === '1' ? { staticDirs: [{ from: '../../dist/dev/arve', to: '/arve' }] } : {}),
}
