import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { readFileSync, readdirSync } from 'node:fs'
const path = (p) => resolve(process.cwd(), p)
const pilot = process.env.ARVE_COMPARISONS === '1'
export default defineConfig({
  root: pilot ? 'registry/pilot' : 'registry',
  base: pilot ? '/2.1.0/' : process.env.ARVE_EXAMPLE_BASE || '/2.0.0/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'reference-sources',
      generateBundle(_, bundle) {
        const modules = Object.values(bundle).flatMap((c) => Object.keys(c.modules || {}))
        const packages = new Set(
          modules
            .filter((id) => id.startsWith('/'))
            .map((id) => id.match(/^(.*\/node_modules\/(?:@[^/]+\/)?[^/]+)/)?.[1])
            .filter(Boolean),
        )
        const notices = [readFileSync('.bound/licenses.txt', 'utf8')]
        for (const dir of [...packages].sort()) {
          const license = readdirSync(dir).find((n) => /^licen[cs]e(\.(txt|md))?$/i.test(n))
          if (license)
            notices.push(
              dir.split('/node_modules/').pop() + '\n' + readFileSync(resolve(dir, license), 'utf8'),
            )
        }
        this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: notices.join('\n\n') })
        const files = modules.filter((p) => p.includes('/.bound/')).map((p) => p.split('/.bound/')[1])
        this.emitFile({ type: 'asset', fileName: 'registry.json', source: JSON.stringify(files.sort()) })
      },
    },
  ],
  resolve: {
    alias: {
      '@/registry/bases/base': path('.bound'),
      '@/app/(create)/components/icon-placeholder': path('registry/icons.jsx'),
      cn: path('src/lib/utils.ts'),
      '@': path('src'),
    },
  },
  build: { outDir: path(pilot ? 'dist/2.1.0' : 'dist/2.0.0'), emptyOutDir: true },
})
