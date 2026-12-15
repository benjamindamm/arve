import { useEffect, useRef } from 'react'
import * as U from '../.bound'
import foundation from '../../../src/docs/foundation-colors.json'

// The handbook's Grundpalette on white, referenced in Chart-Paletten.
// The swatches are named locally so the example does not redefine UI tokens.
export function tone(family, step) {
  const color = foundation.scales.find((s) => s.id === family)?.values[step]
  if (!color) throw Error('Unknown palette entry ' + family + '.' + step)
  return color
}
export const ink = {
  blue: tone('blue', 70),
  pale: tone('blue', 20),
  violet: tone('purple', 70),
  grey: tone('neutral', 70),
  mid: tone('blue', 40),
  ocean: tone('blue', 60),
  navy: tone('blue', 90),
}
export const order = [ink.blue, ink.violet, ink.grey, ink.ocean, ink.navy]
export function Data({ title, heads, rows, colors }) {
  return (
    <U.Table className="values">
      <U.TableCaption>{title}</U.TableCaption>
      <U.TableHeader>
        <U.TableRow>
          {heads.map((head, i) => (
            <U.TableHead className={i ? 'numeric' : ''} scope="col" key={head}>
              {head}
            </U.TableHead>
          ))}
        </U.TableRow>
      </U.TableHeader>
      <U.TableBody>
        {rows.map(([label, ...values], r) => (
          <U.TableRow key={label}>
            <U.TableHead scope="row">
              {colors?.[r] && (
                <span className="series-swatch" aria-hidden style={{ background: colors[r] }} />
              )}
              {label}
            </U.TableHead>
            {values.map((v, i) => (
              <U.TableCell key={i} className="numeric">
                {v ?? 'Nicht erhoben'}
              </U.TableCell>
            ))}
          </U.TableRow>
        ))}
      </U.TableBody>
    </U.Table>
  )
}
export function ChartFrame({
  title,
  period,
  stamp,
  note,
  config,
  graph,
  children,
  aux,
  onPlotKeyDown,
  height = 178,
}) {
  const box = useRef(null)
  // Recharts owns its focusable SVG. Name this node as well as the figure.
  useEffect(() => {
    const label = () => {
      const surface = box.current?.querySelector('svg[role=application]')
      if (surface) surface.setAttribute('aria-label', title + ' · ' + period)
    }
    const observer = new MutationObserver(label)
    observer.observe(box.current, { subtree: true, childList: true })
    label()
    return () => observer.disconnect()
  }, [title, period])
  return (
    <figure className="stack chart-case" aria-labelledby="visual-title">
      <figcaption>
        <h2 id="visual-title">{title}</h2>
        <p>{period}</p>
        <small>{stamp} · Beispieldaten</small>
      </figcaption>
      {aux}
      <div ref={box} className="plot" onKeyDownCapture={onPlotKeyDown}>
        <U.ChartContainer config={config} style={{ height }}>
          {graph}
        </U.ChartContainer>
      </div>
      <p className="takeaway">{note}</p>
      {children}
    </figure>
  )
}
export function Tip({ unit, hideLabel = false, label, indicator = 'dot' }) {
  return (
    <U.ChartTooltip
      isAnimationActive={false}
      cursor={false}
      filterNull={false}
      allowEscapeViewBox={{ x: false, y: false }}
      content={
        <U.ChartTooltipContent
          indicator={indicator}
          hideLabel={hideLabel}
          labelFormatter={label ? (v, items) => label(items[0]?.payload) : undefined}
          formatter={(v, name, item) => (
            <div className="tip-value">
              <span>{item.payload?.channel ?? name}</span>
              <b>
                {v == null ? 'Nicht erhoben' : v} {v == null ? null : unit}
              </b>
            </div>
          )}
        />
      }
    />
  )
}
