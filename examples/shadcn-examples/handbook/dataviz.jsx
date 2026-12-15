import { useState } from 'react'
import {
  CartesianGrid,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  ReferenceLine,
  LabelList,
} from 'recharts'
import * as U from '../.bound'
import { B, Check } from './common'
import { tone, ink, Data } from './chart-frame'
import './dataviz.css'

const config = { value: { label: 'Messwert', color: ink.blue } }
const axis = { axisLine: false, tickLine: false, tickMargin: 6, fontSize: 12 }
const base = { accessibilityLayer: false, margin: { left: 0, top: 20, right: 12, bottom: 0 } }
const grid = <CartesianGrid vertical={false} stroke={tone('neutral', 40)} />
const anim = { isAnimationActive: false }
const tags = <LabelList position="top" offset={9} dataKey="value" fill={ink.navy} fontSize={12} />
function Plot({ children, height = 155 }) {
  return (
    <div className="plot" aria-hidden="true">
      <U.ChartContainer config={config} style={{ height }}>
        {children}
      </U.ChartContainer>
    </div>
  )
}
function Panel({ title, unit, graph, children, height }) {
  return (
    <figure className="stack chart-case">
      <figcaption>
        <h2>{title}</h2>
        <p>{unit}</p>
      </figcaption>
      <Plot height={height}>{graph}</Plot>
      <div className="dv-reading">{children}</div>
    </figure>
  )
}
function LinePlot({ data, domain = [0, 100], ticks = [0, 50, 100] }) {
  return (
    <LineChart data={data} {...base} margin={{ left: 0, top: 20, right: 20, bottom: 0 }}>
      {grid}
      <XAxis {...axis} dataKey="label" interval={0} height={26} />
      <YAxis {...axis} width={34} domain={domain} ticks={ticks} />
      <Line dataKey="value" stroke={ink.blue} strokeWidth={2} dot={{ fill: ink.blue, r: 3.5 }} {...anim}>
        {tags}
      </Line>
    </LineChart>
  )
}
const volume = [
  ['Mo', 4],
  ['Di', 8],
  ['Mi', 5],
  ['Do', 10],
  ['Fr', 12],
  ['Sa', 9],
].map(([label, value]) => ({ label, value }))
const channels = [
  ['Post', 8],
  ['Portal', 24],
  ['Telefon', 16],
].map(([label, value]) => ({ label, value }))
const channelColors = { Portal: ink.blue, Post: ink.grey, Telefon: ink.violet }
function ChannelBar({ x, y, width, height, payload }) {
  return <rect x={x} y={y} width={width} height={height} fill={channelColors[payload.label]} />
}
function ChannelPlot({ selected = false }) {
  return (
    <BarChart {...base} data={channels}>
      {grid}
      <XAxis {...axis} dataKey="label" interval={0} height={26} />
      <YAxis {...axis} width={30} ticks={[0, 12, 24]} domain={[0, 24]} />
      <Bar
        dataKey="value"
        barSize={31}
        fill={ink.blue}
        {...anim}
        shape={(p) => (
          <g>
            <ChannelBar {...p} />
            {selected && p.payload.label === 'Portal' && (
              <rect
                x={p.x - 4}
                y={p.y - 4}
                width={p.width + 8}
                height={p.height + 8}
                fill="none"
                stroke={tone('neutral', 100)}
                strokeWidth={2}
              />
            )}
          </g>
        )}
      >
        {tags}
      </Bar>
    </BarChart>
  )
}
function Conflict() {
  return (
    <div className="dv-panels">
      <Panel title="Alle Kanäle" unit="Anfragen nach Kanal" graph={ChannelPlot({})}>
        <p>Portal 24 · Telefon 16 · Post 8</p>
      </Panel>
      <Panel title="Auswahl · Portal" unit="Anfragen nach Kanal" graph={ChannelPlot({ selected: true })}>
        <p>24 Anfragen über das Portal. Der dunkle Rahmen zeigt die Auswahl.</p>
      </Panel>
    </div>
  )
}
function Visits() {
  return (
    <>
      <p>
        <strong className="dv-total">48 Anfragen</strong> · 4. bis 9. Mai 2026
      </p>
      <div className="dv-panels">
        <Panel
          title="Wann war am meisten los?"
          unit="Anfragen je Tag"
          graph={LinePlot({ data: volume, domain: [0, 12], ticks: [0, 6, 12] })}
        >
          <p>
            Freitag war mit zwölf Anfragen der stärkste Tag. Die Tageswerte stehen in der Tabelle unter den
            Grafiken.
          </p>
        </Panel>
        <Panel title="Über welchen Kanal?" unit="Anfragen je Kanal" graph={ChannelPlot({})}>
          <p>24 Anfragen kamen über das Portal, 16 per Telefon und 8 per Post.</p>
        </Panel>
      </div>
      <div className="chart-case">
        <U.Table className="values dv-compact">
          <U.TableCaption>Anfragen je Tag · 4. bis 9. Mai 2026</U.TableCaption>
          <U.TableHeader>
            <U.TableRow>
              {volume.map((d) => (
                <U.TableHead scope="col" key={d.label}>
                  {d.label}
                </U.TableHead>
              ))}
            </U.TableRow>
          </U.TableHeader>
          <U.TableBody>
            <U.TableRow>
              {volume.map((d) => (
                <U.TableCell key={d.label}>{d.value}</U.TableCell>
              ))}
            </U.TableRow>
          </U.TableBody>
        </U.Table>
      </div>
    </>
  )
}
const orders = [
  ['1.', 1, 32],
  ['2.', 2, 54],
  ['3.', 1, 40],
  ['4.', 4, 80],
  ['5.', 3, 72],
  ['6.', 2, 60],
].map(([label, x, value]) => ({ label, x, value }))
function smallPoint({ cx, cy }) {
  return <circle cx={cx} cy={cy} r={3.25} fill={ink.blue} stroke="white" strokeWidth={1.25} />
}
function Dots({ data, maxX, maxY, yTicks, step = 1 }) {
  return (
    <ScatterChart {...base} margin={{ left: 0, top: 20, bottom: 0, right: 20 }}>
      {grid}
      <XAxis
        {...axis}
        dataKey="x"
        type="number"
        domain={[0, maxX]}
        ticks={Array.from({ length: maxX / step + 1 }, (_, i) => i * step)}
        height={26}
      />
      <YAxis {...axis} type="number" width={32} dataKey="value" domain={[0, maxY]} ticks={yTicks} />
      <Scatter data={data} fill={ink.blue} shape={smallPoint} {...anim} />
    </ScatterChart>
  )
}
function Orders() {
  return (
    <>
      <h2>Sechs Bestellungen im Mai</h2>
      <div className="dv-panels">
        <Panel
          title="Betrag je Tag"
          height={190}
          unit="Betrag in CHF · Datum im Mai"
          graph={LinePlot({ data: orders })}
        >
          <p>Am 4. Mai stieg der Betrag von 40 auf 80 CHF und fiel danach zweimal.</p>
        </Panel>
        <Panel
          title="Artikelzahl und Betrag"
          height={190}
          unit="Betrag in CHF · Artikel pro Bestellung"
          graph={Dots({ data: orders, maxX: 5, maxY: 100, yTicks: [0, 50, 100] })}
        >
          <p>Zwei Artikel kosteten einmal 54 und einmal 60 CHF. Beide Punkte liegen über der 2.</p>
        </Panel>
      </div>
      <div className="chart-case">
        <Data
          title="Eine Bestellung pro Tag"
          heads={['Mai', 'Artikel', 'CHF']}
          rows={orders.map((o) => [o.label, o.x, o.value])}
        />
      </div>
    </>
  )
}
const sequence = [20, 40, 50, 70, 90]
function Light() {
  return (
    <div className="dv-sequences">
      {[false, true].map((dark) => {
        const order = dark ? [...sequence].reverse() : sequence
        return (
          <figure
            key={String(dark)}
            style={{
              background: dark ? tone('neutral', 100) : 'white',
              color: dark ? 'white' : tone('neutral', 100),
            }}
          >
            <figcaption>
              <h2>{dark ? 'Dunkle Prüfvariante' : 'Helle Referenz'}</h2>
              <p>Belegung · Plätze pro Raum</p>
            </figcaption>
            <ol>
              {order.map((step, i) => (
                <li key={step}>
                  <div className="dv-ramp">
                    <i aria-hidden style={{ background: tone('blue', step), height: (i + 1) * 20 + '%' }} />
                  </div>
                  <b>{(i + 1) * 4}</b>
                  <small>
                    <span className="sr-only">Blau </span>
                    {step}
                  </small>
                </li>
              ))}
            </ol>
            <p>
              Oben Plätze · unten Blaustufe {order[0]} bis {order.at(-1)}
            </p>
          </figure>
        )
      })}
    </div>
  )
}

const deliveries = [
  [1, 6],
  [2, 12],
  [4, 14],
  [2.5, 16],
  [6, 23],
  [5, 25],
].map(([x, value], i) => ({ x, value, area: i === 1 || i === 4 ? 'Süd' : 'Nord' }))
const locations = ['Nord', 'Süd'].map((label) => ({
  label,
  value: deliveries.filter((d) => d.area === label).length,
}))
const bins = [0, 10, 20].map((min) => ({
  label: min + '–' + (min + 9),
  value: deliveries.filter((d) => d.value >= min && d.value < min + 10).length,
}))
function Frequency({ data, continuous }) {
  return (
    <BarChart {...base} data={data} barCategoryGap={continuous ? 0 : '22%'} barGap={0}>
      {grid}
      <XAxis {...axis} dataKey="label" height={26} interval={0} tickMargin={6} />
      <YAxis {...axis} width={18} domain={[0, 4]} ticks={[0, 2, 4]} />
      <Bar fill={ink.blue} dataKey="value" stroke={continuous ? 'white' : 'none'} strokeWidth={1} {...anim}>
        {tags}
      </Bar>
    </BarChart>
  )
}
function Deliveries() {
  return (
    <>
      <h2>Sechs Lieferungen am Montag</h2>
      <div className="dv-panels">
        <Panel title="Lieferungen nach Gebiet" unit="Anzahl · Gebiet" graph={Frequency({ data: locations })}>
          <p>Vier Lieferungen gingen in den Norden, zwei in den Süden.</p>
        </Panel>
        <Panel
          title="Lieferungen nach Dauer"
          unit="Anzahl · Dauer in ganzen Minuten"
          graph={Frequency({ data: bins, continuous: true })}
        >
          <p>
            Eine dauerte unter zehn Minuten, drei zwischen zehn und unter zwanzig, zwei zwischen zwanzig und
            unter dreissig.
          </p>
        </Panel>
      </div>
    </>
  )
}
function Distance() {
  return (
    <Panel
      title="Strecke und Dauer"
      unit="Dauer in Minuten · Strecke in km"
      graph={Dots({ data: deliveries, maxX: 7, maxY: 30, yTicks: [0, 10, 20, 30] })}
    >
      <p>Die Fahrt über 4 km war mit 14 Minuten kürzer als die über 2.5 km.</p>
      <Data
        title="Strecke und Dauer pro Lieferung"
        heads={['Tour · Gebiet', 'km', 'Min.']}
        rows={deliveries.map((o, i) => [i + 1 + ' · ' + o.area, o.x.toLocaleString('de-CH'), o.value])}
      />
    </Panel>
  )
}
function Spread() {
  const values = deliveries.map((d) => d.value)
  return (
    <div className="dv-panels">
      {[values, [14, 15, 16, 16, 17, 18]].map((row, i) => {
        const median = (row[2] + row[3]) / 2
        return (
          <Panel
            key={i}
            title={i ? 'Dienstag' : 'Montag'}
            unit="Dauer von sechs Lieferungen in Minuten"
            graph={
              <ScatterChart {...base} margin={{ left: 16, right: 16, top: 24, bottom: 0 }}>
                <XAxis {...axis} type="number" dataKey="x" ticks={[0, 10, 20, 30]} domain={[0, 30]} />
                <YAxis type="number" domain={[0, 3]} hide dataKey="count" />
                <ReferenceLine
                  x={median}
                  label={{ value: 'Median ' + median, position: 'top', fill: ink.violet }}
                  stroke={ink.violet}
                  strokeWidth={2}
                  strokeDasharray="4 3"
                />
                <Scatter
                  shape={smallPoint}
                  fill={ink.blue}
                  {...anim}
                  data={row.map((x, j) => ({ x, count: row[j - 1] === x ? 2 : 1 }))}
                />
              </ScatterChart>
            }
          >
            <p>{row.join(' · ')} Min.</p>
            <p>
              Mittelwert 16 · Median {median}
              <br />
              Spannweite {row[5] - row[0]} Minuten
            </p>
          </Panel>
        )
      })}
    </div>
  )
}
const readings = [
  { label: '17. Dez.', value: 79.6 },
  { label: '14. Jan.', value: 96.4 },
]
function NewYear() {
  const [target, show] = useState(true)
  return (
    <>
      <div className="dv-legend">
        <span>
          <i style={{ background: ink.blue }} />
          Füllstand
        </span>
        <Check checked={target} set={show}>
          Ziel bei 90 Litern
        </Check>
      </div>
      <Panel
        title="Füllstand am Jahreswechsel"
        unit="Liter · Dezember 2026 bis Januar 2027"
        graph={
          <LineChart {...base} margin={{ left: 0, right: 8, top: 14, bottom: 0 }} data={readings}>
            {grid}
            <XAxis
              {...axis}
              dataKey="label"
              padding={{ left: 35, right: 35 }}
              interval={0}
              tick={({ x, y, index }) => (
                <text
                  x={x}
                  y={y + 12}
                  textAnchor="middle"
                  fontWeight={index ? 650 : 400}
                  fontSize={12}
                  fill={ink.grey}
                >
                  {index ? 'Jan. 2027' : 'Dez. 2026'}
                </text>
              )}
            />
            <YAxis {...axis} width={32} ticks={[70, 80, 90, 100]} domain={[70, 100]} />
            {target && <ReferenceLine y={90} strokeDasharray="6 3" stroke={ink.grey} strokeWidth={2} />}
            <Line dataKey="value" stroke="none" dot={{ fill: ink.blue, stroke: ink.blue, r: 5 }} {...anim} />
          </LineChart>
        }
      >
        <p>Vom 18. Dezember bis zum 13. Januar gab es keine Messung.</p>
        <div role="status">{target ? 'Gestrichelte Ziellinie · 90 Liter' : 'Ziel ausgeblendet'}</div>
        <Data
          title="Messwerte in Litern"
          heads={['Messtag', 'Liter']}
          rows={readings.map((d, i) => [d.label + (i ? ' 2027' : ' 2026'), d.value.toFixed(1)])}
        />
      </Panel>
    </>
  )
}
const days = [
  { day: '27. Dez.', year: '2026', north: 36, south: 48 },
  { day: '1. Jan.', year: '2027', north: 65, south: 54 },
  { day: '6. Jan.', year: '2027', north: 52, south: 76 },
]
const values = days.flatMap((day) =>
  ['north', 'south'].map((key) => ({
    date: day.day + ' ' + day.year,
    label: key === 'north' ? 'Nord' : 'Süd',
    value: day[key],
  })),
)
function seriesName(i) {
  const v = values[i]
  return v.date + ' · ' + v.label + ' · ' + v.value + ' Stück'
}
function Inspect() {
  const [cursor, move] = useState(0),
    [pin, show] = useState(false)
  function focus(i) {
    document.getElementById('bar-' + i)?.focus()
  }
  function close() {
    show(false)
    focus(cursor)
  }
  function key(e, i) {
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    const index = i - (i % 2)
    const next = {
      ArrowDown: index + 1,
      ArrowUp: index,
      ArrowLeft: Math.max(i % 2, i - 2),
      ArrowRight: Math.min(4 + (i % 2), i + 2),
      Home: i % 2,
      End: 4 + (i % 2),
    }[e.key]
    move(next)
    focus(next)
  }
  return (
    <figure
      className="stack chart-case"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && pin) {
          e.preventDefault()
          close()
        }
      }}
    >
      <figcaption>
        <h2>Lieferungen zum Jahreswechsel</h2>
        <p>Stück pro Messtag</p>
      </figcaption>
      <p className="dv-key">
        <span>
          <i style={{ background: ink.blue }} />
          Links · Nord
        </span>
        <span>
          <i style={{ background: ink.violet }} />
          Rechts · Süd
        </span>
      </p>
      <div className="dv-interactive">
        <Plot height={146}>
          <BarChart
            data={days}
            accessibilityLayer={false}
            margin={{ top: 10, left: 0, bottom: 8, right: 0 }}
            barGap={4}
            barCategoryGap="16%"
          >
            {grid}
            <XAxis dataKey="day" hide />
            <YAxis {...axis} width={26} interval={0} ticks={[0, 40, 80]} domain={[0, 80]} />
            <Bar dataKey="north" fill={ink.blue} {...anim} />
            <Bar dataKey="south" fill={ink.violet} {...anim} />
          </BarChart>
        </Plot>
        <div
          role="group"
          aria-label="Lieferungen nach Tag und Region"
          aria-describedby="directions"
          className="dv-hits"
        >
          {values.map((v, i) => (
            <button
              key={i}
              id={'bar-' + i}
              type="button"
              aria-label={seriesName(i)}
              aria-pressed={cursor === i && pin}
              tabIndex={i === cursor ? 0 : -1}
              onKeyDown={(e) => key(e, i)}
              onClick={() => {
                move(i)
                show(!pin || cursor !== i)
              }}
            />
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="dv-days">
        {days.map((d) => (
          <span key={d.day}>
            {d.day}
            <br />
            {d.year}
          </span>
        ))}
      </div>
      <div className="dv-readout">
        <div role="status">{pin ? seriesName(cursor) : 'Wert antippen oder mit Enter festhalten'}</div>
        {pin && <B onClick={close}>Hinweis schliessen</B>}
      </div>
      <small id="directions">
        Links und rechts wechseln den Tag. Oben und unten wechseln die Region. Escape schliesst den Hinweis.
      </small>
    </figure>
  )
}

const revenue = [
  { month: 'März', value: 120 },
  { month: 'April', value: 75 },
  { month: 'Mai', value: 110 },
]
function Amounts() {
  const [short, set] = useState(false)
  const data = short ? revenue.slice(1) : revenue
  const title = 'Umsatz · ' + data[0].month + ' bis Mai 2026'
  return (
    <div className="stack chart-case">
      <Check checked={short} set={set}>
        Nur April und Mai
      </Check>
      <div role="status" aria-atomic="true">
        <h2>{title}</h2>
        <p>
          {short
            ? 'Der Umsatz stieg von April bis Mai um 35 CHF.'
            : 'Nach dem Rückgang um 45 CHF im April lag der Umsatz im Mai noch 10 CHF unter dem Märzstand.'}
        </p>
      </div>
      <div>
        <a
          href="#report"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('report').focus()
          }}
        >
          Zu den Monatswerten
        </a>
      </div>
      <p>CHF pro Monat</p>
      <Plot height={125}>
        <LineChart {...base} margin={{ top: 20, right: 10, left: 0, bottom: 0 }} data={data}>
          {grid}
          <XAxis {...axis} padding={{ left: 16, right: 16 }} dataKey="month" height={26} interval={0} />
          <YAxis {...axis} ticks={[0, 60, 120]} width={32} domain={[0, 120]} />
          <Line {...anim} dataKey="value" stroke={ink.blue} strokeWidth={2} dot={{ fill: ink.blue, r: 3.5 }}>
            {tags}
          </Line>
        </LineChart>
      </Plot>
      <section id="report" aria-label="Monatswerte" tabIndex={0}>
        <Data title={title} heads={['Monat', 'Umsatz in CHF']} rows={data.map((d) => [d.month, d.value])} />
      </section>
    </div>
  )
}
export const dataviz = {
  dataviz: {
    visits: Visits,
    conflict: Conflict,
    orders: Orders,
    light: Light,
    delivery: Deliveries,
    distance: Distance,
    spread: Spread,
    newyear: NewYear,
    inspect: Inspect,
    amounts: Amounts,
  },
}
