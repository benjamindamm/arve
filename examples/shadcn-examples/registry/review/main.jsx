import { useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Badge, Button, Input, Label } from '../../.bound'
import { useArveExtension } from '../../src/protocol'
import '../../src/index.css'
import '../../.bound/layout.css'
import '../site.css'
import './review.css'

const original = 'alex@example.org'

function Contact() {
  const [email, setEmail] = useState(original)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const change = useRef(null)
  const input = useRef(null)
  const started = useRef(false)

  useLayoutEffect(() => {
    if (editing) input.current.focus()
    else if (started.current) change.current.focus()
  }, [editing])

  function cancel() {
    setNotice('Die E-Mail-Adresse bleibt unverändert.')
    setEditing(false)
  }

  function save(event) {
    event.preventDefault()
    const field = input.current
    if (!field.validity.valid) {
      setError('Gib eine vollständige E-Mail-Adresse ein, etwa alex@example.org.')
      field.focus()
      return
    }
    setNotice(field.value === email ? 'Die E-Mail-Adresse bleibt unverändert.' : 'E-Mail-Adresse übernommen.')
    setEmail(field.value)
    setEditing(false)
  }

  return (
    <>
      <dl>
        <div className="review-line"><dt>Name</dt><dd>Alex Beispiel</dd></div>
        <div className="review-line" data-changed={!editing && email !== original}>
          {editing ? (
            <>
              <dt><Label htmlFor="address">E-Mail-Adresse</Label></dt>
              <dd>
                <form noValidate onSubmit={save} onKeyDown={event => {
                  if (event.key === 'Escape') cancel()
                }}>
                  <Input ref={input} id="address" type="email" required autoComplete="off"
                    defaultValue={email} onChange={() => setError('')}
                    aria-invalid={!!error} aria-describedby={error ? 'error' : undefined} />
                  {error && <p id="error" role="alert">{error}</p>}
                  <div className="review-actions">
                    <Button type="submit">Übernehmen</Button>
                    <Button type="button" variant="outline" onClick={cancel}>Abbrechen</Button>
                  </div>
                </form>
              </dd>
            </>
          ) : (
            <>
              <dt>E-Mail-Adresse</dt>
              <dd className="review-value">
                <span id="current">{email}</span>
                {email !== original && <Badge variant="secondary">Geändert</Badge>}
                <Button ref={change} type="button" variant="outline" aria-label="E-Mail-Adresse ändern"
                  aria-describedby="current" onClick={() => {
                    started.current = true
                    setNotice('')
                    setError('')
                    setEditing(true)
                  }}>Ändern</Button>
              </dd>
            </>
          )}
        </div>
      </dl>
      <p role="status">{notice}</p>
    </>
  )
}

function Access() {
  return (
    <>
      <div className="access-title"><strong>Projekt Garten</strong><Badge variant="secondary">Zur Prüfung</Badge></div>
      <dl>
        <div className="review-line"><dt>Vorgeschlagen von</dt><dd>Sam Keller · Projektleitung</dd></div>
        <div className="review-line"><dt>Zugriff für</dt><dd>Alex Beispiel</dd></div>
        <div className="review-line"><dt>Nach der Freigabe</dt><dd>Alex kann den Lageplan und das Protokoll lesen. Bearbeiten bleibt gesperrt.</dd></div>
      </dl>
    </>
  )
}

function Study() {
  useArveExtension()
  return <main className="review-study">{new URLSearchParams(location.search).get('study') === 'access'
    ? <Access /> : <Contact />}</main>
}
createRoot(document.getElementById('root')).render(<Study />)
