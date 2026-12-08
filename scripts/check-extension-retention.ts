import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import config from '../src/payload.config'
import {loadPackagesFromEnv, resolvePackageBinding} from '../src/modules/package-intake'

assert(process.env.DATABASE_URI, 'DATABASE_URI required')
const payload = await getPayload({config})
try {
  const packages = await loadPackagesFromEnv()
  const pages = (await payload.find({
    collection: 'pages', draft: false, pagination: false, depth: 0, overrideAccess: true,
    where: {_status: {equals: 'published'}},
  })).docs
  const bindings: {page: string; packageId: string; packageVersion: string; entryId: string; state: string}[] = []
  for (const page of pages) {
    for (const block of (page.content ?? []) as any[]) {
      if (block?.blockType !== 'extensionExample') continue
      const resolution = resolvePackageBinding(packages, {
        packageId: block.packageId, packageVersion: block.packageVersion, entryId: block.entryId,
      })
      bindings.push({page: page.slug, packageId: block.packageId, packageVersion: block.packageVersion, entryId: block.entryId, state: resolution.state})
    }
  }
  const missing = bindings.filter(binding => binding.state !== 'enabled')
  console.log(JSON.stringify({
    status: missing.length ? 'FAIL' : 'PASS',
    pages: pages.length,
    packages: packages.length,
    bindings: bindings.length,
    missing,
    note: 'A missing or incompatible pinned package must remain visible here; the page keeps its stored alternative. No version fallback is performed.',
  }, null, 2))
  if (missing.length) process.exitCode = 1
} finally {
  await payload.destroy()
}
process.exit(process.exitCode ?? 0)
