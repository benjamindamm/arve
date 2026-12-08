import {getPayload} from 'payload'
import config from '@payload-config'
import {sha256, type StoredAssetFile} from '../page-assets'

/** Server-only reader for a published page's database contract files. */
export async function readContractAssetFile(setId: number, pathName: string) {
  const payload = await getPayload({config})
  const set = await payload.findByID({
    collection: 'contract-asset-sets', id: setId, depth: 0, overrideAccess: true, disableErrors: true,
  })
  if (!set || !Array.isArray(set.files)) return undefined
  const file = (set.files as StoredAssetFile[]).find(item => item.path === pathName)
  if (!file) return undefined
  const bytes = file.encoding === 'base64' ? Buffer.from(file.content, 'base64') : Buffer.from(file.content, 'utf8')
  if (sha256(bytes) !== file.sha256) throw new Error('Contract asset integrity check failed')
  return {bytes, mime: file.mime}
}
