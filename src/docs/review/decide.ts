import { commitTransaction, createLocalReq, initTransaction, killTransaction, APIError } from 'payload'
import { lockPages } from '../../access/transaction-lock'
import { decidePage } from '../../editorial/decisions'
import { PublicationError } from '../../editorial/publication'
import { hasSystemRole } from '../../editorial/roles'
import { currentReview, type Session } from './data'
import type { parseAction } from './action'
import type { Page } from '../../payload-types'

export async function decide(
  session: Session,
  id: number,
  input: NonNullable<ReturnType<typeof parseAction>>,
  headers?: Headers,
) {
  const { payload, user } = session
  await decidePage<Page>(
    {
      async transaction(pageID, operation) {
        const req = await createLocalReq({ user, req: { headers } }, payload)
        try {
          if (!(await initTransaction(req))) throw Error('Missing transaction')
          await lockPages(req, pageID)
          await operation({
            async read() {
              const stand = await currentReview(session, pageID, req)
              if (
                !stand ||
                !hasSystemRole(user, stand.page.designSystem, 'publisher') ||
                user.accountKind !== 'human'
              )
                throw new APIError('Keine Berechtigung für diese Entscheidung.', 403)
              return stand
            },
            save: (data) =>
              payload.update({
                collection: 'pages',
                id: pageID,
                depth: 0,
                user,
                overrideAccess: false,
                req,
                draft: data._status === 'draft',
                data: data as Partial<Page>,
              }),
          })
          await commitTransaction(req)
        } catch (error) {
          await killTransaction(req)
          if (error instanceof PublicationError) throw new APIError(error.message, error.status)
          throw error
        }
      },
    },
    id,
    input,
  )
}
