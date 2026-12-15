import config from '@payload-config'
import { getPayload } from 'payload'
import { isAdministrator, systemIDs } from './permissions'

export async function editorialSession(headers: Headers) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers })
  return user && (isAdministrator(user) || systemIDs(user, 'author').length > 0) ? { payload, user } : null
}
