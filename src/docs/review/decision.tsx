'use client'
import { useRef, useState } from 'react'
import type { Detail } from './model'
import { localDate } from './model'
import type { Action } from './action'

const labels = { publish: 'Jetzt veröffentlichen', approve: 'Nur freigeben', clarify: 'Änderungen anfordern' }
export function DecisionDialog({
  detail,
  stand,
  ready,
  warnings,
}: {
  detail: Detail
  stand: string
  ready: boolean
  warnings: string[]
}) {
  const { row, draft, published } = detail
  const dialog = useRef<HTMLDialogElement>(null)
  const [action, choose] = useState<Action>('publish')
  const [note, setNote] = useState('')
  const [saving, busy] = useState(false)
  const [error, fail] = useState('')
  const [done, finish] = useState(false)
  if (!draft) return null
  const approved = row.editorial === 'Freigegeben'
  const confirm = action === 'publish' && !approved ? 'Freigeben und veröffentlichen' : labels[action]
  async function submit() {
    if (saving || done || stand) return
    busy(true)
    fail('')
    try {
      const res = await fetch('/redaktion/aenderungen/' + row.id + '/entscheidung', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stamp: row.stamp, action, note }),
      })
      const result = await res.json()
      if (!res.ok || result.action !== action) {
        fail(result.message || 'Bitte lade die Seite neu und prüfe den Stand.')
        return
      }
      finish(true)
    } catch {
      fail('Die Antwort fehlt. Bitte lade die Seite neu und prüfe den Stand.')
    } finally {
      busy(false)
    }
  }
  const messages = {
    publish: published
      ? 'Der Entwurf ersetzt die bisherige öffentliche Fassung im Portal und im MCP. Die alte Fassung bleibt im Versionsverlauf.'
      : 'Die Seite wird erstmals im Portal und im MCP öffentlich.',
    approve: 'Die Fassung bleibt als Entwurf gespeichert. Du kannst sie später unverändert veröffentlichen.',
    clarify: 'Die Redaktion erhält deinen Hinweis im CMS. Der Entwurf bleibt offen.',
  }
  return (
    <>
      <button
        className="rv-primary"
        onClick={() => {
          fail('')
          choose('publish')
          dialog.current?.showModal()
        }}
      >
        {approved ? 'Veröffentlichen…' : 'Entwurf übernehmen…'}
      </button>
      <dialog
        className="rv-decision"
        ref={dialog}
        aria-labelledby="decision-title"
        onCancel={(e) => {
          if (saving || done) e.preventDefault()
        }}
      >
        {done ? (
          <>
            <h2 id="decision-title">
              {action === 'publish'
                ? 'Fassung veröffentlicht'
                : action === 'approve'
                  ? 'Entwurf freigegeben'
                  : 'Änderungen angefordert'}
            </h2>
            <p role="status">
              {row.title} ·{' '}
              {action === 'publish'
                ? 'Die neue Fassung ist jetzt öffentlich.'
                : published
                  ? 'Die öffentliche Seite bleibt unverändert.'
                  : 'Die Seite bleibt unveröffentlicht.'}
            </p>
            <div className="rv-actions">
              {action === 'publish' && row.path && <a href={row.path}>Seite ansehen ↗</a>}
              <button className="rv-primary" onClick={() => location.reload()}>
                Zurück zum Vergleich
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 id="decision-title">Was soll mit dem Entwurf geschehen?</h2>
            <p>
              <strong>{row.title}</strong> · {row.system} · {localDate(draft.date)}
            </p>
            <fieldset disabled={saving}>
              <legend>Entscheidung für diese Fassung</legend>
              {(['publish', 'approve', 'clarify'] as const).map((a) =>
                a === 'approve' && approved ? null : (
                  <label className="rv-choice" key={a}>
                    <input
                      type="radio"
                      name="action"
                      checked={action === a}
                      onChange={() => {
                        choose(a)
                        fail('')
                      }}
                    />
                    <span>
                      <strong>{a === 'publish' ? 'Entwurf veröffentlichen' : labels[a]}</strong>
                      <small>{messages[a]}</small>
                    </span>
                  </label>
                ),
              )}
            </fieldset>
            {action === 'clarify' ? (
              <label>
                Was muss sich ändern?
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  maxLength={2000}
                  required
                />
                <small>
                  Ersetzt den redaktionellen Hinweis. Dieser kann bei einer späteren Veröffentlichung
                  öffentlich erscheinen.
                </small>
              </label>
            ) : (
              <>
                {detail.editorialNote && <p>Redaktioneller Hinweis · {detail.editorialNote}</p>}
                {warnings.length > 0 && (
                  <details className="rv-warning">
                    <summary>{warnings.length} Hinweise zum Vergleich</summary>
                    {warnings.map((w, i) => (
                      <p key={i}>{w}</p>
                    ))}
                  </details>
                )}
                {!ready && <p>Die Vorschau ist noch nicht vollständig geladen.</p>}
              </>
            )}
            {(stand || error) && (
              <p role="alert">
                {stand || error} <a href="">Neu laden</a>
              </p>
            )}
            <div className="rv-actions">
              <button disabled={saving} onClick={() => dialog.current?.close()}>
                Abbrechen
              </button>
              <button
                className="rv-primary"
                disabled={saving || !!stand || (action === 'clarify' ? !note.trim() : !ready)}
                onClick={submit}
              >
                {saving ? 'Wird gespeichert …' : confirm}
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
