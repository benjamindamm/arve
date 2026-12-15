import { continuityStore } from './continuity'
import { pageCheck } from '../editorial/continuity'
import { APIError, type PayloadRequest } from 'payload'
import { assignment, decisionAuthority } from '../editorial/evidence'
import { contentHash, type Kind } from '../editorial/publication'
import { evidenceResolver } from './output-evidence'

export async function attachEvidence(
  req: PayloadRequest,
  kind: Kind,
  system: number,
  original: any,
  data: any,
  restoring: boolean,
  publisher: boolean,
) {
  const user = req.user!
  const merged = { ...original, ...data }
  const changed = restoring || !original || contentHash(kind, original) !== contentHash(kind, merged)
  const order = assignment(user, system)
  if (user.accountKind === 'agent' && !order) throw new APIError('Kein zugewiesener Redaktionsauftrag.', 403)
  if (kind === 'pages') {
    if (
      !publisher &&
      data.editorialAssignee !== undefined &&
      (data.editorialAssignee ?? null) !== (original?.editorialAssignee ?? null)
    )
      throw new APIError('Nur Herausgeber dürfen Aufgaben zuweisen.', 403)
    if (
      !publisher &&
      original?._status === 'draft' &&
      ![original.publication?.authorID, original.editorialAssignee].includes(user.id)
    )
      throw new APIError('Dieser Entwurf ist nicht zugewiesen.', 403)
  }
  const approved = data.editorialStatus === 'checked' && !!data.publication.reviewedHash
  const previous = original?.publication
  const proof = previous?.proof
  const authorID =
    changed &&
    (!original ||
      restoring ||
      contentHash(kind, original) !== contentHash(kind, { ...merged, editorialNote: original.editorialNote }))
      ? user.id
      : previous?.authorID
  data.publication.authorID = authorID ?? null
  const source = original?.updatedAt ?? null
  const base = {
    schema: 1,
    source,
    actorID: user.id,
    accountKind: user.accountKind ?? 'unknown',
    assignment: order ?? proof?.assignment ?? null,
    authorID: authorID ?? null,
  }
  if (!approved) {
    data.publication.proof = base
    return
  }
  const sys = await req.payload.findByID({
    req,
    collection: 'design-systems',
    id: system,
    depth: 0,
    overrideAccess: true,
    select: { fourEyes: true, updatedAt: true },
  })
  const approving = data.publication.reviewedAt !== previous?.reviewedAt
  const exception = decisionAuthority(
    user,
    system,
    authorID,
    !!sys.fourEyes,
    req.headers?.get('x-arve-exception') ?? undefined,
  )
  const output = await (await evidenceResolver(req.payload, system, req))(kind === 'pages' ? merged : {})
  if (output.unresolved.length)
    throw new APIError('Ausgabe nicht nachweisbar: ' + output.unresolved.join(', '), 409)
  const check =
    !approving && kind === 'pages'
      ? pageCheck(original, output, sys.updatedAt, await continuityStore.read())
      : undefined
  if (
    !approving &&
    !(
      check?.valid ??
      (proof?.output?.hash === output.hash &&
        proof?.systemRevision === sys.updatedAt &&
        proof?.approverKind === 'human')
    )
  ) {
    throw new APIError('Ausgabe erneut prüfen. Freigabe zurücksetzen und neu erteilen.', 409)
  }
  data.publication.proof = {
    ...base,
    output,
    systemRevision: sys.updatedAt,
    approverKind: 'human',
    approverID: approving ? user.id : (check?.entry?.approver ?? proof?.approverID),
    continuity: check?.entry && {
      reference: check.entry.reference,
      run: check.entry.run,
      event: check.entry.event,
    },
    exception: exception ?? proof?.exception ?? null,
  }
}
