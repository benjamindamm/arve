import config from '../.storybook/main.js'
import { managerEntries } from './entry.mjs'
export default {
  ...config,
  managerEntries,
  ...(process.env.ARVE_PORTAL === '1' ? { staticDirs: [{ from: '../../dist/dev/arve', to: '/arve' }] } : {}),
}
