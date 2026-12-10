import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// The exact package version is a path segment in every render URL. Bumping the
// reference package version means updating the manifest and this base together.
const version = '1.0.0'
// Static hosts pass their own prefix; the container keeps /<version>/.
const base = process.env.ARVE_EXAMPLE_BASE ?? `/${version}/`

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {alias: {'@': path.resolve(__dirname, 'src')}},
  build: {rollupOptions: {input: path.resolve(__dirname, 'index.html')}},
})
