import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { root, system, json } from './paths.mjs'
import { buildHost, buildPortal } from './portal.mjs'
import { buildShowcase } from '../studio/showcase/build.mjs'
import { readHandbook } from './content.mjs'
import { readManual } from './manual.mjs'
import { prepare } from './prepare.mjs'
import { archive, prepareArchive, verifyArchive } from './public-archive.mjs'

// Dedicated target for the public reference. Customer releases use their own approved exports.
export const output = join(root, 'dist/pages')
export const legacy = archive
const source = join(system, 'content')
export function pagesURL(value = process.env.ARVE_PAGES_URL) {
  const url = new URL(value || 'https://benjamindamm.github.io/arve/')
  assert(
    url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash &&
      /^([/][\w.-]+)*[/]?$/.test(url.pathname),
    'Ungültige Pages-Adresse',
  )
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url
}

export function publicReference(dir = source) {
  // This job has no access to Studio's private proofs. A checked flag alone is insufficient.
  const handbook = readHandbook(dir, { systemId: 'shadcn', privateView: true })
  for (const page of handbook.pages)
    assert(
      !page.editorial,
      page.file + ': Die öffentliche Referenz darf keinen Studio-Arbeitsstand enthalten.',
    )
  return handbook
}

export function routes({ pages, targets } = publicReference()) {
  const redirects = new Map()
  const manual = readManual(undefined, redirects)
  const sections = new Map(
    pages.map((page) => [
      page.docsId,
      [
        ...page.sections.flatMap((s) => [s.name, s.anchor]).filter(Boolean),
        'weiterarbeiten',
        'nachweise',
        ...(page.contract ? ['plattformstand', 'contract', 'design-vorschau'] : []),
      ],
    ]),
  )
  return [
    ...[...targets].map(([from, id]) => ({
      from,
      path: '/docs/shadcn_' + encodeURIComponent(id),
      sections: sections.get(id),
    })),
    ...manual.flatMap(({ path, aliases = [] }) => [
      { from: path, path },
      ...aliases.map(({path: from}) => ({from, path: from})),
    ]),
    ...[...redirects].map(([from, id]) => {
      const target = pages.find((page) => page.id === id)
      assert(target, 'Fehlendes Ziel für ' + from)
      return { from, path: '/docs/' + target.systemId + '_' + encodeURIComponent(target.docsId), sections: sections.get(target.docsId) }
    }),
  ]
}

const html = (file) => readFileSync(file, 'utf8')
function addScript(file, script) {
  const body = html(file)
  assert(body.includes('<head>'), file + ': HTML-Kopf fehlt')
  writeFileSync(file, body.replace('<head>', '<head><script>' + script + '</script>'))
}

// Keep the previous HTML as a fallback for old filters, unrecognised fragments and non-JS readers.
// All new destinations are build-time IDs, never URLs supplied by a visitor.
export function writeLinks(directory, entries) {
  for (const { from, path, sections } of entries) {
    const folder = join(directory, from)
    const file = join(folder, 'index.html')
    const target = relative(folder, directory) + '/?path=' + path
    const script =
      'const u=new URL(' +
      JSON.stringify(target) +
      ',location.href);' +
      (sections
        ? 'if(location.hash)u.searchParams.set("section",location.hash.slice(1));'
        : 'u.hash=location.hash;') +
      'location.replace(u)'
    if (existsSync(file)) {
      const allowed = sections ? '||' + JSON.stringify(sections) + '.includes(location.hash.slice(1))' : ''
      addScript(file, 'if(!location.search&&(!location.hash' + allowed + ')){' + script + '}')
    } else {
      mkdirSync(folder, { recursive: true })
      writeFileSync(
        file,
        '<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Arve</title>' +
          '<script>' +
          script +
          '</script></head><body><a href="' +
          target +
          '">Im Handbuch öffnen</a></body></html>\n',
      )
    }
  }
}

function addLegacy() {
  verifyArchive(legacy)
  const snapshot = json(join(legacy, 'handbook-snapshot.json'))
  assert.deepEqual(
    snapshot.systems.map((seed) => seed.system.slug),
    ['shadcn'],
  )
  assert(snapshot.systems[0].pages.every((page) => page._status === 'published'))
  assert.equal(json(join(legacy, 'arve-data/current.json')).format, 'arve-static-mcp/v1')
  for (const name of readdirSync(join(legacy, 'examples')))
    assert(
      name === 'invoices' || name === 'dev.arve.loading-patterns' || name.startsWith('dev.arve.shadcn-'),
      'Unerwartetes Beispielpaket in der öffentlichen Referenz: ' + name,
    )
  for (const name of readdirSync(legacy)) {
    const dest = join(output, name === 'index.html' ? 'klassisch.html' : name)
    assert(!existsSync(dest), 'Kollision beim Zusammenstellen der Website: ' + name)
    cpSync(join(legacy, name), dest, { recursive: true, force: false, errorOnExist: true })
  }
}

async function buildPages() {
  const url = pagesURL()
  for (const key of [
    'ARVE_BRAND_FILE',
    'ARVE_CONTENT',
    'ARVE_LIBRARY',
    'ARVE_STUDIO_ORIGIN',
    'ARVE_PORTAL_CONTENT',
    'ARVE_PORTAL',
    'ARVE_REFERENCES_FILE',
    'ARVE_RELEASE_REFERENCES_FILE',
  ])
    assert(!process.env[key], key + ' darf den öffentlichen Pages-Build nicht verändern.')
  const handbook = publicReference()
  const refs = mkdtempSync(join(tmpdir(), 'arve-pages-'))
  try {
    process.env.ARVE_RELEASE_REFERENCES_FILE = join(refs, 'approved.json')
    process.env.ARVE_PORTAL_CONTENT = JSON.stringify({ shadcn: source })
    const library = 'bibliotheken/shadcn'
    const start = handbook.pages.find((p) => p.role === 'home').docsId
    writeFileSync(
      process.env.ARVE_RELEASE_REFERENCES_FILE,
      JSON.stringify([{ id: 'shadcn', title: 'shadcn', start, url: new URL(library, url).href }]),
    )
    const withLegacy = process.argv.includes('--with-legacy')
    if (withLegacy) prepareArchive()
    await buildPortal('release', output, './storybook/', { withLegacy, showcase:true })
    await buildShowcase(join(output,'studio-demo'))
    buildHost('release', join(output, 'storybook'))
    prepare()
    execFileSync(
      join(root, 'node_modules/.bin/storybook'),
      ['build', '-o', join(output, library), '--disable-telemetry'],
      { cwd: system, stdio: 'inherit' },
    )
    // Composition probes both index names and optional ref metadata on static hosts.
    const directory = join(output, library)
    if (!existsSync(join(directory, 'stories.json')))
      cpSync(join(directory, 'index.json'), join(directory, 'stories.json'))
    if (!existsSync(join(directory, 'metadata.json'))) writeFileSync(join(directory, 'metadata.json'), '{}\n')
    // Storybook 11 resolves static service requests relative to the manager.
    // Mirror this publication's single library without overwriting host services.
    cpSync(join(directory, 'services'), join(output, 'storybook/services'), {
      recursive: true,
      force: false,
    })
    if (withLegacy) addLegacy()
    writeFileSync(join(output, '.nojekyll'), '')
    const entries = routes(handbook)
    writeLinks(output, entries)
    console.log(url.href, entries.length, 'Direktlinks · Nur lesen ·', output)
  } finally {
    rmSync(refs, { recursive: true })
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await buildPages()
