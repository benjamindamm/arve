import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { buildComponentPage } from './component-pages'
import { contractArtifactPath } from '../contracts/catalog'

export async function componentArtifactResponse(page: Awaited<ReturnType<typeof buildComponentPage>> | null, name: string | null, displayInline: boolean) {
  const artifact = page?.contractArtifacts.find(file => file.path === name)
  const contract = page?.contract
  if (!contract || !artifact || !name || name.includes('\\') || name.split('/').some(part => !part || part === '.' || part === '..')) return new Response('Not found', { status: 404 })
  let bytes: Uint8Array
  if (page.contractAssetSetId) {
    const {readContractAssetFile} = await import('../contracts/payload/page-asset-file')
    const loaded = await readContractAssetFile(page.contractAssetSetId, name)
    if (!loaded) return new Response('Artifact unavailable', { status: 404 })
    bytes = loaded.bytes
  } else {
    const text = contract.files[name]
    if (text) bytes = Buffer.from(text.content, 'utf8')
    else {
      if (!/^[a-z][a-z0-9-]*$/.test(contract.library) || !/^[a-f0-9]{64}$/.test(contract.revision)) return new Response('Not found', { status: 404 })
      const filename = contractArtifactPath(contract, name)
      if (!filename) return new Response('Artifact unavailable', { status: 404 })
      try { bytes = await readFile(/*turbopackIgnore: true*/ filename) }
      catch { return new Response('Artifact unavailable', { status: 404 }) }
    }
  }
  if (createHash('sha256').update(bytes).digest('hex') !== artifact.sha256) return new Response('Artifact integrity check failed', { status: 500 })
  const inline = displayInline && name.endsWith('.png') && Buffer.from(bytes).subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))
  return new Response(new Uint8Array(bytes), { headers: {
    'Content-Type': inline ? 'image/png' : 'application/octet-stream',
    'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(path.posix.basename(name))}`,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
  } })
}

export function inlineStyleAsset(response: Response, name: string) {
  if (!response.ok) return response
  const extension = name.split('.').pop()?.toLowerCase()
  const types: Record<string,string> = {css:'text/css; charset=utf-8',woff:'font/woff',woff2:'font/woff2',ttf:'font/ttf',otf:'font/otf'}
  if (!extension || !types[extension]) return response
  const headers = new Headers(response.headers)
  headers.set('Content-Type', types[extension])
  headers.set('Content-Disposition', 'inline')
  return new Response(response.body, { headers })
}
