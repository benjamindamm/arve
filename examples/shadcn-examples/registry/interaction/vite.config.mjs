import { resolve } from 'node:path'
import config from '../vite.config.mjs'
export default {
  ...config,
  root: 'registry/interaction',
  base: './',
  build: { ...config.build, outDir: resolve('dist/interaction/1.1.4') },
}
