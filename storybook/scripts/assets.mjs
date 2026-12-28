import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, posix, relative, resolve } from 'node:path'
import { generated, repo, json } from './paths.mjs'

const defaultOutput = /* @__PURE__ */ join(generated, 'public')
const read = (file) => readFileSync(file, 'utf8')
const safeId = /^[a-z0-9][a-z0-9.-]*$/

// A few archived builds target the old container root. Adapt only the output copy.
function stage(source, destination) {
  cpSync(source, destination, { recursive: true })
  for (const file of readdirSync(destination, { recursive: true })) {
    const path = join(destination, file)
    if (file.endsWith('.css')) {
      const css = read(path)
      const relativeCss = css.replace(
        /url\(\/(?:targets|review)\/[\d.]+\/assets\/([\w.-]+)\)/g,
        (_, font) => {
          assert(existsSync(join(destination, 'assets', font)), 'Fehlende Schrift ' + font)
          return 'url(./' + font + ')'
        },
      )
      if (css !== relativeCss) writeFileSync(path, relativeCss)
    } else if (file === 'hoehe.js') {
      const js = read(path).replace(/^[ \t]*'http:\/\/(?:127\.0\.0\.1|localhost|arve-cms):3010',\n/gm, '')
      writeFileSync(path, js)
    }
  }
}
export function copyExamples(pages, output = defaultOutput, embeds = {}) {
  const packages = new Map()
  const counts = {}
  for (const page of pages) {
    for (const { data: block, name } of page.sections) {
      const context = page.id + ' / ' + name
      if (block?.type === 'externalEmbed') {
        const source = embeds[block.asset]
        assert(
          typeof source === 'string' && /^[a-z0-9-]+\/[a-z0-9-]+\.html$/.test(block.asset),
          context + ' · unbekannte HTML-Probe',
        )
        const target = join(output, posix.dirname(block.asset))
        if (!existsSync(target)) stage(source, target)
        assert(existsSync(join(output, block.asset)), context + ': fehlende HTML-Probe')
        continue
      }
      if (block?.type !== 'extensionExample') continue
      assert.match(block.packageId, safeId)
      assert.match(block.packageVersion, /^\d+\.\d+\.\d+$/)
      const key = block.packageId + '/' + block.packageVersion
      const dir = 'examples/' + key
      if (!packages.has(key)) {
        const path = join(repo, 'extension-packages', key, 'manifest.json')
        assert(existsSync(path), context + ': kein Manifest für ' + key)
        const manifest = json(path)
        assert.equal(manifest.id, block.packageId)
        assert.equal(manifest.version, block.packageVersion)
        const source = resolve(repo, manifest.static.directory)
        assert(
          source.startsWith(join(repo, 'examples') + '/') && existsSync(source),
          context + ': unzulässige oder fehlende Quelle ' + key,
        )
        if (!existsSync(join(output, dir))) stage(source, join(output, dir))
        packages.set(key, manifest)
      }
      const entry = packages.get(key).entries.find((e) => e.id === block.entryId)
      assert(
        entry && entry.propsSchemaVersion === block.propsSchemaVersion,
        context + ': ' + key + ' / ' + block.entryId,
      )
      const url = new URL(entry.renderUrl)
      block.asset = dir + '/' + posix.basename(url.pathname) + url.search
      const file = join(output, block.asset.split('?')[0])
      assert(existsSync(file), context + ': fehlende Beispieldatei ' + file)
      if (page.component) {
        const stylesheet = read(file).match(/href="\.\/(assets\/index-[\w-]+\.css)"/)?.[1]
        assert(stylesheet && existsSync(join(output, dir, stylesheet)), 'Fehlender Stil ' + key)
        block.stylesheet = dir + '/' + stylesheet
      }
      counts[key] = (counts[key] ?? 0) + 1
    }
  }
  const icons = join(output, 'handbook/icons/lucide')
  if (!existsSync(icons)) cpSync(join(repo, 'public/handbook/icons/lucide'), icons, { recursive: true })
  return counts
}

export function copyEvidence(pages, output = defaultOutput) {
  const revisions = new Map()
  const staged = new Map()
  for (const page of pages.filter((p) => p.contract)) {
    const { library, revision, component } = page.contract
    assert.match(library, safeId)
    assert.match(revision, /^[a-f0-9]{64}$/)
    assert.match(component, safeId)
    const base = join(repo, 'src/contracts/libraries', library, revision)
    if (!revisions.has(revision)) {
      const registry = json(join(base, 'contracts.json'))
      const { files } = json(join(base, 'snapshot.json'))
      revisions.set(revision, {
        registry,
        files,
        licenses: Object.keys(files).filter((k) => /license\.[.\w]+$/i.test(k)),
      })
    }
    const { registry, files, licenses } = revisions.get(revision)
    const record = registry.find(
      (c) => c.component === component && c.library === library && c.revision === revision,
    )
    assert(record, page.id + ': Contract fehlt')
    const prefix = 'components/' + component + '/'
    const copy = (path, hash) => {
      assert(path === posix.normalize(path) && !path.startsWith('/') && !path.startsWith('../'))
      assert(hash && files[path] === hash, page.id + ': unregistrierter Nachweis ' + path)
      const relative = 'contracts/' + revision + '/' + path
      if (!staged.has(relative) && !existsSync(join(output, relative))) {
        const src = join(base, 'package/library', path)
        const contents = readFileSync(src)
        assert.equal(
          createHash('sha256').update(contents).digest('hex'),
          hash,
          page.id + ': Prüfsumme ' + path,
        )
        mkdirSync(dirname(join(output, relative)), { recursive: true })
        writeFileSync(join(output, relative), contents)
      }
      if (staged.has(relative)) assert.equal(staged.get(relative), hash)
      staged.set(relative, hash)
      return relative
    }
    const evidence = { status: record.status, files: {}, licenses: {} }
    const sources = new Set([
      ...Object.values(record.sources),
      ...[
        'component.json',
        'preview.png',
        component + '.fig',
        'figma/traceability.json',
        'figma/figma-observations.json',
        'figma/source-specimens.json',
      ].map((file) => prefix + file),
    ])
    for (const path of sources) {
      const name = path.startsWith(prefix) ? path.slice(prefix.length) : path
      evidence.files[name] = copy(path, record.artifacts[path])
    }
    // Preserve relative CSS imports, references to neighbouring components and font URLs.
    for (const asset of record.styleAssets) {
      const href = copy(asset.path, asset.sha256)
      if (asset.path === 'tokens.css' || asset.path === 'fonts.css') evidence.files[asset.path] = href
    }
    for (const path of ['assets/fonts/source.json', ...licenses])
      evidence.licenses[path] = copy(path, files[path])
    page.evidence = evidence
  }
}

export function writeRoutes(targets, output = defaultOutput) {
  return writeHandbookRoutes(targets, output)
}

export function writeHandbookRoutes(targets, output) {
  for (const [path, id] of targets) {
    assert.match(path, /^\/systems\/[a-z][a-z0-9-]*(\/[\w-]+)*$/)
    const dir = join(output, path)
    mkdirSync(dir, { recursive: true })
    const href = relative(dir, output) + '/?path=/docs/' + encodeURIComponent(id)
    const file = join(dir, 'index.html')
    const redirect = [
      '<!doctype html><html lang="de"><meta charset="utf-8"><title>Handbuch</title>',
      '<a href="' + href + '">Dokumentation öffnen</a>',
      '<script>const url = new URL(document.querySelector("a").href);',
      'if (location.hash) url.hash = location.hash;',
      'location.replace(url)</script></html>',
    ].join('\n')
    if (!existsSync(file) || read(file) !== redirect) writeFileSync(file, redirect)
  }
}
