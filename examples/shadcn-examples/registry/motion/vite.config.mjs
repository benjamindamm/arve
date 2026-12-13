import { resolve } from 'node:path'
import config from '../vite.config.mjs'
export default {
  ...config,
  root: 'registry/motion',
  base: '/contact/1.0.0/',
  build: { ...config.build, outDir: resolve('dist/contact/1.0.0') },
}
