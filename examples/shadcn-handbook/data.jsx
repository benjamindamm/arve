import { useState, useRef } from 'react'
import { B, Check, Icon } from './ui'
const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni']
const palette = ['#1d4ed8', '#60a5fa', '#a5c8fc', '#344965', '#8495aa']
const series = [186, 305, 237, 73, 209, 214]
function Values({ headers, rows, total }) {
  const row = (fields, tag = 'td') =>
    fields.map((x, i) => {
      const Cell = tag === 'th' || !i ? 'th' : 'td'
      return (
        <Cell key={i} scope={tag === 'th' ? 'col' : !i ? 'row' : undefined} className={i ? 'number' : ''}>
          {x}
        </Cell>
      )
    })
  return (
    <table>
      <thead>
        <tr>{row(headers, 'th')}</tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>{row(r)}</tr>
        ))}
      </tbody>
      {total && (
        <tfoot>
          <tr>{row(total)}</tr>
        </tfoot>
      )}
    </table>
  )
}
function Visits({ name }) {
  const radar = name === 'chart-radar',
    area = name === 'chart-area',
    line = name === 'chart-line'
  const values = radar ? [186, 305, 237, 273, 209, 214] : series
  const vertex = (i, v) => [
    180 + (Math.sin((i * Math.PI) / 3) * v) / 4,
    110 - (Math.cos((i * Math.PI) / 3) * v) / 4,
  ]
  const ring = (arr) => arr.map((v, i) => vertex(i, v).join(',')).join(' ')
  const x = (i) => 54 + 54 * i,
    y = (v) => 160 - v * 0.35,
    points = values.map((v, i) => [x(i), y(v)].join(',')).join(' ')
  return (
    <>
      <div className="between">
        <h2>Desktop-Besuche</h2>
        <small>{area ? 'Januar – Juni 2024' : 'Januar – Juni'}</small>
      </div>
      {radar ? (
        <svg viewBox="0 0 360 220" aria-hidden="true">
          {[80, 160, 240, 320].map((level) => (
            <polygon key={level} points={ring(values.map(() => level))} fill="none" stroke="#ddd" />
          ))}
          {values.map((v, i) => (
            <g key={i}>
              <path d={'M180 110L' + vertex(i, 320)} stroke="#ddd" />
              <text x={vertex(i, 410)[0]} y={vertex(i, 392)[1] + 4} textAnchor="middle">
                {months[i].slice(0, 3)}
              </text>
            </g>
          ))}
          <polygon points={ring(values)} fill="#2563eb30" stroke="#2563eb" strokeWidth="2" />
          {values.map((v, i) => (
            <circle key={i} cx={vertex(i, v)[0]} cy={vertex(i, v)[1]} r="3" fill="#1d4ed8" />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 360 190" aria-hidden="true">
          {[0, 100, 200, 300, 400].map((v) => (
            <g key={v}>
              <path stroke="#eee" d={'M32 ' + y(v) + 'h322'} />
              <text x="26" y={y(v) + 4} textAnchor="end">
                {v}
              </text>
            </g>
          ))}
          {area && <polygon points={'54,160 ' + points + ' 324,160'} fill="#2563eb22" />}
          {(area || line) && <polyline stroke="#2563eb" strokeWidth="2.5" fill="none" points={points} />}
          {values.map((v, i) => (
            <g key={i}>
              {area || line ? (
                <circle cx={x(i)} cy={y(v)} r="3.5" fill="#2563eb" />
              ) : (
                <rect x={x(i) - 17} y={y(v)} width="34" height={160 - y(v)} rx="3" fill="#2563eb" />
              )}
              <text x={x(i)} y={y(v) - 10} textAnchor="middle">
                {v}
              </text>
              <text x={x(i)} y="179" textAnchor="middle">
                {months[i].slice(0, 3)}
              </text>
            </g>
          ))}
        </svg>
      )}
      <small>
        {radar
          ? 'Alle Achsen von 0 bis 320 · Höchstwert im Februar'
          : 'Nach dem Tief im April steigt die Zahl bis Juni auf 214.'}
      </small>
      <Values headers={['Monat', 'Besuche']} rows={values.map((v, i) => [months[i], v])} />
    </>
  )
}
function Circles({ name }) {
  const pie = name === 'chart-pie',
    values = pie ? [100, 60, 40] : [275, 200, 187, 173, 90],
    labels = pie ? ['Webseite', 'Telefon', 'Schalter'] : ['Portal', 'E-Mail', 'Telefon', 'Schalter', 'Brief'],
    max = pie ? 200 : 300
  return (
    <>
      <h2>{pie ? '200 Kursanmeldungen' : 'Anfragen nach Eingangskanal'}</h2>
      <small>
        {pie
          ? 'Oktober 2026 · Anteil an allen Anmeldungen'
          : 'Oktober · Ein voller Ring entspricht 300 Anfragen.'}
      </small>
      <svg viewBox="0 0 210 210" style={{ maxWidth: 196, margin: 'auto' }} aria-hidden="true">
        {values.map((v, i) => {
          const r = pie ? 48 : 94 - 17 * i
          return (
            <g key={i} transform="rotate(-90 105 105)" fill="none" strokeWidth={pie ? 96 : 12}>
              {!pie && <circle cx="105" cy="105" r={r} stroke="#f4f4f5" />}
              <circle
                cx="105"
                cy="105"
                r={r}
                pathLength={max}
                strokeDasharray={v + ' ' + (max - v)}
                strokeDashoffset={pie ? -values.slice(0, i).reduce((a, b) => a + b, 0) : 0}
                stroke={palette[i]}
              />
            </g>
          )
        })}
      </svg>
      <Values
        headers={pie ? ['Kanal', 'Anzahl', 'Anteil'] : ['Aussen nach innen', 'Anfragen']}
        rows={values.map((v, i) => [
          <span className="line">
            <i style={{ width: 10, height: 10, borderRadius: 3, background: palette[i] }} />
            {labels[i]}
          </span>,
          v,
          ...(pie ? [v / 2 + ' %'] : []),
        ])}
      />
    </>
  )
}
function Activities() {
  const rows = [
    [450, 300],
    [380, 420],
    [520, 120],
    [140, 550],
    [600, 350],
    [480, 400],
  ]
  const [active, set] = useState(0)
  return (
    <>
      <h2>Aktivitätswerte · Juli 2024</h2>
      <small>Einheit unbekannt</small>
      <div className="bars">
        {rows.map(([a, b], i) => (
          <button
            key={i}
            aria-label={i + 15 + '. Juli, Laufen ' + a + ', Schwimmen ' + b}
            aria-pressed={active === i}
            onMouseEnter={() => set(i)}
            onFocus={() => set(i)}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') set(null)
            }}
          >
            <svg aria-hidden="true" width="70%" height="124" style={{ maxWidth: 38 }}>
              <rect width="100%" height={b * 0.13} y={124 - (a + b) * 0.13} fill={palette[2]} />
              <rect width="100%" height={a * 0.13} y={124 - a * 0.13} fill={palette[0]} />
            </svg>
            {15 + i}.
          </button>
        ))}
      </div>
      <div role="status" className="line muted">
        {active === null ? (
          'Tag auswählen'
        ) : (
          <>
            <b>{active + 15}. Juli</b>
            <span>Laufen {rows[active][0]}</span>
            <span>Schwimmen {rows[active][1]}</span>
          </>
        )}
      </div>
      <Values headers={['Juli', 'Laufen', 'Schwimmen']} rows={rows.map((r, i) => [i + 15 + '.', ...r])} />
    </>
  )
}
function Rooms() {
  return (
    <>
      <h2>Raumnutzung</h2>
      <Values
        headers={['Raum', 'Stunden', 'CHF']}
        rows={[
          ['Atelier', 10, 450],
          ['Seminarraum', 8, 360],
          ['Werkraum', 6, 270],
        ]}
        total={['Total', 24, '1’080']}
      />
      <small>Interne Buchungen · Oktober 2026</small>
    </>
  )
}
function Payments() {
  const [q, filter] = useState(''),
    [status, toggle] = useState(true),
    [selected, set] = useState(['anna']),
    [page, go] = useState(0),
    [asc, order] = useState(true)
  const rows = [
    ['anna', 'Ausstehend', '100.00'],
    ['beat', 'Bezahlt', '125.00'],
    ['clara', 'Bezahlt', '75.00'],
  ].filter(([id]) => (id + '@example.com').includes(q.trim().toLowerCase()))
  if (!asc) rows.reverse()
  return (
    <>
      <h2>Zahlungen</h2>
      <label>
        E-Mail filtern
        <input
          type="search"
          value={q}
          onChange={(e) => {
            filter(e.target.value)
            go(0)
          }}
        />
      </label>
      <Check checked={status} set={toggle}>
        Status anzeigen
      </Check>
      <table>
        <thead>
          <tr>
            <th aria-label="Auswahl" />
            <th aria-sort={asc ? 'ascending' : 'descending'}>
              <button
                onClick={() => {
                  order(!asc)
                  go(0)
                }}
              >
                E-Mail {asc ? '↑' : '↓'}
              </button>
            </th>
            {status && <th>Status</th>}
            <th className="number">USD</th>
          </tr>
        </thead>
        <tbody>
          {rows.slice(page * 2, page * 2 + 2).map(([id, label, amount]) => (
            <tr key={id} style={{ background: selected.includes(id) ? '#f5f5f5' : '' }}>
              <td>
                <input
                  type="checkbox"
                  aria-label={id + '@example.com auswählen'}
                  checked={selected.includes(id)}
                  onChange={(e) =>
                    set(e.target.checked ? [...selected, id] : selected.filter((x) => x !== id))
                  }
                />
              </td>
              <td>{id}@example.com</td>
              {status && <td>{label}</td>}
              <td className="number">{amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <small role="status">
        {rows.length} Treffer · {selected.length} insgesamt ausgewählt
      </small>
      <div className="between">
        <B onClick={() => go(page - 1)} disabled={!page}>
          Vorherige Seite
        </B>
        <B onClick={() => go(page + 1)} disabled={2 * (page + 1) >= rows.length}>
          Nächste Seite
        </B>
      </div>
    </>
  )
}
const format = (d) => d.toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' })
const date = (month, day) => new Date(2026, month, day, 12)
const blocked = (d) => +d === +date(10, 13)
function Dates({ name }) {
  const picker = name === 'date-picker'
  const [open, show] = useState(!picker),
    [chosen, set] = useState(date(10, 12)),
    [month, move] = useState(10),
    [cursor, focus] = useState(12)
  const trigger = useRef(null),
    grid = useRef(null)
  const title = date(month, 1).toLocaleDateString('de-CH', { month: 'long', year: 'numeric' })
  const count = date(month + 1, 0).getDate()
  function position(m, n, jump) {
    move(m)
    focus(n)
    if (jump) requestAnimationFrame(() => grid.current?.querySelector('[tabindex="0"]')?.focus())
  }
  function close() {
    if (picker) {
      show(false)
      trigger.current.focus()
    }
  }
  function arrows(e, i) {
    if (e.key === 'Escape') return close()
    const week = (date(month, i).getDay() + 6) % 7
    const delta = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -7, ArrowDown: 7, Home: -week, End: 6 - week }[
      e.key
    ]
    const shift = { PageUp: -1, PageDown: 1 }[e.key]
    if (delta === undefined && !shift) return
    e.preventDefault()
    const m = month + (shift || 0)
    let day = shift ? Math.min(i, date(m + 1, 0).getDate()) : i + delta
    if (blocked(date(m, day))) day += delta < 0 ? -1 : 1
    const d = date(m, day)
    position((d.getFullYear() - 2026) * 12 + d.getMonth(), d.getDate(), true)
  }
  return (
    <div
      className="stack"
      style={{ maxWidth: 342, width: '100%', margin: 'auto' }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') close()
      }}
    >
      <h2>Lieferdatum</h2>
      {picker && (
        <button
          ref={trigger}
          className="control between"
          aria-expanded={open}
          onClick={() => {
            show(!open)
            if (!open)
              position((chosen.getFullYear() - 2026) * 12 + chosen.getMonth(), chosen.getDate(), true)
          }}
        >
          {format(chosen)}
          <Icon name="down" />
        </button>
      )}
      {open && (
        <div className="card stack" style={{ padding: 10 }}>
          <div className="between">
            <B aria-label="Vorheriger Monat" onClick={() => position(month - 1, 1, false)}>
              <Icon name="left" />
            </B>
            <b aria-live="polite">{title}</b>
            <B aria-label="Nächster Monat" onClick={() => position(month + 1, 1, false)}>
              <Icon name="right" />
            </B>
          </div>
          <div ref={grid} className="calendar" role="group" aria-label={title}>
            {'Mo Di Mi Do Fr Sa So'.split(' ').map((d) => (
              <small key={d}>{d}</small>
            ))}
            {Array.from({ length: count }, (_, n) => {
              const i = n + 1,
                d = date(month, i),
                selected = +chosen === +d
              return (
                <button
                  key={i}
                  style={{ gridColumn: !n ? ((d.getDay() + 6) % 7) + 1 : undefined }}
                  aria-label={format(d)}
                  className={selected ? 'active' : ''}
                  aria-pressed={selected}
                  disabled={blocked(d)}
                  tabIndex={cursor === i ? 0 : -1}
                  onKeyDown={(e) => arrows(e, i)}
                  onFocus={() => focus(i)}
                  onClick={() => {
                    set(d)
                  }}
                >
                  {i}
                </button>
              )
            })}
          </div>
        </div>
      )}
      <small>Am 13. November 2026 ist keine Lieferung möglich.</small>
      {!picker && <output>Gewählt · {format(chosen)}</output>}
    </div>
  )
}
export const data = {
  chart: Visits,
  'chart-area': Visits,
  'chart-line': Visits,
  'chart-bar': Visits,
  'chart-pie': Circles,
  'chart-radial': Circles,
  'chart-radar': Visits,
  'chart-tooltip': Activities,
  table: Rooms,
  'data-table': Payments,
  calendar: Dates,
  'date-picker': Dates,
}
