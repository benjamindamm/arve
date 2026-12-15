import { createHash } from 'node:crypto'

// Keep the serialized order compatible with existing personal review notes.
export function reviewStamp(
  release: string,
  systemUpdatedAt: string,
  published: unknown,
  draft: unknown,
  path: string,
  links: (string | number)[][],
) {
  if (!release.trim()) throw new Error('Der Renderer-Stand fehlt.')
  return createHash('sha256')
    .update(JSON.stringify([release, systemUpdatedAt, published, draft, path, links]))
    .digest('hex')
}
