import { PublicationError, contentHash } from './publication'
import type { parseAction } from '../docs/review/action'

type EditorialPage = {
  _status?: string | null
  editorialStatus?: string | null
  publication?: { reviewedHash?: string | null } | null
}
export interface EditorialTransaction<T extends EditorialPage> {
  read(): Promise<{ stamp: string; page: T; needsReview?: boolean } | undefined>
  save(data: {
    _status: 'draft' | 'published'
    editorialStatus?: 'checked' | 'clarify' | 'draft'
    editorialNote?: string
  }): Promise<T>
}
export interface EditorialStore<T extends EditorialPage> {
  transaction(id: number, operation: (tx: EditorialTransaction<T>) => Promise<void>): Promise<void>
}
export async function decidePage<T extends EditorialPage>(
  store: EditorialStore<T>,
  id: number,
  input: NonNullable<ReturnType<typeof parseAction>>,
) {
  return store.transaction(id, async (tx) => {
    const stand = await tx.read()
    if (!stand || stand.stamp !== input.stamp || stand.page._status !== 'draft')
      throw new PublicationError(
        'Die Fassung hat sich geändert. Bitte neu laden und erneut vergleichen.',
        409,
      )
    const page = stand.page,
      hash = contentHash('pages', page)
    if (input.action === 'clarify') {
      await tx.save({ _status: 'draft', editorialStatus: 'clarify', editorialNote: input.note })
      return
    }
    if (stand.needsReview) {
      if (input.action !== 'approve')
        throw new PublicationError('Bitte die geänderte Ausgabe zuerst erneut freigeben.', 409)
      await tx.save({ _status: 'draft', editorialStatus: 'draft' })
    }
    const checked =
      !stand.needsReview && page.editorialStatus === 'checked' && page.publication?.reviewedHash === hash
    const reviewed = checked ? page : await tx.save({ _status: 'draft', editorialStatus: 'checked' })
    if (reviewed.editorialStatus !== 'checked' || reviewed.publication?.reviewedHash !== hash)
      throw new PublicationError('Die Freigabe passt nicht zur geprüften Fassung.', 409)
    if (input.action === 'publish') {
      const live = await tx.save({ _status: 'published' })
      if (live._status !== 'published' || contentHash('pages', live) !== hash)
        throw new PublicationError('Die Fassung stimmt nicht mehr überein. Bitte erneut prüfen.', 409)
    }
  })
}
