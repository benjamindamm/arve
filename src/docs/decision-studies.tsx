import type { CSSProperties } from 'react'
import type { Page } from '../payload-types'
import { BreakableTitle } from './breakable-title'

type Study = Extract<NonNullable<Page['content']>[number], { blockType: 'workflowStudy' }>
type Row = Study['steps'][number]
const swatch = (value?: string | null) => (/^#[\da-f]{6}$/i.test(value ?? '') ? value! : undefined)
const number = (text: string) => (!text.trim() ? NaN : Number(text.replace(',', '.')))
const kinds = [
  'cards-table',
  'value-pairs',
  'timeline-gap',
  'timeline-width',
  'timeline-table',
  'chart-choice',
  'status-pairs',
  'legend-order',
  'flex-spacing',
  'result-history',
  'area-dates',
]
export function supportsDecision(name?: string | null) {
  return kinds.includes(name ?? '')
}

function Plot({ steps, small, gap, unit }: { steps: Row[]; small?: boolean; gap?: boolean; unit?: string }) {
  const values = steps.map((s) => number(s.description))
  const ticks = steps.map((s, i) => (s.next ? number(s.next) : i))
  const low = Math.min(...values),
    high = Math.max(...values)
  const x = (i: number) => 6 + (88 * (ticks[i] - ticks[0])) / (ticks.at(-1)! - ticks[0] || 1)
  const y = (i: number) => 53 - (39 * (values[i] - low)) / (high - low || 1)
  if (
    steps.length < 2 ||
    ![...ticks, ...values].every(Number.isFinite) ||
    ticks.some((v, i) => i > 0 && v <= ticks[i - 1])
  )
    return <Pairs rows={steps} />
  return (
    <div className="ds-plot" data-small={small}>
      <strong>{unit}</strong>
      <svg
        viewBox="0 0 300 66"
        width="100%"
        height="92"
        style={{ height: 92, minHeight: 92, maxHeight: 92 }}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[14, 53].map((h) => (
          <line key={h} x1="0" x2="300" y1={h} y2={h} stroke="currentColor" opacity=".2" />
        ))}
        {steps.map((s, i) =>
          i > 0 && (!gap || s.tone !== 'attention') ? (
            <line
              key={i}
              x1={x(i - 1) * 3}
              y1={y(i - 1)}
              x2={x(i) * 3}
              y2={y(i)}
              stroke="currentColor"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          ) : null,
        )}
      </svg>
      {steps.map((s, i) => (
        <span className="ds-point" key={i} style={{ left: x(i) + '%', top: (y(i) / 66) * 92 + 36 }}>
          {(!small || !i || i === steps.length - 1 || values[i] === low) && <b>{s.description}</b>}
        </span>
      ))}
      <div className="ds-axis">
        {steps.map((s, i) => (
          <span key={i}>{!small || !i || i === steps.length - 1 ? s.title : ''}</span>
        ))}
      </div>
    </div>
  )
}
function Pairs({ rows }: { rows: Row[] }) {
  return (
    <dl className="ds-pairs">
      {rows.map((s, i) => (
        <div key={i}>
          <dt>{s.title}</dt>
          <dd>
            {s.description}
            {s.next && <small>{s.next}</small>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
export function DecisionStudy({ blockName: kind, title, summary, steps, caption, source }: Study) {
  const [head, ...rows] = steps
  if (!head) return null
  const labels = kind === 'status-pairs' ? ['In Farbe', 'In Graustufen'] : ['Alle Reihen', 'Auswahl']
  // Both orders must use the same scale. Text-only labels keep the legend without bars.
  const values = steps.map(s=>number(s.description))
  const maximum = kind === 'legend-order' && values.every(v=>Number.isFinite(v) && v>=0) && Math.max(...values)>0
    ? Math.max(...values) : undefined
  return (
    <section className="decision-study">
      <h2>{title}</h2>
      <p>{summary}</p>
      {kind === 'cards-table' && (
        <>
          <div className="ds-cards">
            {rows.map((s, i) => (
              <div key={i}>
                <strong><BreakableTitle title={s.title} /></strong>
                <span>{s.description}</span>
                <mark>{s.next}</mark>
              </div>
            ))}
          </div>
          <table aria-label={title}>
            <thead>
              <tr>
                <th scope="col">{head.title}</th>
                <th scope="col">{head.description}</th>
                <th scope="col">{head.next}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s, i) => (
                <tr key={i}>
                  <th scope="row">{s.title}</th>
                  <td><span className="study-column" aria-hidden="true">{head.description}</span>{s.description}</td>
                  <td>
                    <span className="study-column" aria-hidden="true">{head.next}</span>
                    <mark>{s.next}</mark>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      {(kind === 'value-pairs' || kind === 'result-history') && <Pairs rows={steps} />}
      {kind === 'area-dates' && (
        <div className="ds-cards">
          {steps.map((s, i) => (
            <div key={i}>
              <span>{s.title}</span>
              <strong>{s.description}</strong>
              <small>{s.next}</small>
            </div>
          ))}
        </div>
      )}
      {kind?.startsWith('timeline-') && (
        <>
          <div className={kind === 'timeline-width' ? 'ds-duo ds-widths' : ''} aria-hidden="true">
            <Plot steps={rows} gap={kind === 'timeline-gap'} unit={head.description} />
            {kind === 'timeline-width' && <Plot steps={rows} small unit={head.description} />}
          </div>
          <table aria-label={title}>
            <thead>
              <tr>
                <th scope="col">{head.title}</th>
                <th scope="col">{head.description}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <th scope="row">{r.title}</th>
                  <td>{r.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      {kind === 'chart-choice' && (
        <div className="ds-duo ds-chart-choices">
          {steps.map((s, i) => (
            <div key={i}>
              <strong><BreakableTitle title={s.title} /></strong>
              {s.key === 'snapshot' && s.next && <span className="ds-snapshot">{s.next}</span>}
              {(s.key === 'line' || s.key === 'interval') && (
                <svg viewBox="0 0 200 60" width="100%" height="80" aria-hidden="true">
                  {s.key === 'interval' ? (
                    <g stroke="currentColor" strokeWidth="2">
                      <path d="M100 4V56" />
                      <rect x="85" y="14" width="30" height="26" fill="var(--background)" />
                    </g>
                  ) : (
                    <path
                      d="M4 48L49 32L85 41L136 12L194 22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  )}
                </svg>
              )}
              <span>{s.description}</span>
            </div>
          ))}
        </div>
      )}
      {(kind === 'legend-order' || kind === 'status-pairs') && (
        <div className="ds-duo">
          {labels.map((label, i) => (
            <div key={label}>
              <strong>{label}</strong>
              {(i && kind === 'legend-order'
                ? steps.filter((s) => s.tone !== 'attention').reverse()
                : steps
              ).map((s, j) => (
                <div className="ds-swatch" key={j} style={{'--series-color':swatch(s.next)} as CSSProperties}>
                  <b
                    style={{
                      backgroundColor: 'var(--series-color, currentColor)',
                      filter: i && kind === 'status-pairs' ? 'grayscale(1)' : undefined,
                    }}
                  />
                  {s.title} · {s.description}
                  {kind === 'legend-order' && maximum !== undefined && (
                    <span aria-hidden="true" className="ds-swatch-bar">
                      <i style={{backgroundColor:'var(--series-color, currentColor)',width:(100*number(s.description)/maximum)+'%'}} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
      {kind === 'flex-spacing' &&
        [false, true].map((compact) => {
          const pad = Math.max(0, Math.min(32, Number(head.description) || 0)),
            space = Math.max(0, Math.min(32, Number(head.next) || 0))
          return (
            <div key={String(compact)} className="ds-width" data-small={compact}>
              <div className="ds-measure" style={{ paddingInline: pad, gap: space }}>
                {rows.map((s, i) => (
                  <div key={i}>
                    <span>{s.title}</span>
                    <strong>{s.description}</strong>
                    <span className="ds-line">↔</span>
                  </div>
                ))}
              </div>
              <small>
                Innen je {pad} px · Zwischenräume je {space} px
              </small>
            </div>
          )
        })}
      <p>{caption}</p>
      <small>{source}</small>
    </section>
  )
}
