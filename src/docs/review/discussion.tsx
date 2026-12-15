'use client'
import { useState } from 'react'
import type { Detail } from './model'
import type { ReviewMessage } from '../../payload-types'

export function Discussion({ detail }: { detail: Detail }) {
  const [items, set] = useState<ReviewMessage[]>([])
  const [message, write] = useState('')
  const [error, fail] = useState('')
  const [thread, choose] = useState('')
  const [kind, select] = useState('comment')
  const { id, date } = detail.row
  const api = '/api/review-messages'
  async function load() {
    try {
      const res = await fetch(api + '?where[page][equals]=' + id + '&depth=0&sort=id&pagination=false', {
        cache: 'no-store',
      })
      if (!res.ok) throw Error()
      set((await res.json()).docs)
      fail('')
    } catch {
      fail('Gespräch konnte nicht geladen werden.')
    }
  }
  async function send() {
    try {
      const res = await fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page: id,
          revision: date,
          message,
          kind,
          thread: thread ? Number(thread) : null,
        }),
      })
      if (!res.ok) throw Error()
      write('')
      await load()
    } catch {
      fail('Beitrag konnte nicht gespeichert werden. Bitte prüfe Fassung und Berechtigung.')
    }
  }
  return (
    <details
      onToggle={(e) => {
        if (e.currentTarget.open) void load()
      }}
      style={{ overflowWrap: 'anywhere' }}
    >
      <summary>Gemeinsames Gespräch</summary>
      {items.map((item) => (
        <p key={item.id}>
          #{item.id} · Konto {item.actorID} · Version {item.versionID}{' '}
          {item.thread ? ' ↳ #' + item.thread : ''} ·{' '}
          {
            (
              {
                reply: 'Antwort',
                comment: 'Kommentar',
                assign: 'Auftrag',
                resolve: 'Erledigt',
                question: 'Rückfrage',
              } as Record<string, string>
            )[item.kind]
          }
          <br />
          {item.message}
        </p>
      ))}
      <label>
        Gespräch{' '}
        <select
          value={thread}
          onChange={(e) => {
            choose(e.target.value)
            select(e.target.value ? 'reply' : 'comment')
          }}
        >
          <option value="">Neu</option>
          {items
            .filter((i) => !i.thread)
            .map((i) => (
              <option key={i.id} value={i.id}>
                #{i.id}
              </option>
            ))}
        </select>
      </label>
      <label>
        Beitrag{' '}
        <select value={kind} onChange={(e) => select(e.target.value)}>
          {thread ? (
            <>
              <option value="reply">Antwort</option>
              {detail.canDecide && <option value="resolve">Erledigt</option>}
            </>
          ) : (
            <>
              <option value="comment">Kommentar</option>
              <option value="question">Rückfrage</option>
              {detail.canDecide && <option value="assign">Auftrag</option>}
            </>
          )}
        </select>
      </label>
      <textarea
        aria-label="Gemeinsamer Beitrag"
        value={message}
        maxLength={3000}
        style={{ width: '100%' }}
        onChange={(e) => write(e.target.value)}
      />
      <button disabled={!message.trim()} onClick={send}>
        Beitrag speichern
      </button>
      {error && <p role="alert">{error}</p>}
    </details>
  )
}
