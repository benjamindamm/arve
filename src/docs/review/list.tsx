'use client'
import { useEffect, useState } from 'react'
import { localDate, type Row } from './model'
const base = '/redaktion/aenderungen'
const filters = [
  'Offen',
  'Geändert',
  'Ohne Veröffentlichung',
  'Darstellung',
  'Bestand',
  'Technik',
  'Änderung',
  'Alle Seiten',
  'Veröffentlicht',
  'Identischer Entwurf',
]
export function ReviewList({ rows }: { rows: Row[] }) {
  const [query, setQuery] = useState(new URLSearchParams())
  useEffect(() => {
    setQuery(new URLSearchParams(location.search))
    const raf = requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.focus())
    return () => cancelAnimationFrame(raf)
  }, [])
  function set(name: string, value: string) {
    const next = new URLSearchParams(query)
    if (value) next.set(name, value)
    else next.delete(name)
    history.replaceState(null, '', base + '?' + next)
    setQuery(next)
  }
  const mode = query.get('stand') || filters[0]
  const check = (r: Row) => (r.stale ? 'Erneut prüfen' : (r.decision?.status ?? 'Ungeprüft'))
  const filtered = rows.filter((r) => {
    if (
      mode === 'Offen' &&
      r.status === 'Veröffentlicht' &&
      (r.checkGroup === 'Bestand' || r.checkGroup === 'Technik') &&
      check(r) !== 'Klären' &&
      r.path &&
      r.issues.length === 1
    )
      return false
    if (['Bestand', 'Technik', 'Änderung'].includes(mode) && mode !== r.checkGroup) return false
    if (
      mode === 'Offen' &&
      (!(
        r.count ||
        r.issues.length ||
        !r.path ||
        r.status === 'Ohne Veröffentlichung' ||
        check(r) === 'Klären'
      ) ||
        (check(r) === 'Geprüft' && !r.editorial))
    )
      return false
    if (mode === 'Darstellung' && !r.issues.length) return false
    if (
      ![filters[0], 'Alle Seiten', 'Darstellung', 'Bestand', 'Technik', 'Änderung'].includes(mode) &&
      mode !== r.status
    )
      return false
    return (
      (!query.get('system') || query.get('system') === r.system) &&
      (!query.get('prüfung') || query.get('prüfung') === check(r)) &&
      (!query.get('ursache') || r.issues.includes(query.get('ursache')!)) &&
      [r.title, r.path, r.chapter]
        .join(' ')
        .toLowerCase()
        .includes((query.get('suche') ?? '').toLowerCase())
    )
  })
  const select = (name: string, label: string, values: string[], first: string) => (
    <label>
      {label}
      <select value={query.get(name) || ''} onChange={(e) => set(name, e.target.value)}>
        <option value="">{first}</option>
        {[...new Set(values)].map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  )
  return (
    <main id="inhalt" className="rv rv-list">
      <a href="/admin/handbook">← Seitenbaum</a>
      <h1>Änderungen prüfen</h1>
      <p>
        Vergleiche gespeicherte Entwürfe mit der Veröffentlichung. Öffne eine Seite, um den Entwurf
        freizugeben, zu veröffentlichen oder Änderungen anzufordern.
      </p>
      <div className="rv-filters">
        <label>
          Seite oder Kapitel
          <input
            type="search"
            placeholder="Titel oder Pfad suchen"
            value={query.get('suche') ?? ''}
            onChange={(e) => set('suche', e.target.value)}
          />
        </label>
        {select(
          'system',
          'Design-System',
          rows.map((r) => r.system),
          'Alle Systeme',
        )}
        {select('stand', 'Ansicht', filters.slice(1), filters[0])}
        {select('prüfung', 'Meine Prüfung', rows.map(check), 'Alle')}
        {select(
          'ursache',
          'Auswirkung',
          rows.flatMap((r) => r.issues),
          'Alle',
        )}
      </div>
      <div className="rv-tools">
        <strong aria-live="polite">
          {filtered.length} von {rows.length} Seiten
        </strong>
        {(['Bestand', 'Technik', 'Änderung'] as const).map((group) => {
          const count = rows.filter((r) => r.checkGroup === group).length
          return count ? (
            <a key={group} href={base + '?stand=' + encodeURIComponent(group)}>
              {group} · {count}
            </a>
          ) : null
        })}
        {query.size > 0 && <a href={base}>Filter zurücksetzen</a>}
      </div>
      {!filtered.length && (
        <p>
          Keine Treffer in dieser Auswahl. Die vollständige Darstellung und Bedienung prüfst du in der
          Vorschau.
        </p>
      )}
      {filtered.map((r) => (
        <div key={r.id} className="rv-row">
          <div>
            <small>
              {r.system} · {r.chapter}
            </small>
            <a id={'seite-' + r.id} href={base + '/' + r.id + '?' + query}>
              {r.title}
            </a>
            <small>{r.path}</small>
          </div>
          <div>
            <b>{r.status === 'Geändert' ? 'Veröffentlicht + Entwurf' : r.status}</b>
            <small>
              {r.editorial && r.editorial + ' · '}
              {localDate(r.date, false)}
            </small>
          </div>
          <div>
            {r.count === 1 ? '1 Änderung' : r.count + ' Änderungen'}
            <small>{r.areas.join(' · ')}</small>
            {r.issues.map((i) => (
              <small className="rv-warning" key={i}>
                {i}
              </small>
            ))}
          </div>
          <span className="rv-state">Für mich · {check(r)}</span>
        </div>
      ))}
    </main>
  )
}
