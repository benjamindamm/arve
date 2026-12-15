'use client'
import { useDocumentInfo, useField, useForm } from '@payloadcms/ui'
import { useState } from 'react'

export function Revision({ path }: { path: string }) {
  const { id, collectionSlug } = useDocumentInfo()
  const { getData } = useForm()
  const { value, setValue } = useField<string>({ path })
  const [comparison, show] = useState<{ current: any; local: any } | null>(null)
  const [error, fail] = useState(false)
  if (!id) return null
  async function compare() {
    try {
      const response = await fetch('/api/' + collectionSlug + '/' + id + '?draft=true&depth=0', {
        cache: 'no-store',
      })
      if (!response.ok) throw Error()
      show({ current: await response.json(), local: getData() })
      fail(false)
    } catch {
      fail(true)
    }
  }
  return (
    <details style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
      <summary>Ausgangsfassung vergleichen</summary>
      <button type="button" onClick={compare}>
        Aktuelle Fassung laden
      </button>
      {error && <p role="alert">Fassung konnte nicht geladen werden.</p>}
      {comparison && (
        <>
          <p>
            Übertrage gewünschte Änderungen in das Formular. Deine Eingaben bleiben beim Vergleich erhalten.
          </p>
          {Object.keys(comparison.local)
            .filter(
              (key) =>
                !['publication', path, 'updatedAt', 'createdAt'].includes(key) &&
                JSON.stringify(comparison.local[key]) !== JSON.stringify(comparison.current[key]),
            )
            .map((key) => (
              <details key={key}>
                <summary>{key}</summary>
                {(['current', 'local'] as const).map((side) => (
                  <div key={side}>
                    {side === 'current' ? 'Gespeichert' : 'Meine Eingabe'}
                    <pre style={{ whiteSpace: 'pre-wrap' }}>
                      {JSON.stringify(comparison[side][key], null, 2)}
                    </pre>
                  </div>
                ))}
              </details>
            ))}
          <button
            type="button"
            disabled={value === comparison.current.updatedAt}
            onClick={() => {
              setValue(comparison.current.updatedAt)
              show(null)
            }}
          >
            Geprüfte Fassung als Basis übernehmen
          </button>
        </>
      )}
    </details>
  )
}
