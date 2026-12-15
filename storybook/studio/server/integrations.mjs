import { readFileSync } from 'node:fs'
import { check, digest, StudioError } from './files.mjs'

// Operators supply the credential file and rotate its contents outside the handbook.
export const credential = (file) => () => {
  const value = readFileSync(file, 'utf8').trim()
  check(value.length >= 16 && !/[\s\0]/.test(value), 'Dienstzugang ist nicht verfügbar.', 503)
  return value
}
function gateway({ url, tokenFile }, context) {
  const address = new URL(url)
  check(
    address.protocol === 'https:' || (address.protocol === 'http:' && address.hostname === '127.0.0.1'),
    'Externe Dienste benötigen HTTPS.',
  )
  check(!address.username && !address.password && !address.search && !address.hash, 'Ungültiges Dienstziel.')
  const token = credential(tokenFile)
  return async (action, payload, key) => {
    try {
      const reply = await fetch(address, {
        method: 'POST',
        redirect: 'error',
        signal: AbortSignal.timeout(10000),
        headers: {
          'content-type': 'application/json',
          authorization: 'Bearer ' + token(),
          ...(key ? { 'idempotency-key': key } : {}),
        },
        body: JSON.stringify({ ...context, action, ...payload }),
      })
      check(reply.ok, 'Externer Dienst hat die Aktion abgelehnt.', 503)
      const chunks = []
      let size = 0
      for await (const chunk of reply.body) {
        size += chunk.length
        check(size < 65536, 'Dienstantwort zu gross.', 503)
        chunks.push(chunk)
      }
      const data = JSON.parse(Buffer.concat(chunks).toString())
      check(
        data.project === context.project && data.system === context.system,
        'Unpassende Dienstantwort.',
        503,
      )
      return data
    } catch {
      throw new StudioError('Externe Bestätigung fehlt. Der Vorgang kann erneut geprüft werden.', 503)
    }
  }
}

export function providerAdapter(settings, context) {
  const call = gateway(settings, context)
  return {
    identity: digest(settings.url),
    async submit(proposal, user, draft, op) {
      const reply = await call(
        'submit',
        {
          ...proposal,
          actor: user.id,
          draft: draft.id,
          reviewers: draft.members,
          approvals: draft.approvals,
          scope: draft.confirmed,
        },
        op,
      )
      check(
        reply.commit === proposal.commit &&
          reply.expected === proposal.expected &&
          typeof reply.id === 'string' &&
          /^[a-zA-Z0-9._-]{1,120}$/.test(reply.id),
        'Antrag wurde nicht für den geprüften Stand bestätigt.',
        409,
      )
      return { id: reply.id, message: 'Antrag ' + reply.id + ' · externe Prüfung ausstehend.' }
    },
    async status(proposal, draft) {
      const reply = await call('status', {
        id: proposal.id,
        draft: draft.id,
        commit: proposal.commit,
        expected: proposal.expected,
      })
      const matches = Boolean(
        proposal.id &&
        reply.id === proposal.id &&
        reply.commit === proposal.commit &&
        reply.expected === proposal.expected,
      )
      const approved = Boolean(
        matches &&
        reply.state === 'merged' &&
        reply.checksPassed === true &&
        reply.permissionsVerified === true &&
        reply.humanApproval === true &&
        reply.scope === draft.confirmed,
      )
      const message =
        matches && reply.state === 'closed'
          ? 'Antrag extern geschlossen.'
          : reply.state === 'blocked'
            ? 'Schutzregeln verhindern die Integration.'
            : 'Externe Prüfung noch nicht bestätigt.'
      return { approved, message, closed: matches && reply.state === 'closed' }
    },
  }
}

export function deploymentAdapter(settings, context) {
  const call = gateway(settings, context)
  const deploy = async (draft) => {
    const revision = draft.integrated
    const key = digest([context, revision, draft.id])
    const payload = { draft: draft.id, revision, commit: draft.commit, operation: key }
    let accepted = false
    try {
      const reply = await call('deploy', payload, key)
      accepted = reply.accepted === true && reply.revision === revision
    } catch {}
    // A response can be lost after activation. Only an independent read can attest the active output.
    try {
      const state = await call('active', payload)
      if (state.active === revision && (!draft.commit || state.commit === draft.commit))
        return { active: revision, at: new Date().toISOString() }
      const previous = /^[a-f0-9]{64}$/.test(state.active) ? state.active : undefined
      if (accepted && state.state === 'pending') return { waiting: true, previous }
      return {
        previous,
        error: previous
          ? 'Die bisherige Ausgabe ist weiterhin aktiv. Bitte die Auslieferung erneut prüfen.'
          : 'Die angeforderte Ausgabe ist nicht bestätigt. Bitte die Auslieferung erneut prüfen.',
      }
    } catch {}
    return { error: 'Der aktive Stand ist nicht bestätigt. Bitte die Auslieferung erneut prüfen.' }
  }
  deploy.isActive = async (draft) => {
    const payload = {
      draft: draft.id,
      revision: draft.integrated,
      commit: draft.commit,
      operation: digest([context, draft.integrated, draft.id]),
    }
    const state = await call('active', payload)
    return state.active === payload.revision && (!payload.commit || state.commit === payload.commit)
  }
  return deploy
}
