import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import * as U from '../.bound'
import { Bold, Italic, Pin, ChevronRight, ChevronLeft } from 'lucide-react'
import { B, Feedback, useMediaQuery } from './common'
import { Workspace, Side } from './workspace'

function Path({ short = false }) {
  const sections = [
    'Start',
    'Planung',
    'Öffentliche Gebäude',
    'Bauprojekte',
    'Schulhaus Nord und Erweiterung der Sporthalle',
  ]
  const [page, go] = useState(4)
  useEffect(() => {
    const sync = () => go(/^#ebene-[0-4]$/.test(location.hash) ? Number(location.hash.slice(-1)) : 4)
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const title = useRef(null)
  function visit(e, i) {
    if (e.ctrlKey || e.altKey || e.shiftKey || e.metaKey) return
    go(i)
    requestAnimationFrame(() => requestAnimationFrame(() => title.current?.focus()))
  }
  const positions = short && page > 2 ? [0, -1, page - 1, page] : sections.slice(0, page + 1).map((_, i) => i)
  return (
    <>
      <U.Breadcrumb aria-label="Seitenpfad">
        <U.BreadcrumbList>
          {positions.map((i, k) => (
            <Fragment key={i}>
              <U.BreadcrumbItem>
                {k > 0 && <ChevronRight aria-hidden size={14} style={{ flexShrink: 0 }} />}
                {i === page ? (
                  <U.BreadcrumbPage>{sections[i]}</U.BreadcrumbPage>
                ) : i === -1 ? (
                  <U.DropdownMenu>
                    <U.DropdownMenuTrigger
                      render={<B variant="ghost" size="icon" aria-label="Zwischenebenen anzeigen" />}
                    >
                      <U.BreadcrumbEllipsis />
                    </U.DropdownMenuTrigger>
                    <U.DropdownMenuContent>
                      {sections.slice(1, page - 1).map((v, j) => (
                        <U.DropdownMenuItem
                          key={v}
                          nativeButton={false}
                          render={<a href={'#ebene-' + (j + 1)} />}
                          onClick={(e) => visit(e, j + 1)}
                        >
                          {v}
                        </U.DropdownMenuItem>
                      ))}
                    </U.DropdownMenuContent>
                  </U.DropdownMenu>
                ) : (
                  <U.BreadcrumbLink href={'#ebene-' + i} onClick={(e) => visit(e, i)}>
                    {sections[i]}
                  </U.BreadcrumbLink>
                )}
              </U.BreadcrumbItem>
            </Fragment>
          ))}
        </U.BreadcrumbList>
      </U.Breadcrumb>
      <section className="ruled">
        <h2 ref={title} tabIndex={-1} id={'ebene-' + page}>
          {sections[page]}
        </h2>
        {page === 4 ? (
          <p>Neubau für zwölf Schulklassen · Bezug 2028</p>
        ) : (
          <a href={'#ebene-' + (page + 1)} className="underline" onClick={(e) => visit(e, page + 1)}>
            {sections[page + 1]}
          </a>
        )}
      </section>
    </>
  )
}
const reports = [
  ['Übersicht', 'Überschuss', 'CHF 4 200'],
  ['Erträge', 'Gesamteinnahmen', 'CHF 12 400'],
  ['Kosten', 'Gesamtausgaben', 'CHF 8 200'],
]
function Reports({ start = 0 }) {
  const [api, bind] = useState(),
    [i, select] = useState(start),
    [detail, open] = useState(null)
  const root = useRef(null)
  useEffect(() => {
    if (!api) return
    function changed() {
      const target = api.selectedScrollSnap()
      // Do not leave focus in a slide that just disappeared.
      if (root.current?.querySelector('[data-slot=carousel-item]:focus-within'))
        root.current.focus({ preventScroll: true })
      select(target)
      open(null)
    }
    api.on('select', changed)
    return () => api.off('select', changed)
  }, [api])
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  return (
    <U.Carousel
      ref={root}
      opts={{ startIndex: start, duration: reduced ? 0 : 22 }}
      setApi={bind}
      aria-label="Berichte Oktober"
      aria-roledescription="Karussell"
      tabIndex={0}
    >
      <U.CarouselContent>
        {reports.map(([name, label, amount], j) => (
          <U.CarouselItem
            key={name}
            inert={i !== j}
            aria-hidden={i !== j}
            aria-roledescription="Folie"
            aria-label={name + ' · ' + (j + 1) + ' von 3'}
          >
            <U.Card size="sm">
              <U.CardHeader>
                <U.CardDescription>Oktober 2026</U.CardDescription>
                <U.CardTitle>{name}</U.CardTitle>
              </U.CardHeader>
              <U.CardContent className="stack">
                <p>{['Einnahmen und Ausgaben', 'Einnahmen des Monats', 'Ausgaben des Monats'][j]}</p>
                <div>
                  <B aria-expanded={detail === j} onClick={() => open(detail === j ? null : j)}>
                    {name} {detail === j ? 'schliessen' : 'öffnen'}
                  </B>
                </div>
                {detail === j && (
                  <p>
                    {label} · {amount}
                  </p>
                )}
              </U.CardContent>
            </U.Card>
          </U.CarouselItem>
        ))}
      </U.CarouselContent>
      <div className="between mt-3">
        <U.CarouselPrevious aria-label="Vorheriger Bericht" disabled={false} aria-disabled={i === 0} />
        <span role="status">Bericht {i + 1} von 3</span>
        <U.CarouselNext
          aria-label="Nächster Bericht"
          disabled={false}
          aria-disabled={i === reports.length - 1}
        />
      </div>
    </U.Carousel>
  )
}
// Filtering in cmdk can leave the input pointing at the previous option.
// Keep the example's accessible reference in sync with the real selection.
function trackCommandSelection(input) {
  const root = input.closest('[data-slot="command"]')
  const sync = () => {
    const active = root.querySelector('[role="option"][aria-selected="true"]:not([aria-disabled="true"])')
    if (active?.id) {
      if (input.getAttribute('aria-activedescendant') !== active.id)
        input.setAttribute('aria-activedescendant', active.id)
    } else input.removeAttribute('aria-activedescendant')
  }
  const observer = new MutationObserver(sync)
  observer.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['aria-selected', 'aria-activedescendant'],
  })
  sync()
  return () => observer.disconnect()
}

function Palette({ dialog = false }) {
  const [message, say] = useState(''),
    [term, search] = useState(''),
    [open, show] = useState(false)
  const field = useRef(null)
  const bindField = useCallback((input) => {
    field.current = input
    if (!input) return
    const stop = trackCommandSelection(input)
    return () => {
      stop()
      field.current = null
    }
  }, [])
  // cmdk scrolls the first match into view on mount. In a late-loading frame
  // this also scrolls the handbook, even when the reader is in another section.
  const [ready, reveal] = useState(dialog)
  useEffect(() => {
    if (ready) return
    if (window.parent === window) {
      reveal(true)
      return
    }
    // The next task also runs in offscreen frames, where paint can be suspended.
    const timer = window.setTimeout(() => reveal(true), 0)
    return () => window.clearTimeout(timer)
  }, [ready])
  // The filtered command stays selected after execution. Resetting the
  // query here would announce the first command instead of the result.
  const pending = useRef('')
  function perform(result) {
    if (dialog) {
      pending.current = result
      show(false)
    } else {
      say(result)
    }
  }
  function filter(value) {
    say('')
    search(value)
  }
  const content = (
    <>
      <U.Command label="Befehle für den Bericht" style={ready ? undefined : { display: 'none' }}>
        <U.CommandInput
          ref={bindField}
          value={term}
          onValueChange={filter}
          placeholder="Befehl suchen"
          aria-describedby="rights"
        />
        <U.CommandList label="Passende Befehle">
          <U.CommandEmpty>Kein Befehl gefunden. Lösche den Suchtext.</U.CommandEmpty>
          <U.CommandGroup heading="Monatsbericht">
            <U.CommandItem onSelect={() => perform('Bericht gespeichert.')}>Bericht speichern</U.CommandItem>
            <U.CommandItem onSelect={() => perform('Export vorbereitet.')}>Bericht exportieren</U.CommandItem>
            <U.CommandItem disabled>Bericht freigeben</U.CommandItem>
          </U.CommandGroup>
        </U.CommandList>
      </U.Command>
      <small id="rights">Nur die Leitung darf Berichte freigeben.</small>
      <div className="line">
        <B
          onClick={() => {
            filter('')
            field.current?.focus()
          }}
        >
          Suche leeren
        </B>
        {dialog && <B onClick={() => show(false)}>Schliessen</B>}
      </div>
    </>
  )
  return (
    <>
      {dialog ? (
        <U.Dialog
          open={open}
          onOpenChange={(v) => {
            if (v) {
              pending.current = ''
              filter('')
            }
            show(v)
          }}
          onOpenChangeComplete={(visible) => {
            // The feedback outside the dialog becomes accessible again on close.
            if (!visible && pending.current) {
              say(pending.current)
              pending.current = ''
            }
          }}
        >
          <U.DialogTrigger render={<B />}>Befehle öffnen</U.DialogTrigger>
          <U.DialogContent showCloseButton={false} initialFocus={field}>
            <U.DialogTitle>Bericht bearbeiten</U.DialogTitle>
            {content}
          </U.DialogContent>
        </U.Dialog>
      ) : (
        content
      )}
      {/* Base UI keeps explicit live regions available during modal focus restoration. */}
      <div role="status" aria-live="polite" className="feedback">
        {message}
      </div>
    </>
  )
}
function Keys({ sequence = false }) {
  const [v, edit] = useState('Quartalsbericht'),
    [saved, save] = useState('')
  function apply() {
    if (v.trim()) save(v.trim())
  }
  return (
    <div className="stack">
      <U.Label htmlFor="report">Berichtstitel</U.Label>
      <U.Input
        id="report"
        value={v}
        onChange={(e) => edit(e.target.value)}
        onKeyDown={(e) => {
          if (
            !sequence &&
            (e.ctrlKey || e.metaKey) &&
            e.key === 'Enter' &&
            !e.nativeEvent.isComposing &&
            !e.repeat
          ) {
            e.preventDefault()
            apply()
          }
        }}
      />
      {!v.trim() ? (
        <p>Gib zuerst einen Titel ein.</p>
      ) : sequence ? (
        <p>
          Zum Knopf wechseln <U.Kbd>Tab</U.Kbd> dann <U.Kbd>Enter</U.Kbd>
        </p>
      ) : (
        <p>
          Im Feld{' '}
          <U.KbdGroup>
            <U.Kbd>
              {/Mac|iPad|iPhone/.test(navigator.platform) ? (
                <>
                  <span aria-hidden>⌘</span>
                  <span className="sr-only">Befehlstaste</span>
                </>
              ) : (
                'Strg'
              )}
            </U.Kbd>{' '}
            + <U.Kbd>Enter</U.Kbd>
          </U.KbdGroup>
        </p>
      )}
      <div>
        <B primary disabled={!v.trim()} onClick={apply}>
          Titel übernehmen
        </B>
      </div>
      <Feedback>{saved ? 'Zuletzt übernommen · ' + saved : ''}</Feedback>
    </div>
  )
}

function Pages({ start = 3, many = false }) {
  const records = ['Garten', 'Markt', 'Ufer', 'Park', 'Wiese']
  const [count, limit] = useState(many ? 54 : 5),
    [page, go] = useState(start)
  const [returned, say] = useState('')
  const h = useRef(null)
  const last = Math.ceil(count / 2),
    first = page * 2 - 1
  const small = useMediaQuery('(max-width: 370px)')
  const nums = Array.from(new Set(many && small ? [1, page, last] : [1, page - 1, page, page + 1, last]))
    .filter((n) => n > 0 && n <= last)
    .sort((a, b) => a - b)
  function jump(n, max = last) {
    go(Math.min(max, n))
    say(n > max ? 'Die frühere Seite ' + n + ' entfällt. Hier ist die letzte gültige Seite.' : '')
    requestAnimationFrame(() => h.current?.focus())
  }
  function link(n, dir) {
    const label = dir === 'prev' ? 'Vorherige Seite' : dir === 'next' ? 'Nächste Seite' : 'Seite ' + n
    if (n < 1 || n > last) return <U.PaginationItem aria-hidden="true" className="empty-step" />
    return (
      <U.PaginationItem>
        <U.PaginationLink
          aria-label={label}
          href={'#bern-' + start + '-' + n}
          isActive={!dir && page === n}
          onClick={(e) => {
            e.preventDefault()
            jump(n)
          }}
        >
          {dir === 'prev' ? <ChevronLeft aria-hidden /> : dir === 'next' ? <ChevronRight aria-hidden /> : n}
        </U.PaginationLink>
      </U.PaginationItem>
    )
  }
  return (
    <section className="stack">
      <h2
        ref={h}
        tabIndex={-1}
        id={'bern-' + start + '-' + page}
        aria-describedby={returned ? 'notice' : undefined}
      >
        Bern · {first === count ? first : first + '–' + (first + 1)} von {count} Projekten
      </h2>
      {returned && <p id="notice">{returned}</p>}
      {!many &&
        records.slice(first - 1, Math.min(first + 1, count)).map((name) => (
          <div className="between" key={name}>
            {name}
            {name === 'Wiese' && (
              <B
                onClick={() => {
                  limit(4)
                  jump(3, 2)
                }}
              >
                Entfernen
              </B>
            )}
          </div>
        ))}
      <U.Pagination aria-label={many ? 'Projektseiten · Start bei ' + start : 'Projektseiten'}>
        <U.PaginationContent className="steady-pages">
          {link(page - 1, 'prev')}
          {nums.map((n, i) => (
            <Fragment key={n}>
              {i > 0 && n - nums[i - 1] > 1 && (
                <U.PaginationItem>
                  <U.PaginationEllipsis />
                </U.PaginationItem>
              )}
              {link(n)}
            </Fragment>
          ))}
          {link(page + 1, 'next')}
        </U.PaginationContent>
      </U.Pagination>
      {!many && count === 4 && (
        <div>
          <a
            href="#bern-3-3"
            className="underline"
            onClick={(e) => {
              e.preventDefault()
              jump(3)
            }}
          >
            Alter Link zur Seite 3
          </a>
        </div>
      )}
    </section>
  )
}
function PagerCases() {
  return (
    <>
      {[1, 14, 27].map((n) => (
        <Pages key={n} start={n} many />
      ))}
    </>
  )
}
function ReportTabs({ auto = false, line = false }) {
  return (
    <>
      <h2>Monatsbericht · Aufträge</h2>
      <small>
        {auto ? 'Direkt mit dem Fokus' : 'Auswahl bestätigen'} · {line ? 'Linie' : 'Fläche'}
      </small>
      <U.Tabs defaultValue={0}>
        <U.TabsList
          activateOnFocus={auto}
          variant={line ? 'line' : 'default'}
          aria-label={line ? 'Aufträge · Linie' : 'Aufträge'}
        >
          <U.TabsTrigger value={0}>Übersicht</U.TabsTrigger>
          <U.TabsTrigger value={1}>Einzelheiten</U.TabsTrigger>
        </U.TabsList>
        <U.TabsContent value={0} tabIndex={0}>
          24 abgeschlossen · 3 offen
        </U.TabsContent>
        <U.TabsContent value={1} tabIndex={0}>
          <p>18 abgeschlossen im Inland</p>
          <p>6 abgeschlossen im Ausland</p>
          <p>3 offen im Inland</p>
        </U.TabsContent>
      </U.Tabs>
    </>
  )
}
function Format({ long = false }) {
  const [tools, setTools] = useState(['Fett'])
  const [pinned, setPinned] = useState(false)
  const pressed = 'aria-pressed:bg-primary aria-pressed:text-primary-foreground'
  return (
    <>
      <h2>Monatsbericht</h2>
      <p
        style={{
          fontWeight: tools.includes('Fett') ? 700 : 400,
          fontStyle: tools.includes('Kursiv') ? 'italic' : 'normal',
        }}
      >
        Rückblick auf den Oktober
      </p>
      <div
        className={
          long ? 'text-tools flex flex-col items-start gap-6' : 'text-tools flex flex-wrap items-center gap-5'
        }
      >
        <U.ToggleGroup
          multiple
          spacing={long ? 2 : 0}
          size="lg"
          orientation={long ? 'vertical' : 'horizontal'}
          variant="outline"
          aria-label="Textformat"
          onKeyDown={(e) => {
            // The exported group does not forward orientation to Base UI.
            if (!long || !['ArrowUp', 'ArrowDown'].includes(e.key)) return
            e.preventDefault()
            const keys = Array.from(e.currentTarget.querySelectorAll('button:not(:disabled)'))
            const n = keys.indexOf(e.target)
            keys[(n + (e.key === 'ArrowDown' ? 1 : -1) + keys.length) % keys.length].focus()
          }}
          value={tools}
          onValueChange={setTools}
        >
          <U.ToggleGroupItem value="Fett" className={pressed}>
            <Bold aria-hidden />
            {long ? 'Fett formatieren' : 'Fett'}
          </U.ToggleGroupItem>
          <U.ToggleGroupItem value="Kursiv" className={pressed}>
            <Italic aria-hidden />
            {long ? 'Kursiv formatieren' : 'Kursiv'}
          </U.ToggleGroupItem>
        </U.ToggleGroup>
        <U.Toggle size="lg" variant="outline" className={pressed} pressed={pinned} onPressedChange={setPinned}>
          <Pin aria-hidden fill={pinned ? 'currentColor' : 'none'} />
          Bericht anheften
        </U.Toggle>
      </div>
      <Feedback>{pinned ? 'Bericht angeheftet' : 'Bericht nicht angeheftet'}</Feedback>
    </>
  )
}
export const navigation = {
  breadcrumb: { task: Path, compare: () => <Path short /> },
  carousel: { task: Reports, compare: () => <Reports start={2} /> },
  command: { task: Palette, compare: () => <Palette dialog /> },
  kbd: { task: Keys, compare: () => <Keys sequence /> },
  'navigation-menu': { task: Workspace, compare: () => <Workspace small /> },
  sidebar: { task: Side, compare: () => <Side icons />, states: () => <Side mobile /> },
  pagination: { task: Pages, compare: PagerCases },
  tabs: {
    task: ReportTabs,
    compare: () => (
      <>
        <ReportTabs auto />
        <ReportTabs auto line />
      </>
    ),
  },
  'toggle-group': { task: Format, compare: () => <Format long /> },
}
