import assert from 'node:assert/strict'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

const text = (file) => readFileSync(file, 'utf8')

// Resolve each example's transitive imports once. The browser loads the shared
// template on demand and includes only the selected example's files in the ZIP.
export function prepareProject(dir, output, demos) {
  const { devDependencies: versions } = JSON.parse(text(new URL('../../package.json', import.meta.url)))
  versions['@tanstack/react-table'] = versions['tanstack-v9'].split('@').at(-1)
  const paths = new Map()
  const files = {}
  const examples = {}
  for (const [folder, target] of [
    ['ui', 'components/ui'],
    ['hooks', 'hooks'],
  ]) {
    for (const name of readdirSync(join(dir, '.bound', folder))) {
      if (!/\.tsx?$/.test(name)) continue
      paths.set(target + '/' + name, join(dir, '.bound', folder, name))
    }
  }
  paths.set('lib/utils.ts', join(dir, 'src/lib/utils.ts'))
  paths.set('components/icon-placeholder.jsx', join(dir, 'registry/icons.jsx'))
  const imports = new Map()
  const sources = new Map()
  for (const [file, path] of paths) {
    const code = text(path)
      .replaceAll('@/registry/bases/base/ui/', '@/components/ui/')
      .replaceAll('@/registry/bases/base/hooks/', '@/hooks/')
      .replaceAll('@/app/(create)/components/icon-placeholder', '@/components/icon-placeholder')
      .replaceAll('from "cn"', 'from "@/lib/utils"')
    sources.set('@/' + file.replace(/\.[^.]+$/, ''), { file, code })
    imports.set(file, dependencies(code))
  }
  for (const [id, code] of demos) {
    const modules = new Set()
    const packages = new Set(['react', 'react-dom'])
    function add(path) {
      if (path.startsWith('@/')) {
        const item = sources.get(path)
        assert(item, id + ' · Unbekannte Datei ' + path)
        if (modules.has(item.file)) return
        modules.add(item.file)
        files[item.file] = item.code
        imports.get(item.file).forEach(add)
      } else {
        const pkg = path
          .split('/')
          .slice(0, path.startsWith('@') ? 2 : 1)
          .join('/')
        assert(Object.hasOwn(versions, pkg), id + ' · Fehlendes Paket ' + pkg)
        packages.add(pkg)
      }
    }
    dependencies(code).forEach(add)
    examples[id] = {
      files: [...modules],
      dependencies: Object.fromEntries([...packages].sort().map((pkg) => [pkg, versions[pkg]])),
    }
  }
  const licenses = text(join(dir, '.bound/licenses.txt'))
  writeFileSync(
    join(output, 'project.json'),
    JSON.stringify({ files, examples, licenses, vite: versions.vite }),
  )
}

function dependencies(code) {
  return ts.preProcessFile(code, true, true).importedFiles.map(({ fileName }) => fileName)
}
