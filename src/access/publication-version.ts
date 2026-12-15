import { APIError, type PayloadRequest } from 'payload'
import { verifyWrite } from '../editorial/operations'
import { PublicationError, type Kind } from '../editorial/publication'
export async function writtenVersion(req: PayloadRequest, kind: Kind, doc: Record<string, unknown>) {
  try {
    const result = await verifyWrite(
      {
        async latest(collection, id) {
          return (
            await req.payload.findVersions({
              collection,
              where: { and: [{ parent: { equals: id } }, { latest: { equals: true } }] },
              limit: 2,
              depth: 0,
              overrideAccess: true,
              req,
            })
          ).docs.map((row) => ({ id: Number(row.id), parent: row.parent, version: { ...row.version } }))
        },
      },
      kind,
      doc,
    )
    return {
      ...result,
      stored: result.stored as typeof doc & { publication?: { reviewedHash?: string; proof?: any } },
    }
  } catch (error) {
    if (error instanceof PublicationError) throw new APIError(error.message, error.status)
    throw error
  }
}
