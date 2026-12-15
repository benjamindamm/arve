import { useId, useRef, useState, useEffect, useLayoutEffect } from 'react'
import * as U from '../.bound'
import { FileText, AlertTriangle, Copy, Check as CheckIcon, Info, UserRound } from 'lucide-react'
import { display as previous } from '../registry/display'
import { Samples, Sample, Feedback, B } from './common'
import { messages } from './messages'

const course = [
  ['Anreise', 'Tram 9 bis Kursaal. Der Eingang liegt am Platz.'],
  ['Was bringe ich mit?', 'Stift und ein geladenes Notebook.'],
  ['Abmeldung', 'Bis Mittwoch beim Kursbüro.'],
]
function Questions({ multiple = true, locked = false }) {
  return (
    <U.Accordion multiple={multiple} defaultValue={['Anreise']}>
      {course.map(([question, answer], i) => (
        <U.AccordionItem value={question} key={question} disabled={locked && i === 2}>
          <U.AccordionTrigger>{question}</U.AccordionTrigger>
          <U.AccordionContent>{answer}</U.AccordionContent>
        </U.AccordionItem>
      ))}
    </U.Accordion>
  )
}
function Workshop() {
  return (
    <>
      <h2>Vor dem Kursbesuch</h2>
      <p>Der Vormittagskurs fällt aus. Der Kurs um 14 Uhr findet statt.</p>
      <Questions locked />
      <small>Abmeldung geschlossen · Kursbüro · Eingang, Raum 2.</small>
    </>
  )
}
function AnswerCases() {
  return (
    <Samples wide>
      {[false, true].map((m) => (
        <section key={String(m)}>
          <h2>{m ? 'Mehrere Antworten' : 'Eine Antwort'}</h2>
          <Questions multiple={m} />
        </section>
      ))}
    </Samples>
  )
}
function focusNext(id) {
  requestAnimationFrame(() => document.getElementById(id)?.focus())
}
function SaveAlert({ uncertain = false }) {
  const [status, set] = useState(uncertain ? 'unknown' : 'rejected')
  const [v, edit] = useState('Sommerfest')
  const [saved, write] = useState(uncertain ? 'Sommerfest' : 'Sommer')
  const pending = status === 'unknown'
  return (
    <>
      <U.Label htmlFor="project">Projektname{pending && ' (nur lesen)'}</U.Label>
      <U.Input
        id="project"
        value={v}
        onChange={(e) => {
          edit(e.target.value)
          set(e.target.value === saved ? 'saved' : 'dirty')
        }}
        readOnly={pending}
        aria-invalid={!v.trim()}
        aria-describedby={!v.trim() ? 'required' : undefined}
      />
      {!v.trim() && <p id="required">Gib vor dem Speichern einen Projektnamen ein.</p>}
      {pending || status === 'rejected' ? (
        <U.Alert variant={pending ? 'default' : 'destructive'} role={pending ? 'status' : 'alert'}>
          {pending ? <Info aria-hidden /> : <AlertTriangle aria-hidden />}
          <U.AlertTitle>{pending ? 'Antwort ausstehend' : 'Änderung abgelehnt'}</U.AlertTitle>
          <U.AlertDescription>
            {pending
              ? 'Die Verbindung wurde unterbrochen. Prüfe zuerst den gespeicherten Titel.'
              : 'Der bisherige Titel bleibt bestehen. Deine Eingabe ist noch da.'}
            <B
              onClick={() => {
                if (!pending) write(v)
                set('saved')
                focusNext('project')
              }}
            >
              {pending ? 'Stand prüfen' : 'Erneut speichern'}
            </B>
          </U.AlertDescription>
        </U.Alert>
      ) : (
        <div className="between">
          <Feedback>{status === 'dirty' ? 'Ungespeichert' : 'Gespeichert · ' + saved}</Feedback>
          {status === 'dirty' && (
            <B
              disabled={!v.trim()}
              onClick={() => {
                write(v)
                set('saved')
                focusNext('project')
              }}
            >
              Speichern
            </B>
          )}
        </div>
      )}
    </>
  )
}
function AlertSurfaces() {
  return (
    <Samples>
      {['Auf Weiss', 'Auf getönter Fläche'].map((label, i) => (
        <Sample label={label} key={label}>
          <div style={{ padding: 10, width: '100%', background: i ? '#dce3ed' : 'white', borderRadius: 12 }}>
            <U.Alert variant="destructive" role="note">
              <U.AlertTitle>Änderung abgelehnt</U.AlertTitle>
              <U.AlertDescription>Der bisherige Titel bleibt bestehen.</U.AlertDescription>
            </U.Alert>
          </div>
        </Sample>
      ))}
    </Samples>
  )
}
function Files() {
  const [done, set] = useState(false)
  return (
    <>
      <h2>Belege zum Spesenantrag</h2>
      {['Bahnbeleg.pdf', 'Hotelrechnung.pdf'].map((file, i) => {
        const failed = i === 1 && !done
        return (
          <U.Attachment key={file} state={failed ? 'error' : 'done'}>
            <U.AttachmentMedia>
              <FileText aria-hidden />
            </U.AttachmentMedia>
            <U.AttachmentContent>
              <U.AttachmentTitle id={'file-' + i}>{file}</U.AttachmentTitle>
              <U.AttachmentDescription
                role="group"
                aria-labelledby={'file-' + i + ' receipt-' + i}
                tabIndex={-1}
                id={'receipt-' + i}
              >
                PDF · {i ? 315 : 240} KB · {failed ? 'Übertragung fehlgeschlagen' : 'Gespeichert'}
              </U.AttachmentDescription>
            </U.AttachmentContent>
            {failed && (
              <U.AttachmentActions>
                <B
                  onClick={() => {
                    set(true)
                    focusNext('receipt-1')
                  }}
                  aria-label="Erneut übertragen · Hotelrechnung.pdf"
                >
                  Erneut übertragen
                </B>
              </U.AttachmentActions>
            )}
          </U.Attachment>
        )
      })}
    </>
  )
}
function ExpiredFile() {
  const [state, set] = useState('expired'),
    [restore, keep] = useState('expired')
  const file = 'Hotelrechnung-Seminar-Bern-Oktober.pdf'
  return (
    <>
      {state === 'removed' ? (
        <div className="between">
          <span>Beleg entfernt.</span>
          <B
            id="undo"
            onClick={() => {
              set(restore)
              focusNext('access')
            }}
          >
            Rückgängig
          </B>
        </div>
      ) : (
        <U.Attachment state="error" orientation="vertical">
          <U.AttachmentContent>
            <U.AttachmentTitle style={{ whiteSpace: 'normal', overflowWrap: 'anywhere' }}>
              {file}
            </U.AttachmentTitle>
            <U.AttachmentDescription>PDF · 315 KB · Zugriff abgelaufen</U.AttachmentDescription>
          </U.AttachmentContent>
          <div className="line">
            <B id="access" onClick={() => set('sent')} aria-disabled={state === 'sent'}>
              Zugriff anfragen
            </B>
            <B
              variant="ghost"
              aria-label={'Entfernen · ' + file}
              onClick={() => {
                keep(state)
                set('removed')
                focusNext('undo')
              }}
            >
              Entfernen
            </B>
          </div>
        </U.Attachment>
      )}
      <Feedback>{state === 'sent' ? 'Anfrage in der Vorschau erfasst.' : ''}</Feedback>
    </>
  )
}
function Preview({ small = false }) {
  const id = useId()
  return (
    <Samples>
      {[16 / 9, 4 / 3].map((ratio, i) => (
        <figure key={i} style={{ maxWidth: small ? '10rem' : '100%', width: '100%' }}>
          <U.AspectRatio ratio={small ? 4 / 3 : ratio}>
            <svg
              role="img"
              aria-label={
                i
                  ? 'Bergsee im Ausschnitt. Der Baum links liegt ausserhalb des Bilds.'
                  : 'Bergsee zwischen schneebedeckten Gipfeln mit einem Baum am linken Ufer.'
              }
              width="100%"
              viewBox="0 0 640 360"
              preserveAspectRatio={small && !i ? 'xMidYMid meet' : 'xMidYMid slice'}
              style={{ display: 'block', borderRadius: 12, height: '100%', background: '#f6f6f6' }}
            >
              <defs>
                <linearGradient id={id + i} x2="0" y2="1">
                  <stop stopColor="#82b8bd" />
                  <stop offset="1" stopColor="#28626d" />
                </linearGradient>
              </defs>
              <rect width="640" height="360" fill="#dce9ef" />
              <circle cx="470" cy="72" r="37" fill="#fff6cd" />
              <path d="M0 210L145 47 227 130 315 28 485 176 568 96 640 150V240H0" fill="#879faf" />
              <path
                d="M99 100l46-53 50 51-39-14-16 17-9-17zM252 101l63-73 81 71-60-26-10 19-27-21z"
                fill="white"
              />
              <path d="M0 154l124 46 116-45 105 63 169-83 126 37v78H0" fill="#477672" />
              <path d="M0 217h640v143H0" fill={'url(#' + id + i + ')'} />
              <path d="M0 179l171 50L0 258zm640 0L437 230l203 22z" fill="#244c40" />
              <path d="M24 180v-42h6v42z" fill="#6b4d34" />
              <path d="M9 153l18-42 18 42z" fill="#244c40" />
              <path d="M70 279h140m60-40h108m8 50h170M258 320h57" stroke="#fff8" strokeWidth="3" />
            </svg>
          </U.AspectRatio>
          <figcaption className="hint">
            {small ? (i ? '4∶3 · beschnitten' : '4∶3 · eingepasst') : i ? '4∶3 · Beitrag' : '16∶9 · Beitrag'}
          </figcaption>
        </figure>
      ))}
    </Samples>
  )
}
function Initials({ size = 'default', available = false }) {
  // A minimum font size can make two letters wider than a small avatar.
  // The visible name remains the identifier. Never shrink the reader's text.
  const measure = useRef(null)
  const [short, shorten] = useState(false)
  useLayoutEffect(() => {
    const text = measure.current
    const frame = text.parentElement
    const update = () => shorten(text.getBoundingClientRect().width + 2 > frame.clientWidth)
    const observer = new ResizeObserver(update)
    observer.observe(text)
    observer.observe(frame)
    update()
    return () => observer.disconnect()
  }, [])
  return (
    <U.Avatar aria-hidden="true" size={size}>
      <U.AvatarFallback>
        <span className="initials-width" ref={measure} data-letters="NK" />
        {short ? 'N' : 'NK'}
      </U.AvatarFallback>
      {available && <U.AvatarBadge className="bg-green-700" />}
    </U.Avatar>
  )
}
function Owners() {
  return (
    <>
      <h2>Verantwortlich für den Bericht</h2>
      <div className="line">
        <Initials available />
        <div>
          Nora Keller<p className="hint">Projektleitung · Heute erreichbar</p>
        </div>
      </div>
      <div className="line">
        <Initials />
        <div>
          Noah Kunz<p className="hint">Redaktion · Morgen erreichbar</p>
        </div>
      </div>
      <div className="line">
        <U.AvatarGroup aria-hidden="true">
          <Initials />
          <Initials />
          <U.AvatarGroupCount>+3</U.AvatarGroupCount>
        </U.AvatarGroup>
        <span>Fünf Beteiligte</span>
      </div>
    </>
  )
}
function AvatarSizes() {
  return (
    <>
      <div role="group" aria-labelledby="owner-name" className="stack">
        <strong id="owner-name">Nora Keller</strong>
        <div className="line">
          {['sm', 'default', 'lg'].map((size) => (
            <Sample label={size + ' · ' + { sm: 24, default: 32, lg: 40 }[size] + ' px'} key={size}>
              <Initials size={size} />
            </Sample>
          ))}
        </div>
      </div>
      <div className="line unknown-owner">
        <U.Avatar aria-hidden="true">
          <U.AvatarFallback>
            <UserRound size={16} />
          </U.AvatarFallback>
        </U.Avatar>
        <span>Unbekannte Person</span>
      </div>
    </>
  )
}
function Labels() {
  return (
    <>
      <h2>Posteingang</h2>
      <div className="between">
        Offene Anfragen<U.Badge variant="outline">12</U.Badge>
      </div>
      <div className="between">
        Zahlungsbeleg<U.Badge variant="destructive">Abgelehnt</U.Badge>
      </div>
      <div className="between" id="annual" tabIndex={-1}>
        Jahresbericht<U.Badge variant="secondary">Entwurf</U.Badge>
      </div>
      <div className="between">
        <U.Badge variant="ghost">Dokumente</U.Badge>
        <U.Badge variant="link" render={<a href="#annual" />}>
          Zum Jahresbericht
        </U.Badge>
      </div>
    </>
  )
}
function Projects({ single = false }) {
  const [open, set] = useState([])
  return (
    <div className="samples grid-projects" role="group" aria-label={single ? 'Projekt' : 'Zwei Projekte'}>
      {(single ? ['Bibliotheksumbau'] : ['Bibliotheksumbau', 'Kursraum']).map((title, i) => (
        <U.Card
          key={title}
          aria-describedby={single ? undefined : 'position' + i}
          size={single ? 'default' : 'sm'}
          role="article"
          aria-labelledby={'card' + i}
        >
          {!single && (
            <span id={'position' + i} className="sr-only">
              {i + 1} von 2
            </span>
          )}
          <U.CardHeader>
            <U.CardTitle>
              <h2 id={'card' + i}>{title}</h2>
            </U.CardTitle>
            <U.CardDescription>
              {i ? 'Geplant' : 'Drei Aufgaben offen. Die nächste Besprechung ist am 26. November.'}
            </U.CardDescription>
          </U.CardHeader>
          {open.includes(i) && (
            <U.CardContent id={'tasks' + i}>
              {i ? 'Raum reservieren' : 'Grundriss prüfen, Möbel auswählen und Termin bestätigen.'}
            </U.CardContent>
          )}
          <U.CardFooter style={{ marginTop: 'auto' }}>
            <B
              aria-expanded={open.includes(i)}
              aria-label={(open.includes(i) ? 'Schliessen' : 'Details') + ' · ' + title}
              onClick={() => set(open.includes(i) ? open.filter((x) => x !== i) : [...open, i])}
            >
              {open.includes(i) ? 'Schliessen' : 'Details'}
            </B>
          </U.CardFooter>
        </U.Card>
      ))}
    </div>
  )
}
function ReportCode({ compact = false }) {
  const [status, say] = useState('')
  const manual = useRef(null)
  const failed = status.startsWith('Kopieren nicht möglich')
  const code = compact
    ? '{"sprache":"de","format":"pdf"}'
    : JSON.stringify({ sprache: 'de', format: 'pdf' }, null, 2)
  async function copy() {
    const trigger = document.activeElement
    try {
      await navigator.clipboard.writeText(code)
      say('Kopiert')
    } catch {
      say('Kopieren nicht möglich. Kopiere den aktuellen Stand aus dem Textfeld.')
      requestAnimationFrame(() => {
        if (document.activeElement === trigger && document.hasFocus() && manual.current) {
          manual.current.focus()
          manual.current.select()
        }
      })
    }
  }
  return (
    <>
      <U.CodeBlock size={compact ? 'sm' : 'default'}>
        <U.CodeBlockHeader>
          <U.CodeBlockTitle>bericht.json</U.CodeBlockTitle>
          <U.CodeBlockActions>
            <B variant="ghost" onClick={copy}>
              {status === 'Kopiert' ? <CheckIcon /> : <Copy />}
              {status === 'Kopiert' ? 'Kopiert' : 'Kopieren'}
            </B>
          </U.CodeBlockActions>
        </U.CodeBlockHeader>
        <U.CodeBlockContent role="region" aria-label="Inhalt von bericht.json" lineNumbers={!compact}>
          {compact ? (
            <>
              <U.CodeBlockLine>{'{'}</U.CodeBlockLine>
              <U.CodeBlockLine>{'  "sprache": "de",'}</U.CodeBlockLine>
              <U.CodeBlockLine variant="removed">{'− "format": "csv"'}</U.CodeBlockLine>
              <U.CodeBlockLine variant="added">{'+ "format": "pdf"'}</U.CodeBlockLine>
              <U.CodeBlockLine>{'}'}</U.CodeBlockLine>
            </>
          ) : (
            code
          )}
        </U.CodeBlockContent>
        {compact && (
          <U.CodeBlockFooter>− entfernt · + ergänzt · Kopie als PDF-Konfiguration</U.CodeBlockFooter>
        )}
      </U.CodeBlock>
      <Feedback>{status}</Feedback>
      {failed && (
        <div className="stack">
          <U.Label htmlFor="current-code">Aktueller Stand · bericht.json</U.Label>
          <U.Textarea
            id="current-code"
            ref={manual}
            value={code}
            readOnly
            rows={compact ? 2 : 4}
            onFocus={(event) => event.currentTarget.select()}
          />
        </div>
      )}
    </>
  )
}
function Details() {
  const [open, set] = useState(true)
  const button = useRef(null)
  return (
    <>
      <h2>Quartiergarten</h2>
      <p>In Planung</p>
      <U.Collapsible open={open} onOpenChange={set}>
        <U.CollapsibleTrigger ref={button} render={<B />}>
          Projektdetails
        </U.CollapsibleTrigger>
        <U.CollapsibleContent>
          <div className="stack py-2">
            <p>Nordhof · Kontakt Mia Keller</p>
            <div>
              <B
                onClick={() => {
                  set(false)
                  button.current?.focus()
                }}
              >
                Details schliessen
              </B>
            </div>
          </div>
        </U.CollapsibleContent>
      </U.Collapsible>
    </>
  )
}
function First() {
  const [saved, save] = useState(false)
  return saved ? (
    <div className="line">
      <FileText aria-hidden />
      Jahresbericht.pdf · Beispieldatei hinzugefügt
      <B
        id="remove"
        aria-label="Entfernen · Jahresbericht.pdf"
        onClick={() => {
          save(false)
          focusNext('add')
        }}
      >
        Entfernen
      </B>
    </div>
  ) : (
    <U.Empty>
      <U.EmptyHeader>
        <U.EmptyMedia variant="icon">
          <FileText aria-hidden />
        </U.EmptyMedia>
        <U.EmptyTitle>Noch keine Dokumente</U.EmptyTitle>
        <U.EmptyDescription>Hier liegen künftig deine Berichte.</U.EmptyDescription>
      </U.EmptyHeader>
      <U.EmptyContent>
        <B
          primary
          id="add"
          onClick={() => {
            save(true)
            focusNext('remove')
          }}
        >
          Beispieldatei hinzufügen
        </B>
      </U.EmptyContent>
    </U.Empty>
  )
}
function EmptyCases() {
  const [filtered, filter] = useState(true),
    [access, request] = useState(false),
    [linked, connect] = useState(false)
  return (
    <div className="stack compact-empty">
      {[
        [
          filtered,
          'Keine Treffer',
          'Im Oktober gibt es keine Belege.',
          'Zeitraum zurücksetzen',
          () => filter(false),
          'September · Bahnbeleg.pdf',
        ],
        [
          !access,
          'Kein Zugriff',
          'Sam verwaltet die Belege.',
          'Zugriff anfragen',
          () => request(true),
          'Anfrage an Sam erfasst.',
        ],
        [
          !linked,
          'Quelle fehlt',
          'Für den Import ist noch kein Konto verbunden.',
          'Beispielkonto verbinden',
          () => connect(true),
          'Konto verbunden. Der Import kann beginnen.',
        ],
      ].map(([show, title, desc, button, act, done]) =>
        show ? (
          <U.Empty key={title}>
            <U.EmptyHeader>
              <U.EmptyTitle>{title}</U.EmptyTitle>
              <U.EmptyDescription>{desc}</U.EmptyDescription>
            </U.EmptyHeader>
            <U.EmptyContent>
              <B
                onClick={() => {
                  act()
                  focusNext(title)
                }}
              >
                {button}
              </B>
            </U.EmptyContent>
          </U.Empty>
        ) : (
          <p key={title} id={title} tabIndex={-1}>
            {done}
          </p>
        ),
      )}
    </div>
  )
}
function Reports({ single = false }) {
  const [id, pick] = useState(null),
    [marked, save] = useState([])
  return (
    <ul className="stack" aria-label={single ? 'Ein Jahresbericht' : 'Zwei Jahresberichte'}>
      {(single ? [2025] : [2025, 2024]).map((year) => (
        <li key={year}>
          <U.Item variant={single ? 'outline' : 'default'}>
            <U.ItemMedia>
              <FileText aria-hidden />
            </U.ItemMedia>
            <U.ItemContent>
              <U.ItemTitle>Jahresbericht {year}</U.ItemTitle>
              <U.ItemDescription>PDF · {year === 2025 ? 24 : 32} Seiten</U.ItemDescription>
            </U.ItemContent>
            <U.ItemActions>
              <B
                aria-label={(id === year ? 'Schliessen' : 'Öffnen') + ' · Jahresbericht ' + year}
                aria-expanded={id === year}
                onClick={() => pick(id === year ? null : year)}
              >
                {id === year ? 'Schliessen' : 'Öffnen'}
              </B>
              {!single && (
                <B
                  variant="ghost"
                  aria-pressed={marked.includes(year)}
                  aria-label={'Merken · Jahresbericht ' + year}
                  onClick={() =>
                    save(marked.includes(year) ? marked.filter((x) => x !== year) : [...marked, year])
                  }
                >
                  {marked.includes(year) ? 'Gemerkt' : 'Merken'}
                </B>
              )}
            </U.ItemActions>
          </U.Item>
          {id === year && (
            <p>
              Rückblick {year} · {year === 2025 ? 'Umbau der Bibliothek' : 'Planung des Umbaus'}
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}
function Amount() {
  const [amount, change] = useState(8)
  return (
    <>
      <U.Progress value={amount * 5}>
        <U.ProgressLabel>Bericht hochladen</U.ProgressLabel>
        <U.ProgressValue>{() => amount * 5 + ' %'}</U.ProgressValue>
      </U.Progress>
      <div className="between">
        <small>Jahresbericht.pdf · {amount} von 20 MB übertragen</small>
        <B onClick={() => change(amount === 20 ? 8 : amount + 4)}>
          {amount === 20 ? 'Zurücksetzen' : 'Weitere 4 MB'}
        </B>
      </div>
      <Feedback>{amount === 20 ? 'Übertragung abgeschlossen. Bericht verfügbar.' : ''}</Feedback>
    </>
  )
}
function SmallDetails() {
  return (
    <U.Card>
      <U.CardHeader>
        <U.CardTitle>Quartiergarten</U.CardTitle>
        <U.CardDescription>In Planung</U.CardDescription>
      </U.CardHeader>
      <U.CardContent>
        <U.Collapsible>
          <U.CollapsibleTrigger render={<B />}>Projektdetails</U.CollapsibleTrigger>
          <U.CollapsibleContent>
            <p>Standort · Nordhof</p>
            <p>Ansprechperson · Mia Keller</p>
          </U.CollapsibleContent>
        </U.Collapsible>
      </U.CardContent>
    </U.Card>
  )
}
function Upload() {
  const [state, set] = useState('idle'),
    timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  function start() {
    set('checking')
    timer.current = setTimeout(() => set('upload'), 1200)
  }
  return (
    <>
      <h2>Jahresbericht.pdf</h2>
      {state === 'checking' && (
        <U.Progress value={null} getAriaValueText={() => 'Gesamtgrösse noch unbekannt'}>
          <U.ProgressLabel>Grösse wird ermittelt</U.ProgressLabel>
        </U.Progress>
      )}
      {state === 'upload' && (
        <U.Progress value={40}>
          <U.ProgressLabel>Bericht hochladen</U.ProgressLabel>
          <U.ProgressValue>{() => '40 %'}</U.ProgressValue>
        </U.Progress>
      )}
      <Feedback>
        {
          {
            checking: 'Übertragung wird vorbereitet.',
            upload: '8 von 20 MB übertragen',
            stopped: 'Abgebrochen. Die Datei bleibt ausgewählt.',
            done: '20 MB übertragen. Datei verfügbar.',
          }[state]
        }
      </Feedback>
      <div className="line">
        <B
          id="continue"
          primary={state === 'upload'}
          aria-busy={state === 'checking'}
          aria-disabled={state === 'checking'}
          onClick={() => {
            if (state === 'checking') return
            if (state === 'upload') set('done')
            else start()
          }}
        >
          {{ idle: 'Übertragung starten', checking: 'Wird vorbereitet', upload: 'Übrige 12 MB übertragen' }[
            state
          ] || 'Erneut starten'}
        </B>
        {['upload', 'checking'].includes(state) && (
          <B
            onClick={() => {
              clearTimeout(timer.current)
              set('stopped')
              focusNext('continue')
            }}
          >
            Abbrechen
          </B>
        )}
      </div>
    </>
  )
}
function LoadingLabel({ reserve, children }) {
  if (!reserve) return children
  return (
    <span data-reserve-label={reserve}>
      <span>{children}</span>
    </span>
  )
}
function Loading({ name, partial = false }) {
  const skeleton = name === 'skeleton'
  const [state, set] = useState(partial ? 'ready' : 'initial'),
    [person, show] = useState(''),
    [retain, setRetain] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  function request() {
    if (skeleton && partial && state === 'ready') {
      set('partial')
      return
    }
    if (state === 'partial') {
      set('done')
      return
    }
    const next = state === 'ready' && !skeleton ? 'error' : 'done'
    setRetain(state === 'done')
    set('busy')
    timer.current = setTimeout(() => set(next), 1350)
  }
  const busy = state === 'busy',
    initial = state === 'initial' || state === 'partial'
  const rows =
    state === 'done' || (busy && retain)
      ? ['Nora Keller', 'Lea Berger']
      : partial && skeleton
        ? ['Nora Keller']
        : []
  return (
    <>
      <div className="between">
        <h2>Kontakte</h2>
        <B
          aria-disabled={busy}
          aria-busy={busy}
          onClick={() => {
            if (busy) return
            if (initial) set('done')
            else request()
          }}
        >
          <LoadingLabel reserve={skeleton && 'Laden abschliessen'}>
            {initial
              ? 'Laden abschliessen'
              : state === 'error'
                ? 'Erneut laden'
                : state === 'done' || (busy && retain)
                  ? 'Neu laden'
                  : skeleton
                    ? 'Weitere laden'
                    : 'Kontakte laden'}
          </LoadingLabel>
        </B>
      </div>
      <div className="line" role="status">
        {(busy || initial) && !skeleton && <U.Spinner aria-hidden="true" />}
        <LoadingLabel reserve={skeleton && 'Kontakte werden geladen'}>
          {busy || initial
            ? 'Kontakte werden geladen'
            : state === 'error'
              ? 'Verbindung unterbrochen. Bitte erneut laden.'
              : rows.length === 2
                ? '2 Kontakte geladen'
                : skeleton
                  ? '1 Kontakt geladen'
                  : 'Noch keine Abfrage'}
        </LoadingLabel>
      </div>
      <div className="stack" aria-busy={busy || initial}>
        {rows.map((v) => (
          <div className="line h-10" key={v}>
            <U.Avatar aria-hidden>
              <U.AvatarFallback>
                {v
                  .split(' ')
                  .map((x) => x[0])
                  .join('')}
              </U.AvatarFallback>
            </U.Avatar>
            <B variant="link" onClick={() => show(v)}>
              {v}
            </B>
          </div>
        ))}
        {(busy || initial) &&
          skeleton &&
          Array.from({ length: 2 - rows.length }, (_, i) => (
            <div className="line h-10" key={i} aria-hidden>
              <U.Skeleton className="ui-skeleton-avatar" />
              <U.Skeleton className="contact-name" />
            </div>
          ))}
      </div>
      {person && (
        <p>
          {person} · {person === 'Nora Keller' ? 'Projektleitung' : 'Redaktion'}
        </p>
      )}
    </>
  )
}
function Timeline() {
  const [done, set] = useState(false)
  return (
    <>
      <h2>Bericht erstellen</h2>
      <U.Trace>
        <U.TraceLine>
          <U.TraceTitle>09.15 · Daten eingelesen</U.TraceTitle>
        </U.TraceLine>
        <U.TraceCollapsible defaultOpen>
          <U.TraceCollapsibleTrigger>
            <U.TraceLine status="error">
              <U.TraceTitle>09.16 · Berechnung fehlgeschlagen</U.TraceTitle>
            </U.TraceLine>
          </U.TraceCollapsibleTrigger>
          <U.TraceCollapsibleContent>
            Verbindung unterbrochen. Der Import bleibt erhalten.
          </U.TraceCollapsibleContent>
        </U.TraceCollapsible>
        {done && (
          <U.TraceLine>
            <U.TraceTitle>09.18 · Berechnung wiederholt</U.TraceTitle>
          </U.TraceLine>
        )}
        <U.TraceLine status={done ? undefined : 'pending'}>
          <U.TraceTitle>{done ? '09.19 · Bericht erstellt' : 'Export wartet auf Berechnung'}</U.TraceTitle>
        </U.TraceLine>
      </U.Trace>
      <div>
        <B aria-disabled={done} onClick={() => set(true)}>
          Berechnung wiederholen
        </B>
      </div>
      <Feedback>{done ? 'Berechnung erfolgreich. Export abgeschlossen.' : ''}</Feedback>
    </>
  )
}
function Customer() {
  return (
    <>
      <h2>Bestellübersicht</h2>
      <h3>Kontakt</h3>
      <p>Lea Meier · lea.meier@example.ch</p>
      <U.Separator aria-hidden="true" />
      <h3>Versand</h3>
      <p>Standardversand · Lieferung in 2–3 Werktagen</p>
    </>
  )
}
function Split() {
  return (
    <div className="head-break">
      <h2>Bestellübersicht</h2>
      <U.Separator orientation="vertical" aria-hidden />
      <span>Kontakt</span>
      <U.Separator orientation="vertical" aria-hidden />
      <span>Versand</span>
    </div>
  )
}
function History() {
  return (
    <>
      <h2>Schulhaus West</h2>
      <h3>Aktivitäten</h3>
      <U.ScrollArea role="region" aria-label="Aktivitäten" style={{ height: 182 }}>
        <div className="stack px-2">
          {[
            'Bauplan aktualisiert',
            'Termin bestätigt',
            'Kosten geprüft',
            'Raumplan abgelegt',
            'Angebot angefragt',
            'Grundriss freigegeben',
            'Projekt angelegt',
          ].map((v, i) => (
            <p key={v} className="ruled">
              {v} · {12 - i}. November
            </p>
          ))}
        </div>
      </U.ScrollArea>
      <small>7 Einträge · bis zum 6. November</small>
    </>
  )
}
function OtherJobs() {
  return (
    <>
      <h2>Bericht erstellen</h2>
      <U.Trace>
        <U.TraceLine>
          <U.TraceTitle>09.15 · Daten eingelesen</U.TraceTitle>
        </U.TraceLine>
        <U.TraceCollapsible defaultOpen>
          <U.TraceCollapsibleTrigger>
            <U.TraceLine>
              <U.TraceTitle>Start 09.16 · Belegprüfung seit 09.18 unterbrochen</U.TraceTitle>
            </U.TraceLine>
          </U.TraceCollapsibleTrigger>
          <U.TraceCollapsibleContent>
            <U.Trace>
              <U.TraceLine>
                <U.TraceTitle>09.17 · Beträge geprüft</U.TraceTitle>
              </U.TraceLine>
              <U.TraceLine status="error">
                <U.TraceTitle>09.18 · Belegprüfung unterbrochen</U.TraceTitle>
              </U.TraceLine>
            </U.Trace>
          </U.TraceCollapsibleContent>
        </U.TraceCollapsible>
        <U.TraceLine status="pending">
          <U.TraceTitle>Export wartet auf die Belegprüfung</U.TraceTitle>
        </U.TraceLine>
      </U.Trace>
    </>
  )
}
function Horizon() {
  return (
    <>
      <h2>Schulhaus West</h2>
      <small>Projektphasen · Seitlich bis zur Abnahme scrollen</small>
      <U.ScrollArea
        className="horizontal-plan"
        role="region"
        aria-label="Zeitplan"
        style={{ width: '100%', maxWidth: 420 }}
      >
        <div className="line pb-4" style={{ width: 'max-content', flexWrap: 'nowrap' }}>
          {['Eingabe', 'Planung', 'Umbau', 'Kontrolle', 'Abnahme'].map((t, i) => (
            <div key={t} className="border-l px-4" style={{ minWidth: '7.5rem', whiteSpace: 'nowrap' }}>
              <b>{t}</b>
              <p>{1 + i * 3}. Mai</p>
            </div>
          ))}
        </div>
        <U.ScrollBar orientation="horizontal" />
      </U.ScrollArea>
    </>
  )
}
export const information = {
  accordion: { task: Workshop, compare: AnswerCases },
  alert: { task: SaveAlert, compare: () => <SaveAlert uncertain />, states: AlertSurfaces },
  attachment: { task: Files, compare: ExpiredFile },
  'aspect-ratio': { task: Preview, compare: () => <Preview small /> },
  avatar: { task: Owners, compare: AvatarSizes },
  badge: { task: previous.badge, compare: Labels },
  card: { task: () => <Projects single />, compare: Projects },
  collapsible: { task: SmallDetails, compare: Details },
  'code-block': { task: ReportCode, compare: () => <ReportCode compact /> },
  empty: { task: First, compare: EmptyCases },
  item: { task: Reports, compare: () => <Reports single /> },
  progress: { task: Amount, compare: Upload },
  skeleton: { task: Loading, compare: () => <Loading name="skeleton" partial /> },
  spinner: { task: Loading, compare: () => <Loading name="spinner" partial /> },
  trace: { task: Timeline, compare: OtherJobs },
  separator: { task: Customer, compare: Split },
  'scroll-area': { task: History, compare: Horizon },
  ...messages,
}
