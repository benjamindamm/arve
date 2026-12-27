import { strToU8, zipSync } from 'fflate'
import project from '../.generated/project.json' with { type: 'json' }

// Reuse the versioned stylesheet and fonts already served beside this story.
// Fetch only local static files, including when hosted below a Pages subpath.
async function asset(url) {
  if (url.origin !== location.origin) throw Error('Externe Beispieldatei')
  const result = await fetch(url, { redirect: 'error' })
  if (!result.ok) throw Error('Beispieldatei fehlt')
  return result
}

export async function download(data, code) {
  const { entryId, props, stylesheet } = data
  const url = new URL('./' + stylesheet, document.baseURI)
  const css = await (await asset(url)).text()
  const fonts = {}
  const names = new Set([...css.matchAll(/url\(\.\/([\w-]+\.ttf)\)/g)].map((match) => match[1]))
  await Promise.all(
    [...names].map(async (name) => {
      const response = await asset(new URL(name, url))
      fonts[name] = new Uint8Array(await response.arrayBuffer())
    }),
  )
  const archive = starter(entryId, props.part, code, css, fonts)
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([archive], { type: 'application/zip' }))
  link.download = `shadcn-${entryId}-${props.part}.zip`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}

const json = (value) => JSON.stringify(value, null, 2) + '\n'

export function starter(entry, part, code, css, fonts) {
  const id = entry + '-' + part
  const example = project.examples[id]
  const files = {
    'package.json': json({
      name: 'shadcn-' + id,
      private: true,
      type: 'module',
      scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
      dependencies: example.dependencies,
      devDependencies: { vite: project.vite },
    }),
    'vite.config.js': `import { fileURLToPath } from 'node:url'

export default {
  base: './',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    rolldownOptions: {
      onLog(level, log, handler) {
        // Diese Vorschau rendert vollständig im Browser.
        if (log.code !== 'MODULE_LEVEL_DIRECTIVE') handler(level, log)
      },
    },
  },
}
`,
    'jsconfig.json': json({ compilerOptions: { paths: { '@/*': ['./src/*'] }, jsx: 'react-jsx' } }),
    'index.html': `<!doctype html>
<html lang="de-CH">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>shadcn/ui · ${entry}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./src/main.jsx"></script>
  </body>
</html>
`,
    'src/main.jsx': `import { createRoot } from 'react-dom/client'
import Example from './Example'
import './style.css'

createRoot(document.getElementById('root')).render(
  <main id="live" className="stack" data-case="${entry}" data-part="${part}">
    <Example />
  </main>,
)
`,
    'src/Example.jsx': code,
    // Tailwind's build-time scanner directives refer to the original source
    // tree. The stylesheet is already compiled and needs no Tailwind plugin.
    'src/style.css': css.replace(/@source\s+"[^"]+";/g, ''),
    'LICENSES.txt': project.licenses,
    '.gitignore': 'node_modules/\ndist/\n',
    'README.md': `# shadcn/ui · ${entry}

Entpacke das Projekt und öffne den Ordner mit der package.json im Terminal.
Mit Node.js ab 22.18 startest du das Beispiel so

    npm install
    npm run dev

Öffne die von Vite angezeigte lokale Adresse. Mit npm run build erzeugst du den statischen Stand in dist/.

## Ins eigene Projekt übernehmen

Der kopierte Code steht in src/Example.jsx. Das Beispiel verwendet React und die Base-UI-Variante von
shadcn/ui. Die mitgelieferten Komponenten, Hilfsfunktionen und Paketversionen passen zu diesem Beispiel.
Der Alias @/ verweist auf src/. Gleiche bestehende Komponenten vor dem Übernehmen ab.

src/main.jsx enthält den Rahmen der Vorschau. src/style.css enthält die fertig erzeugten globalen
Stile und verweist auf die lokalen Inter-Schriften. Übernimm in ein bestehendes Design-System nur
die benötigten Regeln. Die Lizenztexte für shadcn/ui und Inter liegen in LICENSES.txt.
`,
  }
  for (const path of example.files) files['src/' + path] = project.files[path]
  const zip = Object.fromEntries(Object.entries(files).map(([path, source]) => [path, strToU8(source)]))
  for (const [name, bytes] of Object.entries(fonts)) zip['src/' + name] = [bytes, { level: 0 }]
  return zipSync(zip, { level: 1 })
}
