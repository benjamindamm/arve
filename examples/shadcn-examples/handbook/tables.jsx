import { useRef, useState, useLayoutEffect } from 'react'
import { useTable } from 'tanstack-v9'
import { CalendarDays } from 'lucide-react'
import { de } from 'react-day-picker/locale'
import * as U from '../.bound'
import { features } from '../registry/data'
import { B, Feedback } from './common'

const day = (d) => new Date(2026, 10, d, 12)
const format = (d) => d.toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' })
function zurichDay() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Zurich',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(new Date())
  const field = (name) => Number(parts.find((x) => x.type === name).value)
  return new Date(field('year'), field('month') - 1, field('day'), 12)
}
function Dates({ picker = false, optional = false, range = false }) {
  const [chosen, set] = useState(optional ? undefined : range ? { from: day(30), to: day(31) } : day(30))
  const [shown, open] = useState(false)
  const [restarted, restart] = useState(false)
  const label = range ? 'Lieferzeitraum' : 'Lieferdatum'
  const display = range
    ? chosen?.from
      ? format(chosen.from) + (chosen.to ? ' bis ' + format(chosen.to) : ' · Ende wählen')
      : 'Zeitraum wählen'
    : chosen
      ? format(chosen)
      : 'Datum wählen'
  const current = useRef(null)
  const calendar = (
    <U.Calendar
      locale={de}
      weekStartsOn={1}
      today={zurichDay()}
      mode={range ? 'range' : 'single'}
      required={!optional}
      selected={chosen}
      defaultMonth={(range ? chosen?.from : chosen) ?? day(30)}
      disabled={day(32)}
      {...(range ? { excludeDisabled: true, min: 1 } : {})}
      onSelect={(date) => {
        if (range) {
          const blocked = day(32)
          blocked.setHours(0, 0, 0, 0)
          const from = chosen?.from
          restart(
            Boolean(
              from &&
              !chosen.to &&
              date?.from &&
              !date.to &&
              ((from < blocked && date.from > blocked) || (from > blocked && date.from < blocked)),
            ),
          )
        }
        set(date)
        if (picker) open(false)
      }}
      autoFocus={picker}
    />
  )
  return (
    <>
      {picker ? (
        <div>
          <U.Popover open={shown} onOpenChange={open}>
            <U.PopoverTrigger ref={current} render={<B />} aria-describedby="delivery-window">
              <CalendarDays aria-hidden />
              {label} · {display}
            </U.PopoverTrigger>
            <U.PopoverContent
              className="date-panel"
              align="start"
              aria-label="Lieferdatum wählen"
              initialFocus={() =>
                document.querySelector('[data-slot=calendar] [data-day][tabindex="0"]') || false
              }
              finalFocus={current}
            >
              <div className="calendar-scroll">{calendar}</div>
              <div className="between">
                <B onClick={() => open(false)}>Schliessen</B>
                {optional && chosen && (
                  <B
                    onClick={() => {
                      set(undefined)
                      open(false)
                    }}
                  >
                    Datum löschen
                  </B>
                )}
              </div>
            </U.PopoverContent>
          </U.Popover>
        </div>
      ) : (
        <>
          <h2>{label}</h2>
          {calendar}
          <output>
            {display}
            {restarted ? ' · Neuer Beginn, weil der 2. Dezember gesperrt ist.' : ''}
          </output>
        </>
      )}
      <small id="delivery-window">Lieferort Zürich · Am 2. Dezember 2026 ist keine Lieferung möglich.</small>
    </>
  )
}
function Rooms() {
  return (
    <U.Table>
      <U.TableCaption>Raumnutzung · Oktober 2026</U.TableCaption>
      <U.TableHeader>
        <U.TableRow>
          <U.TableHead scope="col">Raum</U.TableHead>
          <U.TableHead scope="col" className="numeric">
            Stunden
          </U.TableHead>
          <U.TableHead scope="col" className="numeric">
            CHF
          </U.TableHead>
        </U.TableRow>
      </U.TableHeader>
      <U.TableBody>
        {[
          ['Atelier', 10, 450],
          ['Seminarraum', 8, 360],
          ['Werkraum', 6, 270],
        ].map(([name, time, cost]) => (
          <U.TableRow key={name}>
            <U.TableHead scope="row">{name}</U.TableHead>
            <U.TableCell className="numeric">{time}</U.TableCell>
            <U.TableCell className="numeric">{cost}</U.TableCell>
          </U.TableRow>
        ))}
      </U.TableBody>
      <U.TableFooter>
        <U.TableRow>
          <U.TableHead scope="row">Total</U.TableHead>
          <U.TableCell className="numeric">24</U.TableCell>
          <U.TableCell className="numeric">1’080</U.TableCell>
        </U.TableRow>
      </U.TableFooter>
    </U.Table>
  )
}
function ProjectCosts() {
  const table = useRef(null),
    [over, change] = useState(false)
  useLayoutEffect(() => {
    const panel = table.current.parentElement
    function size() {
      // Column labels scale with the root font, independently of the table element.
      const font = parseFloat(getComputedStyle(table.current.tHead.rows[0].cells[0]).fontSize)
      const visible = Math.max(2, Math.min(4, Math.floor(panel.clientWidth / Math.max(72, font * 4.65))))
      panel.style.setProperty('--project-col', panel.clientWidth / visible + 'px')
      const scroll = visible < 4
      change(scroll)
      if (scroll) {
        panel.tabIndex = 0
        panel.setAttribute('role', 'region')
        panel.setAttribute('aria-label', 'Projektdaten seitlich verschieben')
      } else for (const attr of ['tabindex', 'role', 'aria-label']) panel.removeAttribute(attr)
    }
    const observer = new ResizeObserver(size)
    observer.observe(panel)
    observer.observe(table.current)
    size()
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <h2 id="project-title">Projektvergleich · November 2026</h2>
      {over && (
        <small>Kosten in CHF · Für die Leitung seitlich scrollen. Der Projektname bleibt stehen.</small>
      )}
      <U.Table ref={table} className="wide-projects" aria-labelledby="project-title">
        <U.TableHeader>
          <U.TableRow>
            <U.TableHead scope="col" rowSpan={2} id="project">
              Projekt
            </U.TableHead>
            <U.TableHead scope="colgroup" colSpan={2} id="cost">
              <span className={over ? 'sr-only' : ''}>Kosten in CHF</span>
            </U.TableHead>
            <U.TableHead scope="col" rowSpan={2} id="lead">
              Leitung
            </U.TableHead>
          </U.TableRow>
          <U.TableRow>
            <U.TableHead scope="col" className="numeric" id="budget">
              Budget
            </U.TableHead>
            <U.TableHead scope="col" className="numeric" id="paid">
              Bezahlt
            </U.TableHead>
          </U.TableRow>
        </U.TableHeader>
        <U.TableBody>
          {[
            ['Garten', 300, 250, 'Alex'],
            ['Ufer', 600, 450, 'Nora'],
            ['Park', 200, 130, 'Sam'],
          ].map(([name, plan, total, lead], i) => (
            <U.TableRow key={name}>
              <U.TableHead scope="row" id={'row-' + i} headers="project">
                {name}
              </U.TableHead>
              <U.TableCell className="numeric" headers={'row-' + i + ' cost budget'}>
                {plan}
              </U.TableCell>
              <U.TableCell className="numeric" headers={'row-' + i + ' cost paid'}>
                {total}
              </U.TableCell>
              <U.TableCell headers={'row-' + i + ' lead'}>{lead}</U.TableCell>
            </U.TableRow>
          ))}
        </U.TableBody>
      </U.Table>
    </>
  )
}
const columns = [
  { accessorKey: 'project', filterFn: 'includesString', sortingFn: 'text' },
  { accessorKey: 'amount', sortingFn: 'alphanumeric' },
]
const projects = [
  { id: 'garden', receipt: 782, date: 4, project: 'Garten', amount: 250 },
  { id: 'river', receipt: 790, date: 7, project: 'Ufer', amount: 450 },
  { id: 'market', receipt: 851, date: 16, project: 'Markt', amount: 150, locked: true },
  { id: 'park', receipt: 891, date: 22, project: 'Park', amount: 130 },
]
function Working({ single = false }) {
  const [sorting, onSortingChange] = useState([{ id: 'project', desc: false }])
  const [columnFilters, onColumnFiltersChange] = useState([])
  const [rowSelection, onRowSelectionChange] = useState(single ? {} : { garden: true, river: true })
  const [pagination, onPaginationChange] = useState({ pageIndex: 0, pageSize: 2 })
  const [detail, inspect] = useState(null),
    [proposal, preview] = useState(null)
  const table = useTable({
    features,
    data: projects,
    columns,
    getRowId: (row) => row.id,
    enableRowSelection: (row) => !row.original.locked,
    state: { sorting, columnFilters, rowSelection, pagination },
    onSortingChange,
    onColumnFiltersChange,
    onRowSelectionChange,
    onPaginationChange,
  })
  const project = table.getColumn('project')
  const filtered = table.getFilteredRowModel().rows
  const shown = table.getRowModel().rows
  const selected = projects.filter((p) => rowSelection[p.id])
  const hidden = selected.filter((p) => !filtered.some((r) => r.id === p.id))
  const outside = selected.filter(
    (p) => filtered.some((r) => r.id === p.id) && !shown.some((r) => r.id === p.id),
  )
  const many = selected.length > 0
  const canSelect = shown.filter((r) => r.getCanSelect())
  const checked = canSelect.filter((r) => r.getIsSelected()).length
  const total = (list) => list.reduce((sum, p) => sum + p.amount, 0)
  const search = useRef(null)
  function reset() {
    onColumnFiltersChange([])
    table.setPageIndex(0)
    search.current?.focus()
  }
  return (
    <>
      <div className="between">
        <U.Label htmlFor="project-search">Projekt filtern</U.Label>
        <B size="sm" onClick={reset}>
          Filter löschen
        </B>
      </div>
      <U.Input
        id="project-search"
        ref={search}
        type="search"
        value={project.getFilterValue() ?? ''}
        onChange={(e) => {
          project.setFilterValue(e.target.value)
          table.setPageIndex(0)
        }}
      />
      <U.Table>
        <U.TableCaption>Projektzahlungen · November 2026</U.TableCaption>
        <U.TableHeader>
          <U.TableRow>
            <U.TableHead scope="col">
              <U.Checkbox
                aria-label="Auswählbare Projekte dieser Seite"
                checked={!!checked && checked === canSelect.length}
                indeterminate={checked > 0 && checked < canSelect.length}
                disabled={canSelect.length === 0}
                onCheckedChange={(v) => {
                  preview(null)
                  inspect(null)
                  onRowSelectionChange((s) => ({
                    ...s,
                    ...Object.fromEntries(canSelect.map((r) => [r.id, v])),
                  }))
                }}
              />
            </U.TableHead>
            <U.TableHead scope="col" aria-sort={sorting[0]?.desc ? 'descending' : 'ascending'}>
              <button type="button" onClick={() => project.toggleSorting(!sorting[0]?.desc)}>
                Projekt <span aria-hidden>{sorting[0]?.desc ? '↓' : '↑'}</span>
              </button>
            </U.TableHead>
            <U.TableHead className="numeric" scope="col">
              Kosten in CHF
            </U.TableHead>
            {single && <U.TableHead scope="col">Daten</U.TableHead>}
          </U.TableRow>
        </U.TableHeader>
        <U.TableBody>
          {shown.map((row) => (
            <Row
              key={row.id}
              row={row}
              detail={detail}
              allowDetails={single}
              expanded={detail === row.id}
              inspect={inspect}
              many={many}
              reset={() => {
                preview(null)
                inspect(null)
              }}
            />
          ))}
          {!shown.length && (
            <U.TableRow>
              <U.TableCell colSpan={single ? 4 : 3}>Kein Treffer. Lösche den Filter.</U.TableCell>
            </U.TableRow>
          )}
        </U.TableBody>
      </U.Table>
      {shown.some((row) => row.original.locked) && (
        <small id="blocked">Markt ist in Prüfung und vom Export ausgeschlossen.</small>
      )}
      {single && many && <small>Beende die Auswahl, um Einzelheiten zu öffnen.</small>}
      {table.getPageCount() > 1 && (
        <div className="between">
          <B
            size="sm"
            aria-disabled={!table.getCanPreviousPage()}
            onClick={() => {
              if (table.getCanPreviousPage()) table.previousPage()
            }}
          >
            Zurück
          </B>
          <small>
            Seite {pagination.pageIndex + 1} von {table.getPageCount()}
          </small>
          <B
            size="sm"
            aria-disabled={!table.getCanNextPage()}
            onClick={() => {
              if (table.getCanNextPage()) table.nextPage()
            }}
          >
            Weiter
          </B>
        </div>
      )}
      <output>
        {filtered.length} Treffer · {selected.length} ausgewählt
        {hidden.length ? ' · ' + hidden.length + ' ausserhalb des Filters' : ''}
        {outside.length ? ' · ' + outside.length + ' auf anderer Seite' : ''}
      </output>
      {many && (
        <div className="stack">
          <div className="line">
            <B primary onClick={() => preview(selected)}>
              Export prüfen
            </B>
            <B
              onClick={() => {
                preview(null)
                onRowSelectionChange({})
                search.current?.focus()
              }}
            >
              Auswahl aufheben
            </B>
          </div>
        </div>
      )}
      {proposal && (
        <section aria-label="Exportvorschau" className="ruled">
          <h3>Vorgemerkter Export · CHF {total(proposal)}</h3>
          <p>{proposal.map((p) => p.project).join(' · ')}</p>
        </section>
      )}
    </>
  )
}
function Row({ row, expanded, allowDetails, inspect, many, reset }) {
  const { project, amount, locked } = row.original
  return (
    <>
      <U.TableRow data-state={row.getIsSelected() ? 'selected' : undefined}>
        <U.TableCell>
          <U.Checkbox
            checked={row.getIsSelected()}
            disabled={locked}
            aria-label={project + ' auswählen'}
            aria-describedby={locked ? 'blocked' : undefined}
            onCheckedChange={(v) => {
              reset()
              row.toggleSelected(v)
            }}
          />
        </U.TableCell>
        <U.TableHead scope="row">{project}</U.TableHead>
        <U.TableCell className="numeric">{amount}</U.TableCell>
        {allowDetails && (
          <U.TableCell>
            <B
              size="sm"
              aria-label={'Details · ' + project}
              aria-expanded={expanded}
              onClick={() => inspect(expanded ? null : row.id)}
              disabled={many}
            >
              Details
            </B>
          </U.TableCell>
        )}
      </U.TableRow>
      {expanded && (
        <U.TableRow>
          <U.TableCell colSpan={4}>
            Beleg · {project} · Nr. {row.original.receipt} · {row.original.date}. November 2026
          </U.TableCell>
        </U.TableRow>
      )}
    </>
  )
}
export const tables = {
  calendar: { task: Dates, compare: () => <Dates range /> },
  'date-picker': { task: () => <Dates picker />, compare: () => <Dates optional picker /> },
  table: { task: Rooms, compare: ProjectCosts },
  'data-table': { task: Working, compare: () => <Working single /> },
}
