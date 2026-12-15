'use client'
import { useEffect, useRef, useState } from 'react'
import {
  localDate as date,
  compareEvidence,
  preferenceKey,
  type Detail,
  type Decision,
  type Evidence,
} from './model'
import { Discussion } from './discussion'
import { DecisionDialog } from './decision'
import { target, prepare, evidence } from './frame'

function Value({ text, other }: { text: string; other: string }) {
  if (!text) return <>—</>
  let start = 0,
    end = 0
  while (start < Math.min(text.length, other.length) && text[start] === other[start]) start++
  while (end < Math.min(text.length, other.length) - start && text.at(-1 - end) === other.at(-1 - end)) end++
  return (
    <>
      {text.slice(0, start)}
      <mark>{text.slice(start, text.length - end)}</mark>
      {text.slice(text.length - end)}
    </>
  )
}
const modes = ['Veröffentlicht', 'Entwurf', 'Nebeneinander']
export function Comparison({ detail }: { detail: Detail }) {
  const { row, changes, published, draft } = detail
  const sides = [published, draft]
  const refs = useRef<(HTMLIFrameElement | null)[]>([])
  const [mode, setMode] = useState(draft ? 1 : 0),
    [tab, setTab] = useState('Vorschau'),
    [marks, setMarks] = useState(false)
  const [index, setIndex] = useState(0),
    [jump, setJump] = useState(0),
    [example, setExample] = useState('')
  const [revision, setRevision] = useState(0),
    [width, setWidth] = useState(0)
  const [stand, setStand] = useState(''),
    [decision, setDecision] = useState(row.decision),
    [note, setNote] = useState(row.decision?.note ?? '')
  const [saving, setSaving] = useState(false),
    [error, setError] = useState('')
  const [observed, setObserved] = useState<(Evidence | null)[]>([null, null])
  const [missing, setMissing] = useState<string[]>([])
  const [back, setBack] = useState('/redaktion/aenderungen')
  const selected = changes[index]
  const exampleName =
    example && sides.flatMap((s) => s?.examples ?? []).find((ex) => 'block:' + ex.key === example)?.name
  function show(i: number, key = '') {
    if (mode !== 2 && !key) {
      const c = changes[i]
      if (c?.left && !c.right) setMode(0)
      if (c?.right && !c.left) setMode(1)
    }
    setIndex(i)
    setExample(key)
    setTab('Vorschau')
    setJump((n) => n + 1)
  }
  function switchMode(next: number) {
    const from = refs.current[mode === 2 ? 0 : mode]?.contentDocument
    const y = from?.defaultView?.scrollY ?? 0
    const anchor =
      from &&
      Array.from(from.querySelectorAll<HTMLElement>('[data-review-block],section[id],h1'))
        .filter((e) => e.getBoundingClientRect().top <= 50)
        .at(-1)
    const top = anchor?.getBoundingClientRect().top ?? 0
    setMode(next)
    setTab('Vorschau')
    requestAnimationFrame(() =>
      refs.current.forEach((frame) => {
        const d = frame?.contentDocument
        if (!d || !frame?.clientWidth) return
        const el = anchor?.dataset.reviewBlock
          ? target(d, 'block:' + anchor.dataset.reviewBlock)
          : anchor?.id
            ? d.getElementById(anchor.id)
            : null
        d.defaultView?.scrollTo(
          0,
          el ? el.getBoundingClientRect().top + (d.defaultView?.scrollY ?? 0) - top : y,
        )
      }),
    )
  }
  async function current() {
    try {
      const r = await fetch('/redaktion/aenderungen/' + row.id + '/stand', { cache: 'no-store' })
      if (!r.ok) throw Error()
      const ok = (await r.json()).stamp === row.stamp
      setStand(ok ? '' : 'Der Stand hat sich geändert.')
      return ok
    } catch {
      setStand('Sitzung oder Prüfstand nicht verfügbar.')
      return false
    }
  }
  useEffect(() => {
    setBack('/redaktion/aenderungen' + location.search + '#seite-' + row.id)
    if (published && draft && window.innerWidth > 740) setMode(2)
    const observer = new ResizeObserver(() =>
      setWidth(refs.current.find((f) => f?.clientWidth && !f.closest('[hidden]'))?.clientWidth ?? 0),
    )
    refs.current.forEach((f) => f && observer.observe(f))
    const refresh = () => {
      if (document.visibilityState === 'visible') void current()
    }
    window.addEventListener('focus', refresh)
    const timer = setInterval(refresh, 90000)
    return () => {
      observer.disconnect()
      window.removeEventListener('focus', refresh)
      clearInterval(timer)
    }
  }, [row.id])
  useEffect(() => {
    function read() {
      const next = sides.map((side, i) => {
        const d = refs.current[i]?.contentDocument
        if (!side || !d?.querySelector('.editorial-page') || d.location.pathname !== side.href) return null
        prepare(d)
        return evidence(d, side)
      })
      setObserved((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }
    read()
    const timer = setInterval(read, 1250)
    return () => clearInterval(timer)
  }, [revision])
  const lastJump = useRef([0, 0])
  useEffect(() => {
    const absent: string[] = []
    refs.current.forEach((frame, i) => {
      const doc = frame?.contentDocument
      if (!doc || !sides[i]) return
      doc.querySelectorAll('[data-review-mark],[data-review-active]').forEach((e) => {
        e.removeAttribute('data-review-mark')
        e.removeAttribute('data-review-active')
      })
      const side = i ? 'right' : 'left'
      const field = example || selected?.[side]
      const el = target(doc, field)
      if (marks) {
        changes.forEach((c) => target(doc, c[side])?.setAttribute('data-review-mark', c.kind))
        if (el) {
          el.setAttribute('data-review-mark', example ? 'Beispiel' : selected.kind)
          el.setAttribute('data-review-active', '')
        }
      }
      if (!el)
        absent[i] =
          field || selected?.kind === 'Geändert'
            ? 'Keine zugeordnete Stelle'
            : selected
              ? 'Kein Gegenstück'
              : ''
      if (el && jump !== lastJump.current[i]) {
        lastJump.current[i] = jump
        const details = el.closest('details')
        if (details) details.open = true
        el.scrollIntoView({ block: 'center' })
      }
    })
    setMissing(absent)
  }, [revision, index, jump, marks, example, mode, tab, observed])
  async function save(status: Decision['status']) {
    setSaving(true)
    setError('')
    try {
      if (!(await current())) return
      const value: Decision = {
        stamp: row.stamp,
        status,
        note,
        date: new Date().toISOString(),
        evidence: observed.map((o) => o ?? { items: [], states: [] }),
      }
      const res = await fetch('/api/payload-preferences/' + preferenceKey(row.id), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value }),
      })
      if (!res.ok || !(await res.json()).doc) throw Error()
      setDecision(value)
    } catch {
      setError('Prüfung konnte nicht gespeichert werden.')
    } finally {
      setSaving(false)
    }
  }
  const differences = observed[0] && observed[1] ? compareEvidence(observed[0].items, observed[1].items) : []
  const warnings = sides.flatMap((s, i) =>
    s && observed[i]
      ? [
          ...s.media
            .filter((url) => !observed[i]?.items.includes('Bild · ' + url))
            .map((url) => modes[i] + ' · Bildverweis ohne sichtbares Bild · ' + url),
          ...observed[i].states.flatMap((state, n) =>
            ['Bereit', 'Noch keine Antwort', 'Eingebettet · Bedienung prüfen'].includes(state)
              ? []
              : [modes[i] + ' · ' + s.examples[n].name + ' · ' + state],
          ),
        ]
      : [],
  )
  const ready = sides.every((side, i) => !side || !!observed[i])
  return (
    <main id="inhalt" className="rv rv-compare">
      <header className="rv-head">
        <a href={back}>← Änderungen</a>
        <div className="rv-title">
          <small>
            {row.system} · {row.chapter}
          </small>
          <h1>{row.title}</h1>
        </div>
        <div className="rv-actions">
          <a href={detail.edit}>Bearbeiten ↗</a>
          <DecisionDialog
            detail={detail}
            stand={stand}
            ready={ready}
            warnings={[...row.issues, ...warnings]}
          />
        </div>
      </header>
      {stand && (
        <p role="alert">
          {stand} <a href="">Neu laden</a>
        </p>
      )}
      <div className="rv-tools rv-toolbar">
        <div className="rv-group rv-modes" role="group" aria-label="Seitenfassung">
          {modes.map(
            (m, i) =>
              (i === 2 ? published && draft : sides[i]) && (
                <button key={m} aria-pressed={tab === 'Vorschau' && mode === i} onClick={() => switchMode(i)}>
                  {m}
                </button>
              ),
          )}
        </div>
        <div className="rv-group rv-sections" role="group" aria-label="Vergleichsdetails">
          {['Felder', 'Beispiele', 'Prüfung'].map((t) => (
            <button key={t} aria-pressed={tab === t} onClick={() => setTab(t === tab ? 'Vorschau' : t)}>
              {t === 'Prüfung' ? 'Meine Notizen' : t}
              {t === 'Felder'
                ? ' · ' + changes.length
                : t === 'Beispiele' && (row.issues.length || warnings.length)
                  ? ' !'
                  : ''}
            </button>
          ))}
        </div>
      </div>
      <div className="rv-navigation">
        {tab === 'Vorschau' && (
          <div className="rv-step">
            {selected ? (
              <>
                <button aria-label="Vorherige Änderung" disabled={!index} onClick={() => show(index - 1)}>
                  ←
                </button>
                <button
                  aria-label="Nächste Änderung"
                  disabled={index === changes.length - 1}
                  onClick={() => show(index + 1)}
                >
                  →
                </button>
                <button className="rv-jump" aria-live="polite" onClick={() => show(index)}>
                  {exampleName ||
                    [index + 1 + ' / ' + changes.length, selected.kind, selected.label].join(' · ')}
                </button>
              </>
            ) : (
              <span>{exampleName || 'Keine Feldänderung · Ausgabe separat prüfen'}</span>
            )}
          </div>
        )}
        <label className="rv-marks">
          <input
            type="checkbox"
            checked={marks}
            onChange={(e) => {
              setMarks(e.target.checked)
              setTab('Vorschau')
            }}
          />{' '}
          Feldrahmen anzeigen
        </label>
      </div>
      <div className="rv-panes" data-split={mode === 2} hidden={tab !== 'Vorschau'}>
        {sides.map(
          (side, i) =>
            side && (
              <section key={i} hidden={mode !== 2 && mode !== i}>
                <div className="rv-caption">
                  <strong>{modes[i]}</strong>
                  {i === 1 && row.editorial && row.editorial !== 'Entwurf' && ' · ' + row.editorial} ·{' '}
                  {date(side.date)} · {width} px{' '}
                  {(jump > 0 || marks) && missing[i] && <span>{missing[i]}</span>}
                </div>
                {side.href ? (
                  <iframe
                    title={modes[i] + ' · ' + row.title}
                    name={i ? 'arve-draft-review' : 'arve-public-review'}
                    ref={(el) => {
                      refs.current[i] = el
                    }}
                    onLoad={() => setRevision((n) => n + 1)}
                    src={side.href}
                  />
                ) : (
                  <p>Pfad nicht auflösbar</p>
                )}
              </section>
            ),
        )}
      </div>
      {tab !== 'Vorschau' && (
        <div className="rv-detail">
          <button onClick={() => setTab('Vorschau')}>← Vorschau</button>
          {tab === 'Felder' && (
            <>
              <h2>Feldvergleich</h2>
              {!changes.length && <p>Keine geänderten Seitenfelder. Die Ausgabe kann trotzdem abweichen.</p>}
              {changes.map((c, i) => (
                <section key={i}>
                  <div className="rv-tools">
                    <b>
                      {c.kind} · {c.label}
                    </b>
                    {c.left || c.right ? (
                      <button onClick={() => show(i)}>In Vorschau zeigen</button>
                    ) : (
                      <small>Keine zugeordnete Stelle</small>
                    )}
                  </div>
                  <div className="rv-diff">
                    <div>
                      <small>− Veröffentlicht</small>
                      <Value text={c.before} other={c.after} />
                    </div>
                    <div>
                      <small>+ Entwurf</small>
                      <Value text={c.after} other={c.before} />
                    </div>
                  </div>
                  <details>
                    <summary>Technische Details</summary>
                    {c.path}
                  </details>
                </section>
              ))}
            </>
          )}
          {tab === 'Felder' && draft && <Discussion detail={detail} />}
          {tab === 'Beispiele' && (
            <>
              <h2>Beispiele und sichtbare Ausgabe</h2>
              {row.issues.map((text) => (
                <p key={text} className="rv-warning">
                  {text}
                </p>
              ))}
              {row.checkGroup === 'Technik' && (
                <p>
                  Der Betrieb kann die Ausgabe erneut vergleichen. <a href="">Nachweis neu laden</a>
                </p>
              )}
              {row.checkGroup === 'Bestand' && (
                <p>Die frühere Freigabe ist unvollständig belegt. Die Veröffentlichung bleibt erhalten.</p>
              )}
              {detail.findings?.map((f) => (
                <details key={f.width}>
                  <summary>{f.reason}</summary>
                  {(
                    [
                      ['Vorher', f.before],
                      ['Nachher', f.after],
                      ['Unterschied', f.diff],
                    ] as const
                  ).map(
                    ([label, id]) =>
                      id && (
                        <figure key={label}>
                          <figcaption>{label}</figcaption>
                          <img
                            loading="lazy"
                            style={{ maxWidth: '100%' }}
                            alt={label + ' · ' + f.reason}
                            src={'/redaktion/aenderungen/' + row.id + '/nachweis?bild=' + id}
                          />
                        </figure>
                      ),
                  )}
                </details>
              ))}
              {warnings.map((text, i) => (
                <p className="rv-warning" key={i}>
                  {text}
                </p>
              ))}
              <p>
                Beide Fassungen verwenden die aktuelle Arve-Version. «Bereit» bestätigt die Antwort des
                Beispiels. Prüfe die Bedienung in der Vorschau.
              </p>
              <div className="rv-diff">
                {sides.map(
                  (s, i) =>
                    s && (
                      <div key={i}>
                        <b>{modes[i]}</b>
                        {!s.examples.length && <p>Keine Beispielverweise</p>}
                        {s.examples.map((ex, n) => (
                          <section key={n}>
                            <b>{ex.name}</b>
                            <p>
                              {ex.state === 'enabled'
                                ? 'Zugelassen'
                                : ex.state === 'blocked'
                                  ? 'Gesperrt'
                                  : ex.state === 'disabled'
                                    ? 'Deaktiviert'
                                    : 'Nicht verfügbar'}{' '}
                              · {observed[i]?.states[n] || 'Noch nicht geprüft'}
                            </p>
                            {ex.source && ex.source !== ex.url && <p>Quelle · {ex.source}</p>}
                            <p>URL · {ex.url || 'Nicht aufgelöst'}</p>
                            {ex.alternative && <p>{ex.alternative}</p>}
                            <button
                              onClick={() => {
                                if (mode !== 2) setMode(i)
                                show(index, 'block:' + ex.key)
                              }}
                            >
                              In Vorschau prüfen
                            </button>
                          </section>
                        ))}
                        {s.media.map((url, n) => (
                          <p key={n}>Bildverweis · {url}</p>
                        ))}
                        <details>
                          <summary>Aktuelle Ausgabe</summary>
                          {observed[i]?.items.map((v, j) => (
                            <p key={j}>{v}</p>
                          ))}
                        </details>
                      </div>
                    ),
                )}
              </div>
              {differences.length > 0 && (
                <>
                  <h3>Unterschiede in der Ausgabe</h3>
                  {differences.map((v, i) => (
                    <p key={i}>{v}</p>
                  ))}
                </>
              )}
            </>
          )}
          {tab === 'Prüfung' && (
            <>
              <h2>Meine Notizen</h2>
              <p>Nur für dich sichtbar. Deine Markierung hat keine Auswirkung auf die CMS-Freigabe.</p>
              {warnings.length > 0 && (
                <p className="rv-warning">Offene Hinweise unter «Beispiele» · {warnings.length}</p>
              )}
              {sides.map(
                (s, i) =>
                  s && (
                    <section key={i}>
                      <b>
                        {modes[i]} · {s.version.slice(0, 10)}
                      </b>{' '}
                      · {date(s.date)} {s.by}
                      {!observed[i] && <p role="status">Vorschau fehlt oder lädt noch.</p>}
                      {decision?.evidence[i]?.items.length && observed[i] ? (
                        <>
                          <p>
                            {compareEvidence(decision.evidence[i].items, observed[i].items).length
                              ? 'Seit der letzten Prüfung'
                              : 'Keine Abweichung im Verzeichnis der sichtbaren Elemente'}
                          </p>
                          {compareEvidence(decision.evidence[i].items, observed[i].items).map((v, j) => (
                            <p key={j}>{v}</p>
                          ))}
                        </>
                      ) : (
                        <p>Frühere Darstellung unbekannt</p>
                      )}
                    </section>
                  ),
              )}
              <small>Arve · {detail.release}</small>
              {decision && (
                <p role="status">
                  {decision.stamp !== row.stamp ? 'Erneut prüfen · ' : ''}
                  {decision.status} · {date(decision.date)}
                </p>
              )}
              <label>
                Notiz
                <textarea maxLength={1600} rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
              </label>
              <div className="rv-tools">
                <button disabled={saving || !note.trim()} onClick={() => save('Klären')}>
                  Für mich vormerken
                </button>
                <button disabled={saving || !ready || !!stand} onClick={() => save('Geprüft')}>
                  Für mich als geprüft markieren
                </button>
              </div>
              {error && <p role="alert">{error}</p>}
            </>
          )}
        </div>
      )}
    </main>
  )
}
