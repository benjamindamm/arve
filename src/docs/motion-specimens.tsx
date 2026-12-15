'use client'
import { useEffect, useRef, useState } from 'react'
import {
  lanes,
  motionIssue,
  progress,
  recipe,
  type Roles,
  type Timing,
  type Motion,
} from './motion-data'

function MotionRoles({ block }: { block: Roles }) {
  const comparison = block.blockName === 'motion-role-comparison'
  const [selected, select] = useState<number | null>(null)
  useEffect(() => { if (!comparison) select(0) }, [comparison])
  return (
    <>
      {!comparison && selected !== null && (
        <div
          role="group"
          aria-label="Bewegungsrolle auswählen"
          className="mv-tools"
        >
          {block.samples.map((r, i) => (
            <button
              key={r.label}
              type="button"
              aria-pressed={selected === i}
              onClick={() => select(i)}
            >
              {r.label}
            </button>
          ))}
        </div>
      )}
      <div className={comparison ? 'mv-role-grid' : undefined}
        aria-live={comparison ? undefined : "polite"} aria-atomic={comparison ? undefined : true}>
        {block.samples.map((r, i) =>
          comparison || selected === null || selected === i ? (
            <div key={r.label}>
              <p className="mv-note">
                {(comparison || selected === null) && <strong>{r.label}{!comparison && " · "}</strong>}
                {r.trigger}
              </p>
              <div className="mv-pair">
                <div>
                  <small>Vorher</small>
                  {r.before}
                </div>
                <span aria-hidden="true">→</span>
                <div>
                  <small>Nachher</small>
                  {r.after}
                </div>
              </div>
              <p>{r.meaning}</p>
              <p>
                <strong>Ohne Bewegung</strong> · {r.reduced}
              </p>
            </div>
          ) : null,
        )}
      </div>
    </>
  )
}

function Tracks({ block }: { block: Timing }) {
  const rows = lanes(block)
  const curves = block.blockType === 'motionCurves'
  const [reduced, reduce] = useState<boolean | null>(null)
  const [state, set] = useState<'ready' | 'playing' | 'paused' | 'done'>(
    'ready',
  )
  const [slow, slowDown] = useState(false)
  const elapsed = useRef(0)
  const points = useRef<(HTMLSpanElement | null)[]>([])
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    function sync() {
      reduce(media.matches)
      elapsed.current = 0
      set('ready')
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    const tracks = lanes(block)
    const duration = Math.max(...tracks.map((r) => r.duration))
    let last: number | undefined, frame: number
    function draw() {
      tracks.forEach((r, i) => {
        const dot = points.current[i]
        if (dot)
          dot.style.left =
            (reduced
              ? 100
              : 100 * progress(r.curve, elapsed.current / r.duration)) + '%'
      })
    }
    function tick(now: number) {
      elapsed.current += (now - (last ?? now)) / (slow ? block.slowFactor : 1)
      last = now
      draw()
      if (elapsed.current >= duration) set('done')
      else frame = requestAnimationFrame(tick)
    }
    draw()
    if (state === 'playing' && reduced === false)
      frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [block, reduced, slow, state])
  return (
    <>
      {reduced === false && (
        <div className="mv-tools" role="group" aria-label={block.title}>
          <button
            type="button"
            onClick={() => {
              if (state === 'playing') return set('paused')
              if (state !== 'paused') elapsed.current = 0
              set('playing')
            }}
          >
            {state === 'playing'
              ? 'Pause'
              : state === 'paused'
                ? 'Weiter'
                : state === 'done'
                  ? 'Erneut starten'
                  : 'Start'}
          </button>
          <button
            type="button"
            onClick={() => {
              elapsed.current = 0
              set('ready')
            }}
          >
            Zurücksetzen
          </button>
          <label>
            <input
              type="checkbox"
              checked={slow}
              onChange={(e) => slowDown(e.target.checked)}
            />{' '}
            Zeitlupe {block.slowFactor}×
          </label>
        </div>
      )}
      <div className="mv-meta">
        <span>
          {curves
            ? 'Gleiche Dauer · ' + rows[0].duration + ' ms'
            : 'Gleicher Weg und Verlauf'}
        </span>
        <span role="status">
          {reduced
            ? 'Endlage · Bewegung reduziert'
            : reduced === null
              ? ''
              : {
                  ready: 'Bereit',
                  playing: 'Läuft',
                  paused: 'Pausiert',
                  done: 'Am Ziel',
                }[state]}
        </span>
      </div>
      {rows.map(({ label, duration, curve: c }, i) => (
        <div key={label} className="mv-line">
          <strong>
            {curves ? (
              label
            ) : (
              <>
                {duration} ms<small>{label}</small>
              </>
            )}
          </strong>
          {curves && (
            <svg viewBox="0 0 64 40" aria-hidden="true">
              <path
                d="M2 2V38H62"
                stroke="currentColor"
                opacity=".2"
                fill="none"
              />
              <path
                d={
                  'M2 38 C' +
                  (2 + 60 * c.startX) +
                  ' ' +
                  (38 - 36 * c.startY) +
                  ' ' +
                  (2 + 60 * c.endX) +
                  ' ' +
                  (38 - 36 * c.endY) +
                  ' 62 2'
                }
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          )}
          <div aria-hidden="true" className="mv-path">
            <span
              ref={(el) => {
                points.current[i] = el
              }}
            />
          </div>
        </div>
      ))}
      {reduced !== false && <p>{block.alternativeText}</p>}
      <details>
        <summary>Verlaufswerte</summary>
        {(curves ? rows : rows.slice(0, 1)).map((row) => (
          <div key={row.label}>
            {curves ? row.label : 'Alle Spuren'} ·{' '}
            <code>{recipe(row.curve)}</code>
          </div>
        ))}
      </details>
    </>
  )
}
export function MotionSpecimen(block: Motion) {
  const issue = motionIssue(block)
  return (
    <section
      className="motion-probe"
      data-motion={block.blockType}
      aria-label={block.title}
    >
      {issue ? (
        <>
          <p>{block.alternativeText}</p>
          <small>{issue}</small>
        </>
      ) : block.blockType === 'motionRoles' ? (
        <MotionRoles block={block} />
      ) : (
        <Tracks block={block} />
      )}
    </section>
  )
}
