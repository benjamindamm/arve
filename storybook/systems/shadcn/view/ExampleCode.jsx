import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react'
import { Check, CodeXml, Copy, Download } from 'lucide-react'
import './example-code.css'

const Syntax = lazy(() => import('./Syntax').catch(() => ({ default: ({ code }) => code })))

async function copy(code) {
  try {
    await navigator.clipboard.writeText(code)
  } catch {
    // Composed Storybooks can run in a cross-origin iframe without Clipboard API access.
    const previous = document.activeElement
    const field = document.createElement('textarea')
    field.value = code
    field.style.cssText = 'position:fixed;left:-9999px;top:0'
    document.body.append(field)
    try {
      field.select()
      if (!document.execCommand('copy')) throw Error('Kopieren nicht erlaubt')
    } finally {
      field.remove()
      previous?.focus({ preventScroll: true })
    }
  }
}

export function ExampleCode({ data, code }) {
  const id = useId()
  const timer = useRef(null)
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const title = data.alternativeTitle || data.title
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyExample() {
    setError('')
    try {
      await copy(code)
      clearTimeout(timer.current)
      setCopied(true)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Kopieren ist hier gesperrt. Markiere den Code und kopiere ihn über das Kontextmenü.')
    }
  }

  async function saveProject() {
    if (busy) return
    setError('')
    setBusy(true)
    try {
      const { download } = await import('./download')
      await download(data, code)
    } catch {
      setError('Das Projekt konnte nicht geladen werden. Bitte versuche es erneut.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="example-code" role="group" aria-label={'Quellcode für ' + title}>
      <div className="example-actions">
        <button type="button" aria-controls={id} aria-expanded={open} onClick={() => setOpen(!open)}>
          <CodeXml aria-hidden="true" />
          {open ? 'Code ausblenden' : 'Code anzeigen'}
        </button>
        {open && (
          <div className="example-files">
            <button type="button" onClick={copyExample} aria-live="polite">
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              {copied ? 'Kopiert' : 'Kopieren'}
            </button>
            <button type="button" onClick={saveProject} aria-disabled={busy} aria-busy={busy}>
              <Download aria-hidden="true" />
              {busy ? 'Lädt …' : 'Projekt (ZIP)'}
            </button>
          </div>
        )}
      </div>
      <div id={id} hidden={!open}>
        {open && (
          <>
            <p>
              <strong>Example.jsx</strong> verwendet React und shadcn/ui mit Base UI. Das ZIP enthält die
              passenden Komponenten, Stile und Schriften.
            </p>
            {error && <p role="alert">{error}</p>}
            <pre className="example-listing" role="region" aria-label={'Code für ' + title} tabIndex={0}>
              <code>
                <Suspense fallback={code}>
                  <Syntax code={code} />
                </Suspense>
              </code>
            </pre>
          </>
        )}
      </div>
    </div>
  )
}
