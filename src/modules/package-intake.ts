import {readdir, readFile, realpath, stat} from 'node:fs/promises'
import {join, resolve, sep} from 'node:path'
import {manifestHash, validateManifest, type PackageManifest} from './packages'

export class PackageIntakeError extends Error {}
export type LoadedPackage = {manifest: PackageManifest; manifestHash: string; directory: string}
export type PackageBinding = {packageId: string; packageVersion: string; entryId: string}
export type PackageResolution = {state: 'enabled' | 'unavailable' | 'blocked'; origin?: string; renderUrl?: string; entry?: PackageManifest['entries'][number]}

async function contained(root: string, file: string) {
  const rootReal = await realpath(root)
  const fileReal = await realpath(file)
  return fileReal === rootReal || fileReal.startsWith(rootReal + sep)
}

/** Read-only intake: `<packageId>/<version>/manifest.json`, realpath-contained and fully validated. */
export async function loadPackages(root: string): Promise<LoadedPackage[]> {
  const packages: LoadedPackage[] = []
  const seen = new Set<string>()
  for (const packageEntry of await readdir(root, {withFileTypes: true})) {
    if (!packageEntry.isDirectory()) throw new PackageIntakeError(`Unerwarteter Eintrag im Paketverzeichnis: ${packageEntry.name}`)
    for (const versionEntry of await readdir(join(root, packageEntry.name), {withFileTypes: true})) {
      if (!versionEntry.isDirectory()) throw new PackageIntakeError(`Unerwarteter Eintrag: ${packageEntry.name}/${versionEntry.name}`)
      const file = join(root, packageEntry.name, versionEntry.name, 'manifest.json')
      if (!(await contained(root, file))) throw new PackageIntakeError(`Pfad verlässt das Paketverzeichnis: ${packageEntry.name}/${versionEntry.name}`)
      const bytes = await readFile(file)
      let value: unknown
      try {
        value = JSON.parse(bytes.toString('utf8'))
      } catch {
        throw new PackageIntakeError(`${packageEntry.name}/${versionEntry.name}: Ungültiges JSON.`)
      }
      const manifest = validateManifest(value)
      if (manifest.id !== packageEntry.name || manifest.version !== versionEntry.name) throw new PackageIntakeError(`Manifest passt nicht zum Verzeichnis ${packageEntry.name}/${versionEntry.name}.`)
      const key = `${manifest.id}@${manifest.version}`
      if (seen.has(key)) throw new PackageIntakeError(`Doppeltes Paket ${key}.`)
      seen.add(key)
      packages.push({manifest, manifestHash: manifestHash(bytes), directory: join(root, packageEntry.name, versionEntry.name)})
    }
  }
  return packages
}

/** Trusted origins are derived from the registered render URLs; no separate allowlist file. */
export function packageOrigins(packages: readonly LoadedPackage[]): string[] {
  return [...new Set(packages.flatMap(loaded => loaded.manifest.entries.map(entry => new URL(entry.renderUrl).origin)))].sort()
}

/** Deployment-controlled package roots: the bundled reference directory plus explicit mount paths. */
export function packageDirectories() {
  const extra = (process.env.ARVE_EXTENSION_PACKAGES ?? '').split(':').filter(Boolean)
  return [resolve('extension-packages'), ...extra.map(directory => resolve(directory))]
}

export async function loadPackagesFromEnv(): Promise<LoadedPackage[]> {
  const packages: LoadedPackage[] = []
  const seen = new Set<string>()
  for (const directory of packageDirectories()) {
    try {
      await stat(directory)
    } catch {
      continue
    }
    for (const loaded of await loadPackages(directory)) {
      const key = `${loaded.manifest.id}@${loaded.manifest.version}`
      if (seen.has(key)) throw new PackageIntakeError(`Doppeltes Paket ${key}.`)
      seen.add(key)
      packages.push(loaded)
    }
  }
  return packages
}

export function resolvePackageBinding(packages: readonly LoadedPackage[], binding: PackageBinding, blockedOrigins: readonly string[] = []): PackageResolution {
  const loaded = packages.find(candidate => candidate.manifest.id === binding.packageId && candidate.manifest.version === binding.packageVersion)
  if (!loaded) return {state: 'unavailable'}
  const entry = loaded.manifest.entries.find(candidate => candidate.id === binding.entryId)
  if (!entry) return {state: 'unavailable'}
  const origin = new URL(entry.renderUrl).origin
  if (blockedOrigins.includes('*') || blockedOrigins.includes(origin)) return {state: 'blocked', origin, renderUrl: entry.renderUrl, entry}
  return {state: 'enabled', origin, renderUrl: entry.renderUrl, entry}
}
