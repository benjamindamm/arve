import { hash } from 'node:crypto'
import { readFileSync, realpathSync } from 'node:fs'
import { dirname, extname, isAbsolute, resolve, sep } from 'node:path'
import { z } from 'zod'
import { json, repo } from './paths.mjs'

const schema = z.strictObject({
  name: z.string().trim().min(1),
  shortName: z.string().trim().min(1).optional(),
  logo: z.string().min(1).optional(),
  showName: z.boolean().default(true),
  favicon: z.string().min(1).optional(),
})

// An installation has one identity, independent of the systems it documents.
// Only the selected public images go into the build, never the configuration directory.
export function readBrand(file, defaults = resolve(repo, 'public')) {
  if (file && !isAbsolute(file)) throw Error('ARVE_BRAND_FILE benötigt einen absoluten Pfad.')
  const config = schema.parse(file ? json(file) : { name: 'Arve', logo: 'arve-mark.svg' })
  if (!config.showName && !config.logo) throw Error('Ohne sichtbaren Namen ist ein Logo erforderlich.')
  const directory = realpathSync(file ? dirname(file) : defaults)
  const assets = new Map()
  function image(path) {
    const ext = extname(path).toLowerCase()
    if (isAbsolute(path) || !['.svg', '.png', '.webp', '.jpg', '.jpeg'].includes(ext))
      throw Error('Ein lokales Logo oder Favicon als SVG, PNG, WebP oder JPEG angeben.')
    const source = realpathSync(resolve(directory, path))
    if (!source.startsWith(directory + sep)) throw Error('Bild ausserhalb des Markenordners.')
    const bytes = readFileSync(source)
    const name = 'assets/brand-' + hash('sha256', bytes).slice(0, 16) + ext
    assets.set(name, bytes)
    return './' + name
  }
  const logo = config.logo ? image(config.logo) : null
  const favicon = config.favicon ? image(config.favicon) : (logo ?? 'data:,')
  const brand = {
    name: config.name,
    shortName: config.shortName,
    logo,
    showName: config.showName,
    guide: file ? 'Anleitungen' : 'Arve-Handbuch',
  }
  return { brand, favicon, assets }
}

export function branding(portable = false) {
  // The installed CLI fills the identity from the selected project, after the
  // application has been built. Keep build-machine settings out of the package.
  if (portable) return {
    name: 'arve-project-brand',
    config: () => ({ define: { __BRAND__: 'globalThis.__ARVE__.brand' } }),
  }
  const { brand, favicon, assets } = readBrand(process.env.ARVE_BRAND_FILE)
  return {
    name: 'arve-branding',
    config: () => ({ define: { __BRAND__: JSON.stringify(brand) } }),
    buildStart() {
      for (const [fileName, source] of assets) this.emitFile({ type: 'asset', fileName, source })
    },
    transformIndexHtml(html) {
      if (!html.includes('__BRAND_NAME__')) return html
      const name = brand.name.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
      return {
        html: html.replace('__BRAND_NAME__', () => name),
        tags: [{ tag: 'link', attrs: { rel: 'icon', href: favicon }, injectTo: 'head' }],
      }
    },
  }
}
