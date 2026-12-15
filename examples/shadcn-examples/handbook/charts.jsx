import { useEffect, useRef, useState } from 'react'
import {
  useActiveTooltipDataPoints,
  AreaChart,
  Area,
  BarChart,
  Bar,
  CartesianGrid,
  LineChart,
  Line,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBarChart,
  RadialBar,
  Sector,
  ReferenceLine,
  LabelList,
} from 'recharts'
import * as U from '../.bound'
import { ChartFrame, Data, Tip, ink, order } from './chart-frame'
import { B, Feedback } from './common'

const names = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni']
const months = [186, 305, 237, 73, 209, 214].map((value, i) => ({
  label: names[i].slice(0, 3),
  month: names[i],
  value,
}))
const config = { value: { label: 'Besuche', color: ink.blue } }
const frame = { margin: { left: 0, bottom: 0, right: 12, top: 14 }, accessibilityLayer: true }
const yAxis = {
  width: 30,
  domain: [0, 400],
  ticks: [0, 100, 200, 300, 400],
  axisLine: false,
  tickLine: false,
}
const xAxis = { dataKey: 'label', tickLine: false, interval: 0, tickMargin: 6, minTickGap: 2 }
function Shape({ name }) {
  const line = name === 'chart-line',
    area = name === 'chart-area'
  const ShapeChart = line ? LineChart : area ? AreaChart : BarChart
  const note = line
    ? 'Auf den Rückgang von Februar bis April folgen zwei Anstiege.'
    : area
      ? 'Im April bleiben 73 Besuche. Im Mai sind es wieder 209.'
      : name === 'chart'
        ? 'Im April gab es 232 Besuche weniger als im Februar.'
        : 'Juni übertrifft Mai um fünf Besuche. Der April bleibt mit 73 der tiefste Monat.'
  return (
    <ChartFrame
      title="Desktop-Besuche"
      period="Januar bis Juni 2024"
      stamp="Stand 1. Juli 2024"
      note={note}
      config={config}
      graph={
        <ShapeChart {...frame} data={months}>
          <CartesianGrid vertical={false} />
          <XAxis {...xAxis} />
          <YAxis {...yAxis} />
          <Tip unit="" label={(p) => p.month} />
          {line ? (
            <Line
              dataKey="value"
              name="Besuche"
              type="linear"
              stroke={ink.blue}
              strokeWidth={2.5}
              dot={{ r: 3 }}
              isAnimationActive={false}
            />
          ) : area ? (
            <Area
              dataKey="value"
              name="Besuche"
              type="linear"
              stroke={ink.blue}
              strokeWidth={2.5}
              fill={ink.mid}
              fillOpacity={0.45}
              dot={{ r: 3 }}
              isAnimationActive={false}
            />
          ) : (
            <Bar
              dataKey="value"
              name="Besuche"
              fill={ink.blue}
              radius={[3, 3, 0, 0]}
              isAnimationActive={false}
              label={{ position: 'top', fill: ink.navy, fontSize: 11 }}
            />
          )}
        </ShapeChart>
      }
    >
      <Data
        title="Monatswerte 2024"
        heads={['Monat', 'Besuche']}
        rows={months.map((d) => [d.month, d.value])}
      />
    </ChartFrame>
  )
}
function Reload() {
  const [state, set] = useState('ready'),
    timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const values = (state === 'done' ? [24, 32, 31] : [24, 32, 28]).map((value, i) => ({
    label: i + 1 + '. Apr',
    value,
  }))
  function refresh() {
    if (state === 'busy' || state === 'done') return
    set('busy')
    timer.current = setTimeout(() => set(state === 'error' ? 'done' : 'error'), 1300)
  }
  return (
    <ChartFrame
      title="Lagerbestand in Stück"
      period="1. bis 3. April 2026"
      stamp={state === 'done' ? 'Abruf 4. April · 10.00 Uhr' : 'Abruf 4. April · 09.30 Uhr'}
      config={{ value: { label: 'Bestand', color: ink.blue } }}
      aux={
        <>
          <div>
            <B
              aria-busy={state === 'busy'}
              aria-disabled={state === 'busy' || state === 'done'}
              onClick={refresh}
            >
              {state === 'error' ? 'Erneut abrufen' : 'Stand aktualisieren'}
            </B>
          </div>
          <Feedback>
            {
              {
                busy: 'Abruf läuft. Der bisherige Stand bleibt sichtbar.',
                error: 'Abruf fehlgeschlagen. Der bisherige Stand gilt weiter.',
                done: 'Korrektur eingetroffen. 3. April · 31 Stück.',
              }[state]
            }
          </Feedback>
        </>
      }
      graph={
        <LineChart {...frame} data={values} margin={{ left: 8, right: 27, top: 8, bottom: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis {...xAxis} />
          <YAxis {...yAxis} domain={[0, 40]} ticks={[0, 20, 40]} />
          <Tip unit="Stück" />
          <Line
            name="Bestand"
            dataKey="value"
            strokeWidth={2.5}
            stroke={ink.blue}
            isAnimationActive={false}
          />
        </LineChart>
      }
      height={134}
      note={'Am letzten Messtag sind ' + values[2].value + ' Stück erfasst.'}
    >
      <Data
        title="Bestand im April"
        heads={['Messtag', 'Stück']}
        rows={values.map((d) => [d.label, d.value])}
      />
    </ChartFrame>
  )
}
function Gap({ name }) {
  const area = name === 'chart-area'
  const series = area
    ? [
        [1, 120],
        [2, 200],
        [5, 260],
        [6, null],
        [8, 140],
        [9, 170],
      ]
    : [
        ['Nov', 186],
        ['Dez', 305],
        ['Jan', 237],
        ['Feb', null],
        ['Mär', null],
        ['Apr', 209],
        ['Mai', 214],
      ]
  const values = series.map(([label, value], i) => ({
    label,
    value,
    long: area ? label + '. April' : label + ' ' + (i < 2 ? 2025 : 2026),
  }))
  const C = area ? AreaChart : LineChart,
    S = area ? Area : Line
  return (
    <ChartFrame
      title={area ? 'Bestand in Stück' : 'Desktop-Besuche'}
      period={area ? '1. bis 9. April 2026' : 'November 2025 bis Mai 2026'}
      stamp={area ? 'Stand 10. April 2026' : 'Stand 1. Juni 2026'}
      note={
        area
          ? 'Die Messpunkte liegen unterschiedlich weit auseinander. Am 6. April fehlt eine geplante Messung.'
          : 'Die Reihe setzt im April wieder ein. Im Februar und März wurde nicht gemessen.'
      }
      config={area ? { value: { label: 'Stück', color: ink.blue } } : config}
      graph={
        <C {...frame} margin={{ top: 12, right: 18, left: 0, bottom: 0 }} data={values}>
          <CartesianGrid vertical={false} />
          <YAxis {...yAxis} />
          {area ? (
            <XAxis {...xAxis} type="number" domain={[1, 9]} ticks={[1, 2, 5, 6, 8, 9]} />
          ) : (
            <XAxis {...xAxis} />
          )}
          {!area && (
            <ReferenceLine
              x="Jan"
              stroke={ink.grey}
              strokeDasharray="3 3"
              label={{ value: '2026', position: 'insideTopRight', fill: ink.grey }}
            />
          )}
          <Tip unit="" label={(p) => p.long} />
          <S
            type="linear"
            dataKey="value"
            name={area ? 'Stück' : 'Besuche'}
            strokeWidth={2.5}
            stroke={ink.blue}
            dot={{ r: 3 }}
            fill={area ? ink.mid : 'white'}
            fillOpacity={area ? 0.45 : 1}
            isAnimationActive={false}
            connectNulls={false}
          />
        </C>
      }
    >
      <Data
        title={area ? 'Messungen im April' : 'Besuche vor und nach dem Jahreswechsel'}
        heads={[area ? 'Tag' : 'Monat', area ? 'Stück' : 'Besuche']}
        rows={values.map((d) => [d.long, d.value])}
      />
    </ChartFrame>
  )
}
// Recharts currently maps ArrowLeft to the next row for both vertical layouts.
// In this local ranking the next bar lies below the current one.
function followRows(event) {
  const key = {
    ArrowDown: 'ArrowLeft',
    ArrowRight: 'ArrowLeft',
    ArrowUp: 'ArrowRight',
    ArrowLeft: 'ArrowRight',
  }[event.key]
  if (!key || !event.isTrusted || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  event.preventDefault()
  event.stopPropagation()
  event.target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
}
function Rank() {
  const series = [
    ['Kursprogramm', 305],
    ['Veranstaltungen', 237],
    ['Öffnungszeiten', 214],
    ['Medienanfragen', 73],
  ].map(([label, value]) => ({ label, value }))
  return (
    <ChartFrame
      title="Aufrufe nach Thema"
      onPlotKeyDown={followRows}
      period="Juni 2024"
      stamp="Stand 1. Juli 2024"
      config={{ value: { label: 'Aufrufe', color: ink.blue } }}
      note="Das Kursprogramm hat 68 Aufrufe mehr als die Veranstaltungen."
      graph={
        <BarChart
          data={series}
          layout="vertical"
          {...frame}
          margin={{ right: 27, top: 0, left: 0, bottom: 0 }}
        >
          <XAxis type="number" tickLine={false} domain={[0, 320]} ticks={[0, 150, 300]} />
          <YAxis dataKey="label" type="category" tickLine={false} width={110} interval={0} />
          <Tip unit="" />
          <Bar dataKey="value" name="Aufrufe" isAnimationActive={false} fill={ink.blue} barSize={20}>
            <LabelList dataKey="value" position="right" fill={ink.navy} />
          </Bar>
        </BarChart>
      }
    >
      <Data
        title="Rangfolge im Juni"
        heads={['Thema', 'Aufrufe']}
        rows={series.map((d) => [d.label, d.value])}
      />
    </ChartFrame>
  )
}
function Portions({ other = false }) {
  const values = (
    other
      ? [
          ['Webseite', 100],
          ['Telefon', 60],
          ['Schalter', 30],
          ['Weitere', 10],
        ]
      : [
          ['Webseite', 100],
          ['Telefon', 60],
          ['Schalter', 30],
          ['Brief', 6],
          ['E-Mail', 4],
        ]
  ).map(([channel, value], i) => ({ channel, value, fill: order[i] }))
  return (
    <ChartFrame
      title="200 Kursanmeldungen"
      period="Oktober 2026"
      stamp="Stand 1. November 2026"
      config={{ value: { label: 'Anmeldungen' } }}
      note={
        other
          ? 'Die 10 weiteren Anmeldungen bestehen aus 6 Briefen und 4 E-Mails.'
          : 'Die Webseite erreicht die Hälfte. Die beiden kleinsten Kanäle ergeben zusammen fünf Prozent.'
      }
      graph={
        <PieChart accessibilityLayer>
          <Tip unit="" hideLabel />
          <Pie
            data={values}
            nameKey="channel"
            dataKey="value"
            outerRadius="95%"
            startAngle={90}
            endAngle={-270}
            stroke="var(--background)"
            strokeWidth={2}
            isAnimationActive={false}
          />
        </PieChart>
      }
    >
      <Data
        title="Ab 12 Uhr im Uhrzeigersinn"
        colors={order}
        heads={['Kanal', 'Anzahl', 'Anteil']}
        rows={values.map((v) => [v.channel, v.value, v.value / 2 + ' %'])}
      />
    </ChartFrame>
  )
}
function Profile({ missing = false }) {
  const values = [
    ['Einstieg', 4],
    ['Suche', 5],
    ['Sprache', 3],
    ['Kontakt', missing ? null : 2],
    ['Lesen', 4],
  ].map(([label, value]) => ({ label, value }))
  const color = ink.blue
  return (
    <ChartFrame
      title="Kursportal · Beurteilung"
      period="November 2026 · 0 bis 5 Punkte"
      stamp="Stand 2. Dezember 2026"
      note={
        missing
          ? 'Für Kontakt fehlt die Beurteilung. Die vier übrigen Punkte bleiben sichtbar.'
          : 'Die Suche liegt bei 5 Punkten. Der Kontaktweg hat mit 2 Punkten den grössten Abstand zum Höchstwert.'
      }
      config={{ value: { label: 'Punkte', color } }}
      graph={
        <RadarChart data={values} outerRadius="60%" accessibilityLayer>
          <PolarGrid radialLines />
          <PolarAngleAxis dataKey="label" tick={{ fill: ink.navy, fontSize: 11 }} />
          <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 5]} tickCount={6} />
          <Tip unit="" />
          <Radar
            dataKey="value"
            name="Punkte"
            strokeWidth={2}
            stroke={missing ? 'none' : color}
            fill={missing ? 'none' : ink.pale}
            fillOpacity={0.5}
            dot={(props) =>
              props.payload?.value == null ? (
                <g key={props.index} />
              ) : (
                <circle key={props.index} fill={color} cx={props.cx} cy={props.cy} r={4} />
              )
            }
            activeDot={false}
            isAnimationActive={false}
          />
        </RadarChart>
      }
      height={202}
    >
      <Data
        title="Gleiche Skala für alle Kriterien"
        heads={['Kriterium', 'Punkte von 5']}
        rows={values.map((d) => [d.label, d.value])}
      />
    </ChartFrame>
  )
}
// Recharts anchors every radial tooltip at the centre. After Escape the
// bounding box stays dismissed at that coordinate, even for another ring.
// Reset the tooltip only when its actual channel changes.
function RingTip() {
  const points = useActiveTooltipDataPoints()
  return <Tip key={points?.[0]?.channel} hideLabel unit="" />
}
// Keep the full tracker available to Recharts hit testing. A zero measurement
// has one empty dashed track. A missing observation has no sector at all.
function ringBackground({ option, ...sector }, values) {
  if (values[sector.index]?.value !== 0) return <Sector {...sector} />
  return (
    <g>
      <Sector {...sector} fill="transparent" />
      <circle
        className="zero-track"
        cx={sector.cx}
        cy={sector.cy}
        r={(sector.innerRadius + sector.outerRadius) / 2}
        stroke={values[sector.index].fill}
        strokeWidth={2}
        strokeDasharray="3 3"
        fill="none"
        pointerEvents="none"
        aria-hidden
      />
    </g>
  )
}
function Radial({ missing = false }) {
  const values = ['Portal', 'E-Mail', 'Telefon', 'Schalter', 'Brief'].map((channel, i) => ({
    channel,
    value: (missing ? [275, 200, 197, 0, null] : [275, 200, 187, 173, 90])[i],
    fill: order[i],
  }))
  const plotted = values.filter((d) => d.value != null)
  return (
    <ChartFrame
      title={missing ? 'Anfragen nach Kanal · Alternativfall' : 'Anfragen nach Kanal'}
      period="Oktober 2026 · Vollkreis 300"
      stamp="Stand 1. November 2026"
      config={{ value: { label: 'Anfragen' } }}
      note={
        missing
          ? 'Der gestrichelte Ring steht für null Anfragen am Schalter. Für Briefe fehlt die Messung.'
          : 'Alle Bögen beginnen oben und wachsen im Uhrzeigersinn. 275 am Portal liegen 25 unter dem Skalenende.'
      }
      graph={
        <RadialBarChart
          data={plotted}
          accessibilityLayer
          startAngle={90}
          endAngle={-270}
          innerRadius="14%"
          outerRadius="98%"
        >
          <PolarRadiusAxis type="category" dataKey="channel" reversed tick={false} axisLine={false} />
          <PolarAngleAxis type="number" domain={[0, 300]} tick={false} axisLine={false} />
          <RingTip />
          <RadialBar
            dataKey="value"
            background={missing ? (sector) => ringBackground(sector, plotted) : true}
            isAnimationActive={false}
          />
        </RadialBarChart>
      }
    >
      <Data
        title="Ringe von aussen nach innen"
        colors={plotted.map((x) => x.fill)}
        heads={['Kanal', 'Anfragen']}
        rows={values.map((d) => [d.channel, d.value])}
      />
    </ChartFrame>
  )
}
function Sports({ compact = false }) {
  const data = [
    [450, 300],
    [380, 420],
    [520, 120],
    [140, 550],
    [600, 350],
    [480, 400],
  ].map(([run, swim], i) => ({ run, swim, label: i + 15 + '. Juli' }))
  const unit = 'Teilnahmen'
  const config = {
    run: { label: 'Laufen', color: ink.blue },
    swim: { label: 'Schwimmen', color: ink.violet },
  }
  return (
    <ChartFrame
      height={compact ? 248 : 178}
      title={'Sportwoche · ' + unit}
      period="15. bis 20. Juli 2024"
      stamp="Stand 21. Juli 2024"
      config={config}
      aux={
        <div className="line">
          <span>
            <i className="series-swatch" style={{ background: ink.blue }} />
            Laufen
          </span>
          <span>
            <i className="series-swatch" style={{ background: ink.violet }} />
            Schwimmen
          </span>
        </div>
      }
      note="Am 16. Juli hat Schwimmen 40 Teilnahmen mehr als Laufen."
      graph={
        <BarChart data={data} {...frame} margin={{ top: compact ? 92 : 14, left: 0, right: 12, bottom: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis {...xAxis} tickFormatter={(v) => v.slice(0, 3)} />
          <YAxis width={42} domain={[0, 1000]} ticks={[0, 500, 1000]} tickLine={false} axisLine={false} />
          <U.ChartTooltip
            defaultIndex={compact ? 0 : undefined}
            position={compact ? { x: 0, y: 0 } : undefined}
            isAnimationActive={false}
            cursor={false}
            itemSorter={(item) => (item.dataKey === 'run' ? 0 : 1)}
            content={
              <U.ChartTooltipContent
                indicator={compact ? 'line' : 'dot'}
                labelFormatter={(v) => v + ' · Teilnahmen'}
              />
            }
          />
          <Bar stackId="day" name="Laufen" dataKey="run" fill={ink.blue} isAnimationActive={false} />
          <Bar
            stackId="day"
            name="Schwimmen"
            dataKey="swim"
            fill={ink.violet}
            stroke="white"
            strokeWidth={1}
            isAnimationActive={false}
          />
        </BarChart>
      }
    >
      <Data
        title="Teilnahmen je Tag"
        heads={['Tag', 'Laufen', 'Schwimmen']}
        rows={data.map((d) => [d.label, d.run, d.swim])}
      />
    </ChartFrame>
  )
}
export const charts = {
  chart: { task: Shape, compare: Reload },
  'chart-area': { task: Shape, compare: Gap },
  'chart-line': { task: Shape, compare: Gap },
  'chart-bar': { task: Shape, compare: Rank },
  'chart-pie': { task: Portions, compare: () => <Portions other /> },
  'chart-radar': { task: Profile, compare: () => <Profile missing /> },
  'chart-radial': { task: Radial, compare: () => <Radial missing /> },
  'chart-tooltip': { task: Sports, compare: () => <Sports compact /> },
}
