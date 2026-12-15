import { resolve } from 'node:path'
import config from '../vite.config.mjs'
export default {
  ...config,
  root: 'registry/decisions',
  base: '/decisions/1.0.0/',
  build: { ...config.build, outDir: resolve('dist/decisions/1.0.0') },
}
