import { useEffect, useRef, useState } from 'react'
import * as U from '../.bound'
import { B, Feedback, Sample, Samples } from './common'

function go(id) {
  requestAnimationFrame(() => document.getElementById(id)?.focus())
}
function jump(e, id) {
  e.preventDefault()
  go(id)
}

function Reading() {
  return (
    <article className="stack ly-article">
      <h1 id="outing" tabIndex={-1}>
        Begehung im Garten
      </h1>
      <div>
        <a href="#times" onClick={(e) => jump(e, 'times')}>
          Zu den Terminen
        </a>
      </div>
      <h2>Treffpunkt</h2>
      <p className="ly-measure">
        Wir treffen uns am Nordtor und gehen gemeinsam zum Teich. Der Weg dort ist stufenlos. Bei Regen
        beginnen wir die Runde im Glashaus.
      </p>
      <small>Textkante bei höchstens 38 ch</small>
      <h2 id="times" tabIndex={-1}>
        Termine
      </h2>
      <U.Table className="ly-table ly-tours">
        <U.TableCaption>Rundgänge im Mai</U.TableCaption>
        <U.TableHeader>
          <U.TableRow>
            <U.TableHead scope="col">Tag</U.TableHead>
            <U.TableHead className="ly-tour-summary" scope="col">
              Rundgang
            </U.TableHead>
            {['Beginn', 'Dauer', 'Leitung'].map((h) => (
              <U.TableHead className="ly-tour-part" key={h} scope="col">
                {h}
              </U.TableHead>
            ))}
          </U.TableRow>
        </U.TableHeader>
        <U.TableBody>
          {[
            ['12. Mai', '09:00', '45 Min.', 'Sam'],
            ['19. Mai', '14:00', '30 Min.', 'Alex'],
          ].map(([date, ...row]) => (
            <U.TableRow key={date}>
              <U.TableHead scope="row">{date}</U.TableHead>
              <U.TableCell className="ly-tour-summary">
                <span>{row[0]} Uhr</span>
                <span>{row[1]}</span>
                <span>Mit {row[2]}</span>
              </U.TableCell>
              {row.map((v) => (
                <U.TableCell className="ly-tour-part" key={v}>
                  {v}
                </U.TableCell>
              ))}
            </U.TableRow>
          ))}
        </U.TableBody>
      </U.Table>
      <div>
        <a href="#outing" onClick={(e) => jump(e, 'outing')}>
          Zum Seitenanfang
        </a>
      </div>
    </article>
  )
}

function Garden() {
  const [open, show] = useState(false)
  // Keep focus visible when the side area moves below the main content.
  useEffect(() => {
    if (!open) return
    const plan = document.getElementById('map')
    const observe = new ResizeObserver(() => {
      if (plan.contains(document.activeElement)) document.activeElement.scrollIntoView({ block: 'nearest' })
    })
    observe.observe(plan.parentElement)
    return () => observe.disconnect()
  }, [open])
  function close() {
    show(false)
    go('call-map')
  }
  return (
    <div
      className="ly-garden stack"
      data-open={open}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') close()
      }}
    >
      <div className="stack">
        <h2>Projekt Garten</h2>
        <ul className="ly-lines">
          <li>Nordtor · Weg zum Hochbeet verbreitern</li>
          <li>Südtor · Bank am Teich versetzen</li>
        </ul>
        <div>
          <B
            id="call-map"
            aria-expanded={open}
            aria-controls="map"
            onClick={() => {
              if (open) close()
              else {
                show(true)
                go('map-title')
              }
            }}
          >
            {open ? 'Plan ausblenden' : 'Lageplan öffnen'}
          </B>
        </div>
      </div>
      <aside id="map" hidden={!open} aria-labelledby="map-title" className="ly-plan">
        <h2 id="map-title" tabIndex={-1}>
          Lageplan
        </h2>
        <div className="ly-path">
          <strong>Nordtor</strong>
          <span>Hochbeet</span>
          <span>Teich</span>
          <strong>Südtor</strong>
        </div>
        <B onClick={close}>Schliessen</B>
      </aside>
    </div>
  )
}

function Channels({ value, change, invalid = false, required = false }) {
  return (
    <div className="stack ly-channel">
      <p id="channel-label">Wie möchtest du antworten?{required && ' (erforderlich)'}</p>
      <U.RadioGroup
        value={value}
        onValueChange={change}
        aria-labelledby="channel-label"
        aria-required={required}
        aria-invalid={invalid}
        aria-describedby={invalid ? 'channel-error' : undefined}
      >
        {['E-Mail', 'Brief'].map((c) => (
          <U.Label key={c} className="tap-row">
            <U.RadioGroupItem value={c} />
            {c}
          </U.Label>
        ))}
      </U.RadioGroup>
      {invalid && <U.FieldError id="channel-error">Wähle E-Mail oder Brief.</U.FieldError>}
    </div>
  )
}
function Contact() {
  const [channel, set] = useState('E-Mail')
  const [name, write] = useState('Alex')
  const [message, tell] = useState('')
  return (
    <Samples wide>
      <Sample label="Nur lesen">
        <U.Card className="ly-card">
          <h2>Kontakt</h2>
          <dl className="ly-lines">
            <div>
              <dt>Name</dt>
              <dd>Alex</dd>
            </div>
            <div>
              <dt>Wie möchtest du antworten?</dt>
              <dd>E-Mail</dd>
            </div>
          </dl>
        </U.Card>
      </Sample>
      <Sample label="Kontakt bearbeiten">
        <U.Card className="ly-card">
          <h2>Kontakt</h2>
          <U.Label htmlFor="person">Name</U.Label>
          <U.Input
            id="person"
            value={name}
            onChange={(e) => {
              write(e.target.value)
              tell('')
            }}
          />
          <Channels
            value={channel}
            change={(v) => {
              set(v)
              tell('')
            }}
          />
          <div>
            <B
              primary
              onClick={() => tell('Übernommen · ' + (name.trim() || 'Ohne Namen') + ' · ' + channel)}
            >
              Kontakt übernehmen
            </B>
          </div>
          <Feedback>{message}</Feedback>
        </U.Card>
      </Sample>
    </Samples>
  )
}
function Fields() {
  const [channel, set] = useState(null),
    [submitted, send] = useState(false)
  const invalid = submitted && !channel
  function submit(e) {
    e.preventDefault()
    send(true)
    if (!channel) requestAnimationFrame(() => document.querySelector('[role=radio]')?.focus())
  }
  return (
    <form className="stack" onSubmit={submit}>
      <h2>Kontakt</h2>
      <U.Label htmlFor="person">Name (freiwillig)</U.Label>
      <U.Input id="person" autoComplete="off" placeholder="Alex Beispiel" />
      <Channels
        value={channel}
        change={(v) => {
          set(v)
          send(false)
        }}
        invalid={invalid}
        required
      />
      <div className="line">
        <B primary type="submit">
          Angaben prüfen
        </B>
        {submitted && channel && (
          <B
            type="button"
            onClick={(e) => {
              e.currentTarget.form.reset()
              set(null)
              send(false)
              go('person')
            }}
          >
            Angaben zurücksetzen
          </B>
        )}
      </div>
      <Feedback>{submitted && channel ? 'Antwort per ' + channel + ' gewählt.' : ''}</Feedback>
    </form>
  )
}
const actions = ['Link kopieren', 'Drucken']
function LocalActions({ narrow, locked }) {
  const [feedback, tell] = useState('')
  function useAction(a) {
    tell('Gewählt · ' + a)
  }
  return (
    <Sample label={locked ? 'Nur lesen' : narrow ? 'Nebenaktionen im Menü' : 'Alle Befehle sichtbar'}>
      <section className={'ly-local ' + (narrow ? 'ly-compact' : '')}>
        <h2>Geplante Projekte</h2>
        {!locked && (
          <div className="line">
            <B primary onClick={() => useAction('Projekt anlegen')}>
              Projekt anlegen
            </B>
            {narrow ? (
              <U.DropdownMenu>
                <U.DropdownMenuTrigger render={<B />}>Weitere</U.DropdownMenuTrigger>
                <U.DropdownMenuContent align="end">
                  {actions.map((a) => (
                    <U.DropdownMenuItem key={a} onClick={() => useAction(a)}>
                      {a}
                    </U.DropdownMenuItem>
                  ))}
                </U.DropdownMenuContent>
              </U.DropdownMenu>
            ) : (
              actions.map((a) => (
                <B key={a} onClick={() => useAction(a)}>
                  {a}
                </B>
              ))
            )}
          </div>
        )}
        <span className="ly-list-subject">Garten · Markt · Ufer</span>
        {!locked && (
          <div className="ly-result" role="status">
            {feedback}
          </div>
        )}
      </section>
    </Sample>
  )
}
function Heads() {
  return (
    <>
      <LocalActions />
      <LocalActions narrow />
      <LocalActions locked />
    </>
  )
}

function JumpNav({ compact = false }) {
  const labels = ['Projekte', 'Rechnungen', 'Kontakte']
  const [active, mark] = useState(0),
    [open, show] = useState(false)
  const prefix = compact ? 'compact' : 'full',
    title = prefix + '-title'
  function close() {
    show(false)
    go('area-menu')
  }
  const nav = (
    <nav id={prefix + '-options'} aria-label={compact ? 'Hauptnavigation schmal' : 'Hauptnavigation breit'}>
      {labels.map((l, i) => (
        <a
          key={l}
          href={'#' + title}
          aria-current={active === i ? 'page' : undefined}
          onClick={(e) => {
            mark(i)
            show(false)
            jump(e, title)
          }}
        >
          {l}
        </a>
      ))}
    </nav>
  )
  return (
    <Sample label={compact ? 'Menü auf schmaler Fläche' : 'Sichtbare Hauptnavigation'}>
      <section
        className={'ly-navigation ' + (compact ? 'ly-compact' : '')}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && open) close()
        }}
      >
        <a className="ly-skip" href={'#' + title} onClick={(e) => jump(e, title)}>
          Zum Hauptinhalt
        </a>
        {compact ? (
          <>
            <div className="ly-pair">
              <B id="area-menu" aria-expanded={open} aria-controls="compact-list" onClick={() => show(!open)}>
                {open ? 'Menü schliessen' : 'Menü öffnen'}
              </B>
              <span>Bereich · {labels[active]}</span>
            </div>
            <div id="compact-list" hidden={!open}>
              {nav}
            </div>
          </>
        ) : (
          nav
        )}
        <div className="ly-current">
          <h2 id={title} tabIndex={-1}>
            {labels[active]}
          </h2>
          <p>{['Garten · Markt · Ufer', '2 offene Rechnungen', 'Sam · Projektleitung'][active]}</p>
        </div>
      </section>
    </Sample>
  )
}
function Frame() {
  return (
    <>
      <JumpNav />
      <JumpNav compact />
    </>
  )
}

function Status() {
  const summary = useRef(null),
    box = useRef(null)
  const [fits, set] = useState(false)
  useEffect(() => {
    const obs = new ResizeObserver(() => set(summary.current.offsetHeight + 32 <= box.current.clientHeight))
    obs.observe(summary.current)
    obs.observe(box.current)
    return () => obs.disconnect()
  }, [])
  return (
    <>
      <small>Projektansicht · Ausschnitt von 16 rem Höhe</small>
      <section ref={box} tabIndex={0} className="ly-scope" aria-label="Projektansicht" data-fits={fits}>
        <article className="stack">
          <h2>Projekt&shy;über&shy;sicht</h2>
          <p>
            Im Kundenportal sollen Rechnungen einfacher zu finden sein. Im nächsten Schritt prüfen wir die
            Suche und die Darstellung des Zahlungsstatus.
          </p>
          <h3>Ziel</h3>
          <p>Eine Rechnung über Datum oder Nummer finden und herunterladen.</p>
          <h3>Lieferumfang</h3>
          <ul className="ly-lines">
            <li>Rechnungsliste mit Filter</li>
            <li>Hinweis bei leerer Liste</li>
            <li>Rückmeldung zum Download</li>
          </ul>
          <h3>Nächste Schritte</h3>
          <p>
            Mit Beispielrechnungen prüfen, ob die Beschriftungen und die Reihenfolge der Aktionen verständlich
            sind.
          </p>
        </article>
        <aside ref={summary} aria-labelledby="summary-head" className="stack">
          <h2 id="summary-head">Projektstatus und Verantwortung</h2>
          <dl className="ly-lines">
            <div>
              <dt>Status</dt>
              <dd>In Planung</dd>
            </div>
            <div>
              <dt>Verantwortlich</dt>
              <dd>Team Kundenportal</dd>
            </div>
          </dl>
        </aside>
      </section>
      <small>Ende der Projektansicht</small>
    </>
  )
}
const entries = [
  ['Projekte', 'Aktive Vorhaben und nächste Schritte.', 'Garten · Rückmeldung klären'],
  ['Rechnungen', 'Zahlungsstatus und Belege.', '2 offene Rechnungen'],
  ['Kontakte', 'Ansprechpersonen und Zuständigkeiten.', 'Sam · Projektleitung'],
  ['Support', 'Offene Anfragen und Hilfe.', '1 Anfrage zum Liefertermin'],
]
function Entries() {
  const [i, open] = useState(null)
  if (i != null)
    return (
      <section className="stack">
        <h2 tabIndex={-1} id="entry-name">
          {entries[i][0]}
        </h2>
        <p>{entries[i][2]}</p>
        <div>
          <B
            onClick={() => {
              open(null)
              go('entry-' + i)
            }}
          >
            Zurück zur Übersicht
          </B>
        </div>
      </section>
    )
  return (
    <ul className="ly-entries">
      {entries.map(([name, text], i) => (
        <li key={name}>
          <U.Card className="ly-card">
            <h2>
              <button
                id={'entry-' + i}
                type="button"
                onClick={() => {
                  open(i)
                  go('entry-name')
                }}
              >
                {name}
              </button>
            </h2>
            <p>{text}</p>
          </U.Card>
        </li>
      ))}
    </ul>
  )
}

const activities = [
  ['19. Mai', '15:20', 'Rechnungsliste zur Prüfung freigegeben', 'Sam'],
  ['19. Mai', '10:05', 'Filter und leere Zustände ergänzt', 'Alex'],
  [
    '18. Mai',
    '12:40',
    'Darstellung der Zahlungsfrist für Rechnungen mit mehreren Teilzahlungen präzisiert',
    'Kim',
  ],
  ['18. Mai', '09:15', 'Belege aus dem Vormonat ergänzt', 'Sam'],
  ['15. Mai', '17:12', 'Texte zum Download überarbeitet', 'Kim'],
  ['15. Mai', '14:20', 'Suche nach Rechnungsnummer ergänzt', 'Alex'],
  ['14. Mai', '11:00', 'Beispielrechnungen eingetragen', 'Sam'],
  ['13. Mai', '15:50', 'Projekt angelegt', 'Alex'],
]
function Activity() {
  const table = useRef(null)
  const [scrolls, note] = useState(false)
  useEffect(() => {
    const area = table.current.closest('[data-slot=table-container]')
    area.setAttribute('role', 'region')
    area.setAttribute('aria-label', 'Aktivitäten durchblättern')
    const fit = () => {
      const head = table.current.tHead.getBoundingClientRect().height
      const limit = Math.min(288, 18 * parseFloat(getComputedStyle(document.documentElement).fontSize))
      // End should reveal complete rows. Keep a free page flow when the header grows.
      let height = head,
        count = 0
      for (const row of Array.from(table.current.tBodies[0].rows).reverse()) {
        const h = row.getBoundingClientRect().height
        if (height + h > limit) break
        height += h
        count++
      }
      // Use the final height of whole rows. It may be smaller than the theoretical limit.
      const compact = head > Math.ceil(height) / 4 || count < 2
      area.style.maxHeight = compact ? 'none' : Math.ceil(height) + 'px'
      area.style.scrollPaddingTop = head + 'px'
      if (compact) area.removeAttribute('tabindex')
      else area.tabIndex = 0
      area.dataset.sticky = String(!compact)
      note(!compact)
    }
    const observer = new ResizeObserver(fit)
    observer.observe(table.current)
    return () => observer.disconnect()
  }, [])
  return (
    <>
      {scrolls && (
        <small>
          Für ältere Einträge in der Liste nach oben wischen. Mit Tab zur Liste und mit Ende zum ältesten
          Eintrag.
        </small>
      )}
      <U.Table ref={table} className="ly-table ly-activity">
        <U.TableCaption>Änderungen im Kundenportal · Mai 2026 · neueste zuerst</U.TableCaption>
        <U.TableHeader>
          <U.TableRow>
            {['Zeitpunkt', 'Aktivität', 'Von'].map((t) => (
              <U.TableHead key={t} scope="col">
                {t}
              </U.TableHead>
            ))}
          </U.TableRow>
        </U.TableHeader>
        <U.TableBody>
          {activities.map(([date, time, what, who]) => (
            <U.TableRow key={time}>
              <U.TableHead scope="row">
                {date}
                <br />
                {time}
              </U.TableHead>
              <U.TableCell>
                {what}
                <span className="ly-actor"> · {who}</span>
              </U.TableCell>
              <U.TableCell>{who}</U.TableCell>
            </U.TableRow>
          ))}
        </U.TableBody>
      </U.Table>
    </>
  )
}
export const arrangements = {
  reading: Reading,
  garden: Garden,
  contact: Contact,
  fields: Fields,
  headings: Heads,
  frame: Frame,
  status: Status,
  entries: Entries,
  activity: Activity,
}
