'use client'

import {useAuth, useDocumentInfo} from '@payloadcms/ui'
import {useState} from 'react'

/** Visible only to Arve administrators. The server repeats every check. */
export function SystemDeletePanel() {
  const {id, data} = useDocumentInfo() as {id?: string | number; data?: Record<string, any>}
  const {user} = useAuth() as {user?: Record<string, any> | null}
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  if (!id || user?.isAdministrator !== true) return null
  const slug = String(data?.slug ?? '')
  const remove = async () => {
    if (busy) return
    setBusy(true); setError('')
    try {
      const response = await fetch(`/api/design-systems/${id}/delete`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({confirm}),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result?.errors?.[0]?.message ?? 'Löschen fehlgeschlagen.')
      window.location.href = '/admin/collections/design-systems'
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Löschen fehlgeschlagen.')
      setBusy(false)
    }
  }
  return (
    <div style={{border: '1px solid var(--theme-elevation-150)', borderRadius: 4, padding: '1rem', marginTop: '1rem'}}>
      <h3 style={{marginTop: 0}}>Design-System löschen</h3>
      <p>Entfernt Seiten inklusive Versionen, Implementierungen, Contract-Bindings, Modulkonfiguration, Medien und Benutzerrechte. Die Löschmarke verhindert, dass der Referenz-Seed das System beim nächsten Start wieder anlegt.</p>
      <p>Zum Bestätigen die Systemkennung <strong>{slug}</strong> eingeben.</p>
      <input
        aria-label="Systemkennung zur Bestätigung"
        value={confirm}
        onChange={event => setConfirm(event.target.value)}
        placeholder={slug}
        style={{display: 'block', width: '100%', marginBottom: '.75rem'}}
      />
      {error ? <p role="alert" style={{color: 'var(--theme-error-500)'}}>{error}</p> : null}
      <button type="button" className="btn btn--style-secondary" disabled={busy || confirm !== slug || !slug} onClick={remove}>
        {busy ? 'Wird gelöscht …' : 'Design-System endgültig löschen'}
      </button>
    </div>
  )
}
