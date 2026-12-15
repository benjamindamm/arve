import React, { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
export { label, Status } from '../../view/Editorial'

export function statusFor(row, mode) {
  if (!row) return
  const field = { target: 'original', incoming: 'proposed', base: 'baseline' }[mode] ?? 'status'
  return row[field] ?? 'unassigned'
}
export const roles = {
  author: 'Autor',
  reviewer: 'Prüfung',
  agent: 'Agent',
  admin: 'Administration',
  publisher: 'Herausgeber',
  reader: 'Leser',
}
export const types = {
  overview: 'Übersicht',
  component: 'Komponente',
  layout: 'Layout',
  pattern: 'Pattern',
  foundation: 'Grundlage',
  guide: 'Leitfaden',
}
export const date = (value) =>
  value
    ? new Date(value).toLocaleString('de-CH', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '–'
export function IconButton({ title, children, ...props }) {
  return (
    <button type="button" className="icon" title={title} aria-label={title} {...props}>
      {children}
    </button>
  )
}
export function Dialog({ title, children, close, wide = false }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      aria-label={title}
      className={wide ? 'wide' : ''}
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          close()
        }
      }}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="modal">
        <header>
          <h2>{title}</h2>
          <IconButton title="Schliessen" onClick={close}>
            <X />
          </IconButton>
        </header>
        {children}
      </div>
    </dialog>
  )
}
export const picture = (view, side, path) =>
  '/api/image?' + new URLSearchParams({ draft: view.draft.id, side, stamp: view.versions[side]?.stamp, path })
export async function api(action, payload = {}) {
  const response = await fetch('/api/' + action, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json', 'x-arve-studio': '1' },
    body: JSON.stringify(payload),
    cache: 'no-store',
  })
  const value = await response.json()
  if (!response.ok)
    throw Object.assign(Error(value.message), {
      status: response.status,
      demo: value.demo,
      request: value.request,
    })
  return value
}
export const op = () => crypto.randomUUID()
export function Notice({ children, bad = false }) {
  return (
    <p className={bad ? 'notice bad' : 'notice'} role={bad ? 'alert' : 'status'}>
      {children}
    </p>
  )
}
