import { resolve } from 'node:path'
import config from '../vite.config.mjs'
export default {
  ...config,
  root: 'registry/review',
  base: '/review/1.0.0/',
  build: { ...config.build, outDir: resolve('dist/review/1.0.0') },
}
