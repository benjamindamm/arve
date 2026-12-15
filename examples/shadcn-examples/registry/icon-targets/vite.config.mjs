import { resolve } from 'node:path'
import config from '../vite.config.mjs'
export default {
  ...config,
  root: 'registry/icon-targets',
  base: '/targets/1.1.0/',
  build: { ...config.build, outDir: resolve('dist/targets/1.1.0') },
}
