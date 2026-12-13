import {
  Calendar,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  Checkbox,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '../.bound'
import { useState } from 'react'
import { de } from 'react-day-picker/locale'
import { CalendarDays } from 'lucide-react'
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBarChart,
  RadialBar,
  CartesianGrid,
  XAxis,
  YAxis,
} from 'recharts'
import { useTable } from 'tanstack-v9'
import { B, Check } from './ui'
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
} from 'tanstack-v9'

// New in v9: declare the features this table uses — anything you don't
// register is tree-shaken out of the bundle.
export const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
})

const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni']
const palette = ['#1d4ed8', '#60a5fa', '#a5c8fc', '#344965', '#8495aa']
function Values({ headers, rows, total }) {
  const row = (fields) =>
    fields.map((v, i) =>
      i ? (
        <TableCell key={i} className="text-right">
          {v}
        </TableCell>
      ) : (
        <TableHead key={i} scope="row">
          {v}
        </TableHead>
      ),
    )
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {headers.map((h, i) => (
            <TableHead scope="col" key={h} className={i ? 'text-right' : ''}>
              {h}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r, i) => (
          <TableRow key={i}>{row(r)}</TableRow>
        ))}
      </TableBody>
      {total && (
        <TableFooter>
          <TableRow>{row(total)}</TableRow>
        </TableFooter>
      )}
    </Table>
  )
}
function Visits({ name }) {
  const radar = name === 'chart-radar',
    area = name === 'chart-area',
    line = name === 'chart-line'
  const data = [186, 305, 237, radar ? 273 : 73, 209, 214].map((visits, i) => ({
    visits,
    month: months[i].slice(0, 3),
  }))
  const Chart = area ? AreaChart : line ? LineChart : BarChart
  const tooltip = <ChartTooltip content={<ChartTooltipContent />} />
  return (
    <>
      <div className="between">
        <h2>Desktop-Besuche</h2>
        <small>Januar – Juni{area ? ' 2024' : ''}</small>
      </div>
      <ChartContainer
        config={{ visits: { label: 'Besuche', color: palette[0] } }}
        aria-label="Desktop-Besuche von Januar bis Juni"
      >
        {radar ? (
          <RadarChart data={data} outerRadius="76%">
            <PolarGrid />
            <PolarAngleAxis dataKey="month" />
            <PolarRadiusAxis domain={[0, 320]} tickCount={5} tick={false} axisLine={false} />
            {tooltip}
            <Radar
              dataKey="visits"
              fill={palette[0]}
              fillOpacity={0.18}
              stroke={palette[0]}
              dot
              isAnimationActive={false}
            />
          </RadarChart>
        ) : (
          <Chart data={data} margin={{ top: 18, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis width={32} domain={[0, 400]} axisLine={false} tickLine={false} />
            {tooltip}
            {line ? (
              <Line
                dataKey="visits"
                type="natural"
                strokeWidth={2}
                stroke={palette[0]}
                isAnimationActive={false}
              />
            ) : area ? (
              <Area
                dataKey="visits"
                type="natural"
                stroke={palette[0]}
                fill={palette[1]}
                isAnimationActive={false}
              />
            ) : (
              <Bar
                dataKey="visits"
                radius={4}
                fill={palette[0]}
                label={{ position: 'top' }}
                isAnimationActive={false}
              />
            )}
          </Chart>
        )}
      </ChartContainer>
      <small>
        {radar
          ? 'Alle Achsen von 0 bis 320 · Höchstwert im Februar'
          : 'Nach dem Tief im April steigt die Zahl bis Juni auf 214.'}
      </small>
      <Values headers={['Monat', 'Besuche']} rows={data.map((r, i) => [months[i], r.visits])} />
    </>
  )
}
function Circles({ name }) {
  const pie = name === 'chart-pie',
    labels = pie ? ['Webseite', 'Telefon', 'Schalter'] : ['Portal', 'E-Mail', 'Telefon', 'Schalter', 'Brief']
  const data = (pie ? [100, 60, 40] : [275, 200, 187, 173, 90]).map((value, i) => ({
    name: labels[i],
    value,
    fill: palette[i],
  }))
  const tooltip = <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
  return (
    <>
      <h2>{pie ? '200 Kursanmeldungen' : 'Anfragen nach Eingangskanal'}</h2>
      <small>
        {pie
          ? 'Oktober 2026 · Anteil an allen Anmeldungen'
          : 'Oktober · Ein voller Ring entspricht 300 Anfragen.'}
      </small>
      <ChartContainer config={{ value: { label: pie ? 'Anmeldungen' : 'Anfragen' } }}>
        {pie ? (
          <PieChart>
            {tooltip}
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              startAngle={90}
              endAngle={-270}
              isAnimationActive={false}
            />
          </PieChart>
        ) : (
          <RadialBarChart
            data={[...data].reverse()}
            startAngle={90}
            endAngle={-270}
            innerRadius="15%"
            outerRadius="100%"
          >
            <PolarAngleAxis type="number" domain={[0, 300]} tick={false} axisLine={false} />
            {tooltip}
            <RadialBar dataKey="value" background isAnimationActive={false} />
          </RadialBarChart>
        )}
      </ChartContainer>
      <Values
        headers={pie ? ['Kanal', 'Anzahl', 'Anteil'] : ['Aussen nach innen', 'Anfragen']}
        rows={data.map((d) => [
          <span className="line">
            <i style={{ width: 10, height: 10, background: d.fill }} />
            {d.name}
          </span>,
          d.value,
          ...(pie ? [d.value / 2 + ' %'] : []),
        ])}
      />
    </>
  )
}
function Activities() {
  const data = [
    [450, 300],
    [380, 420],
    [520, 120],
    [140, 550],
    [600, 350],
    [480, 400],
  ].map(([run, swim], i) => ({ run, swim, day: i + 15 + '. Juli' }))
  return (
    <>
      <h2>Aktivitätswerte · Juli 2024</h2>
      <small>Einheit unbekannt</small>
      <ChartContainer
        config={{
          run: { label: 'Laufen', color: palette[0] },
          swim: { label: 'Schwimmen', color: palette[2] },
        }}
      >
        <BarChart data={data} accessibilityLayer>
          <XAxis dataKey="day" tickFormatter={(t) => t.slice(0, 3)} />
          <ChartTooltip defaultIndex={0} content={<ChartTooltipContent />} />
          <Bar dataKey="run" stackId="a" fill={palette[0]} isAnimationActive={false} />
          <Bar dataKey="swim" stackId="a" fill={palette[2]} isAnimationActive={false} />
        </BarChart>
      </ChartContainer>
      <Values headers={['Juli', 'Laufen', 'Schwimmen']} rows={data.map((d) => [d.day, d.run, d.swim])} />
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
const payments = [
  ['anna', 'Ausstehend', '100.00'],
  ['beat', 'Bezahlt', '125.00'],
  ['clara', 'Bezahlt', '75.00'],
].map(([id, status, amount]) => ({ email: id + '@example.com', status, amount }))
const columns = [
  { accessorKey: 'email', filterFn: 'includesString', sortingFn: 'text' },
  { accessorKey: 'status' },
  { accessorKey: 'amount' },
]
function Payments() {
  const [sorting, onSortingChange] = useState([{ id: 'email', desc: false }]),
    [columnFilters, onColumnFiltersChange] = useState([]),
    [rowSelection, onRowSelectionChange] = useState({ 0: true }),
    [columnVisibility, onColumnVisibilityChange] = useState({}),
    [pagination, onPaginationChange] = useState({ pageIndex: 0, pageSize: 2 })
  const table = useTable({
    features,
    data: payments,
    columns,
    state: { sorting, columnFilters, rowSelection, columnVisibility, pagination },
    onSortingChange,
    onColumnFiltersChange,
    onRowSelectionChange,
    onColumnVisibilityChange,
    onPaginationChange,
  })
  const email = table.getColumn('email'),
    status = table.getColumn('status')
  return (
    <>
      <h2>Zahlungen</h2>
      <Label htmlFor="filter">E-Mail filtern</Label>
      <Input
        type="search"
        id="filter"
        value={email.getFilterValue() ?? ''}
        onChange={(e) => {
          email.setFilterValue(e.target.value)
          table.setPageIndex(0)
        }}
      />
      <Check checked={status.getIsVisible()} set={(v) => status.toggleVisibility(v)}>
        Status anzeigen
      </Check>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead aria-label="Auswahl" />
            <TableHead aria-sort={sorting[0]?.desc ? 'descending' : 'ascending'}>
              <button onClick={() => email.toggleSorting(!sorting[0]?.desc)}>
                E-Mail {sorting[0]?.desc ? '↓' : '↑'}
              </button>
            </TableHead>
            {status.getIsVisible() && <TableHead>Status</TableHead>}
            <TableHead>USD</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={row.original.email + ' auswählen'}
                  checked={row.getIsSelected()}
                  onCheckedChange={(v) => row.toggleSelected(v)}
                />
              </TableCell>
              {row.getVisibleCells().map((c) => (
                <TableCell key={c.id}>{c.getValue()}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <small role="status">
        {table.getFilteredRowModel().rows.length} Treffer · {Object.keys(rowSelection).length} insgesamt
        ausgewählt
      </small>
      <div className="between">
        <B disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>
          Vorherige Seite
        </B>
        <B disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
          Nächste Seite
        </B>
      </div>
    </>
  )
}
function Dates({ name }) {
  const picker = name === 'date-picker',
    [chosen, set] = useState(new Date(2026, 10, 12))
  const value = chosen.toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' })
  const calendar = (
    <Calendar
      locale={de}
      weekStartsOn={1}
      mode="single"
      required
      defaultMonth={chosen}
      selected={chosen}
      disabled={new Date(2026, 10, 13)}
      onSelect={set}
      autoFocus={picker}
    />
  )
  return (
    <>
      <h2>Lieferdatum</h2>
      {picker ? (
        <Popover>
          <PopoverTrigger render={<B />}>
            <CalendarDays />
            {value}
          </PopoverTrigger>
          <PopoverContent style={{ width: 'fit-content', maxWidth: '100vw', padding: 4 }}>
            {calendar}
          </PopoverContent>
        </Popover>
      ) : (
        calendar
      )}
      <small>Am 13. November 2026 ist keine Lieferung möglich.</small>
      {!picker && <output>Gewählt · {value}</output>}
    </>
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
