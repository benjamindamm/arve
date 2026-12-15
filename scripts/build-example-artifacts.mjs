import {createHash} from 'node:crypto'
import {cp, mkdir, readFile, readdir, rm, stat} from 'node:fs/promises'
import {spawnSync} from 'node:child_process'
import path from 'node:path'

/**
 * Build static example artifacts from package metadata.
 *
 * A package declares exactly one source:
 *   "static": {"image": "examples/shadcn-examples", "root": "/usr/share/nginx/html"}
 *   "static": {"directory": "examples/pure-html/dist"}
 *
 * The Dockerfile (or the ready directory) is the only build truth. Arve does not
 * know a framework: it builds, extracts the web root and stores the bytes under
 * `.runtime/examples/<id>/<version>/`.
 */

const root = process.cwd()
const packagesRoot = path.join(root, 'extension-packages')
// The static site has a fresh staging directory. Keep its artifacts separate
// from older versions and local packages served by the running example host.
const outputRoot = path.join(root, process.env.ARVE_STATIC_EXPORT === '1' ? '.runtime/static-site/examples' : '.runtime/examples')
const basePath = (process.env.ARVE_BASE_PATH ?? '/arve').replace(/\/+$/, '')
if (!/^(?:\/[a-zA-Z0-9_-]+)*$/.test(basePath)) throw Error('Invalid ARVE_BASE_PATH')

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {stdio: 'inherit', ...options})
  if (result.error) throw result.error
  if (result.status !== 0) throw Error(`${command} ${args.join(' ')} failed with status ${result.status}`)
  return result
}

function runCapture(command, args) {
  const result = spawnSync(command, args, {encoding: 'utf8'})
  if (result.error) throw result.error
  if (result.status !== 0) throw Error(`${command} ${args.join(' ')} failed: ${result.stderr?.trim()}`)
  return result.stdout.trim()
}

function inside(relative, parent) {
  const target = path.resolve(root, relative)
  return target === parent || target.startsWith(parent + path.sep)
}

async function walk(directory) {
  const files = []
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const filename = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...await walk(filename))
    else if (entry.isFile()) files.push(filename)
  }
  return files
}

async function readManifests() {
  const manifests = []
  for (const packageEntry of await readdir(packagesRoot, {withFileTypes: true})) {
    if (!packageEntry.isDirectory()) continue
    for (const versionEntry of await readdir(path.join(packagesRoot, packageEntry.name), {withFileTypes: true})) {
      if (!versionEntry.isDirectory()) continue
      const filename = path.join(packagesRoot, packageEntry.name, versionEntry.name, 'manifest.json')
      manifests.push({manifest: JSON.parse(await readFile(filename, 'utf8')), filename})
    }
  }
  return manifests
}

async function extractImage(manifest, target) {
  const context = path.resolve(root, manifest.static.image)
  if (!inside(manifest.static.image, root)) throw Error(`Static image context leaves the repository: ${manifest.static.image}`)
  const dockerfile = path.join(context, 'Dockerfile')
  if (!(await stat(dockerfile).catch(() => null))) throw Error(`Static image context has no Dockerfile: ${manifest.static.image}`)
  const tag = `arve-example-${manifest.id}:${manifest.version}`.toLowerCase()
  const exampleBase = `${basePath}/examples/${manifest.id}/${manifest.version}/`
  run('docker', ['build', '--build-arg', `ARVE_EXAMPLE_BASE=${exampleBase}`, '-t', tag, context])
  const container = runCapture('docker', ['create', tag]).split('\n').pop()
  if (!container) throw Error(`docker create returned no container for ${tag}`)
  try {
    const webRoot = manifest.static.root ?? '/usr/share/nginx/html'
    run('docker', ['cp', `${container}:${webRoot}/.`, target])
  } finally {
    spawnSync('docker', ['rm', '-f', container], {stdio: 'ignore'})
  }
}

async function extractDirectory(manifest, target) {
  if (!inside(manifest.static.directory, root)) throw Error(`Static directory leaves the repository: ${manifest.static.directory}`)
  const source = path.resolve(root, manifest.static.directory)
  if (!(await stat(source).catch(() => null))) throw Error(`Static directory is missing: ${manifest.static.directory}`)
  await cp(source, target, {recursive: true})
}

const artifacts = []
for (const {manifest,filename} of await readManifests()) {
  if (!manifest.static) continue
  const target = path.join(outputRoot, manifest.id, manifest.version)
  await rm(target, {recursive: true, force: true})
  await mkdir(target, {recursive: true})
  if (manifest.static.image) {
    if (spawnSync('docker', ['--version'], {stdio: 'ignore'}).status !== 0) throw Error('Docker is required for static image artifacts.')
    await extractImage(manifest, target)
  } else if (manifest.static.directory) {
    await extractDirectory(manifest, target)
  } else {
    throw Error(`Static artifact of ${manifest.id}@${manifest.version} has neither image nor directory.`)
  }
  if (!(await stat(path.join(target, 'index.html')).catch(() => null))) throw Error(`Static artifact has no index.html: ${manifest.id}@${manifest.version}`)
  const files = await walk(target)
  const manifestHash=createHash('sha256').update(await readFile(filename)).digest('hex')
  const digest=createHash('sha256')
  for(const file of files.sort()){
    const bytes=createHash('sha256').update(await readFile(file)).digest('hex')
    digest.update(JSON.stringify([path.relative(target,file),bytes]))
  }
  artifacts.push({manifestHash,sha256:digest.digest('hex'),packageId: manifest.id, version: manifest.version, files: files.length, bytes: (await Promise.all(files.map(async file => (await stat(file)).size))).reduce((sum, size) => sum + size, 0)})
}

console.log(JSON.stringify({status: 'PASS', basePath, artifacts}, null, 2))
