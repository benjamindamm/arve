import { resolve } from 'node:path'
import registry from '../registry/vite.config.mjs'

export default {
  ...registry,
  root: 'handbook',
  base: './',
  build: { ...registry.build, outDir: resolve('dist/3.0.14') },
}
