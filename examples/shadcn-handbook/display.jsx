import { useState, useRef } from 'react'
import { B, Rows, Feedback, Copy, Icon } from './ui'
function Alert() {
  const [saved, set] = useState(false)
  return (
    <>
      <label>
        Projektname
        <input defaultValue="Sommerfest" onChange={() => set(false)} />
      </label>
      {saved ? (
        <div role="status" className="line card">
          <Icon name="check" />
          Speichervorgang im Beispiel erfolgreich.
        </div>
      ) : (
        <div className="card stack">
          <div className="error line" role="alert">
            <Icon name="warn" />
            <strong>Änderungen nicht gespeichert</strong>
          </div>
          <p>Die Speicherung wurde abgelehnt. Deine Eingaben bleiben erhalten. Versuche es jetzt erneut.</p>
          <div>
            <B onClick={() => set(true)}>Erneut speichern</B>
          </div>
        </div>
      )}
    </>
  )
}
function Uploads({ name }) {
  const [saved, set] = useState(false),
    [amount, change] = useState(8)
  if (name === 'progress')
    return (
      <>
        <div className="between">
          <label htmlFor="upload">Bericht hochladen</label>
          <b>{amount * 5} %</b>
        </div>
        <progress id="upload" max="20" value={amount} />
        <div className="between">
          <small>Jahresbericht.pdf · {amount} von 20 MB übertragen</small>
          <B onClick={() => change(amount === 20 ? 8 : amount + 4)}>
            {amount === 20 ? 'Zurücksetzen' : 'Weitere 4 MB'}
          </B>
        </div>
      </>
    )
  if (name === 'empty')
    return saved ? (
      <div role="status" className="card line">
        <Icon />
        Jahresbericht.pdf · Beispieldatei hinzugefügt<B onClick={() => set(false)}>Entfernen</B>
      </div>
    ) : (
      <div className="empty stack">
        <Icon />
        <h2>Noch keine Dokumente</h2>
        <small>Lade dein erstes Dokument hoch, um hier zu starten.</small>
        <B primary onClick={() => set(true)}>
          Dokument hochladen
        </B>
      </div>
    )
  return (
    <>
      <div className="between">
        <h2>Belege zum Spesenantrag</h2>
        <small>2 Dateien</small>
      </div>
      {['Bahnbeleg.pdf', 'Hotelrechnung.pdf'].map((t, i) => (
        <div key={t} className="between ruled">
          <div className="line">
            <Icon />
            <div>
              <b>{t}</b>
              <div className={i && !saved ? 'error' : 'hint'} role="status">
                {i && !saved
                  ? 'Übertragung fehlgeschlagen'
                  : (i ? 'PDF · 315 KB' : 'PDF · 240 KB') + ' · Gespeichert'}
              </div>
            </div>
          </div>
          {!!i && !saved && <B onClick={() => set(true)}>Erneut übertragen</B>}
        </div>
      ))}
    </>
  )
}
function Waiting({ name }) {
  const [done, set] = useState(false)
  return (
    <>
      <div className="between">
        <h2>Kontakte</h2>
        <B onClick={() => set(!done)}>{done ? 'Neu laden' : 'Laden abschliessen'}</B>
      </div>
      <div className="line" role="status">
        {!done && name === 'spinner' && <span className="spinner" />}
        {done ? '2 Kontakte geladen' : 'Kontakte werden geladen'}
      </div>
      {(name === 'skeleton' || done) &&
        ['Nora Keller', 'Lea Berger'].map((t) => (
          <div className="line" key={t} aria-hidden={!done}>
            <span className={'round ' + (!done ? 'pulse' : '')}>
              {done
                ? t
                    .split(' ')
                    .map((a) => a[0])
                    .join('')
                : ''}
            </span>
            {done ? (
              t
            ) : (
              <div className="stack">
                <div className="pulse" style={{ width: 114 }} />
                <div className="pulse" style={{ width: 164 }} />
              </div>
            )}
          </div>
        ))}
    </>
  )
}
function People({ name }) {
  const [liked, set] = useState(false)
  if (name === 'avatar')
    return (
      <>
        <h2>Projektbericht</h2>
        <div className="between">
          <small>Verantwortlich</small>
          <div className="line">
            <span className="round" aria-hidden="true" style={{ position: 'relative' }}>
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  background: '#15803d',
                  border: '2px solid white',
                }}
              />
              NK
            </span>
            <div>
              Nora Keller<div className="hint">Heute erreichbar</div>
            </div>
          </div>
        </div>
        <div className="between">
          <small>Zusammenarbeit</small>
          <div className="line">
            <span className="round">NK</span>
            <span className="round" style={{ marginLeft: -16 }}>
              LB
            </span>
            <span className="round" style={{ marginLeft: -16 }}>
              +3
            </span>
            <small>5 Personen im Team</small>
          </div>
        </div>
      </>
    )
  if (name === 'bubble')
    return (
      <>
        <h2>Besprechung · Bericht</h2>
        <div>
          <small>Lea</small>
          <p className="muted" style={{ width: 'fit-content' }}>
            Der Bericht ist bereit.
          </p>
          <button className="tag" aria-pressed={liked} onClick={() => set(!liked)}>
            Danke · {liked ? 2 : 1}
          </button>
        </div>
        <div style={{ justifySelf: 'end', textAlign: 'right' }}>
          <small>Noah</small>
          <p className="muted dark">Danke, ich prüfe ihn heute.</p>
        </div>
      </>
    )
  if (name === 'marker')
    return (
      <>
        <h2>Planung der Schulung</h2>
        <small>Lina · Gestern, 16:20</small>
        <p>Der Ablauf ist im Entwurf ergänzt.</p>
        <div className="divider">Ungelesene Nachrichten</div>
        <small>Noah · Heute, 09:10</small>
        <p>Die Unterlagen sind jetzt vollständig.</p>
        <small style={{ textAlign: 'center' }}>4 Unterlagen geprüft</small>
      </>
    )
  const text = 'Ich habe deine Abrechnung geprüft. Die aktualisierte Fassung findest du im Anhang.'
  return (
    <>
      <div className="line">
        <span className="round">LS</span>
        <b>Lea · Support</b>
        <small>10:24</small>
      </div>
      <p>{text}</p>
      <div className="line muted">
        <Icon />
        Abrechnung.pdf<small>PDF · 240 KB</small>
      </div>
      <Copy text={text} />
    </>
  )
}
function Scroller({ name }) {
  const ref = useRef(null),
    [count, set] = useState(0)
  const chat = name === 'message-scroller'
  const items = chat
    ? [
        'Bitte prüfe die Freigabe bis Donnerstag um 14 Uhr.',
        'Ich ergänze vorher die Zahlen.',
        'Die neue Fassung liegt im Projekt.',
        'Ich prüfe jetzt die Summen.',
        'Vielen Dank.',
        'Die Freigabe ist vorbereitet.',
      ]
    : [
        'Bauplan aktualisiert',
        'Termin bestätigt',
        'Kosten geprüft',
        'Raumplan abgelegt',
        'Angebot angefragt',
        'Grundriss freigegeben',
        'Projekt angelegt',
      ]
  return (
    <>
      <h2>{chat ? 'Projektbesprechung' : 'Schulhaus West'}</h2>
      {!chat && (
        <div className="between">
          <b>Aktivitäten</b>
          <small>Weitere Einträge durch Scrollen</small>
        </div>
      )}
      <div
        className="card stack"
        ref={ref}
        role="region"
        tabIndex={0}
        aria-label={chat ? 'Gespräch' : 'Aktivitäten'}
        style={{ height: 190, overflowY: 'auto', overscrollBehavior: 'contain', overflowAnchor: 'none' }}
      >
        {items
          .concat(Array.from({ length: count }, (_, i) => 'Ergänzung ' + (i + 1) + ' zum Bericht'))
          .map((v, i) => (
            <div key={i} className="ruled">
              <small>
                {chat
                  ? i % 2
                    ? 'Nino'
                    : 'Lea'
                  : [
                      'Heute · 10:40',
                      'Heute · 09:15',
                      'Gestern',
                      'Dienstag',
                      'Montag',
                      'Freitag',
                      'Donnerstag',
                    ][i]}
              </small>
              <p>{v}</p>
            </div>
          ))}
      </div>
      {chat && (
        <div className="between">
          <B
            onClick={() => {
              const el = ref.current,
                atEnd = el.scrollHeight - el.scrollTop <= el.clientHeight + 2
              set(count + 1)
              if (atEnd) requestAnimationFrame(() => (el.scrollTop = el.scrollHeight))
            }}
          >
            Nachricht hinzufügen
          </B>
          <B onClick={() => (ref.current.scrollTop = ref.current.scrollHeight)}>Zum Ende ↓</B>
          <small role="status">{count ? count + ' neue Beiträge' : 'Neuere Beiträge weiter unten'}</small>
        </div>
      )}
    </>
  )
}
function Trip() {
  const [ratio, set] = useState('16 / 9')
  return (
    <>
      <figure>
        <svg
          role="img"
          aria-label="Bergsee mit bewaldeten Ufern"
          width="100%"
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          style={{ display: 'block', borderRadius: 12, aspectRatio: ratio, background: '#dce9ef' }}
        >
          <defs>
            <linearGradient id="water" x2="0" y2="1">
              <stop stopColor="#82b8bd" />
              <stop offset="1" stopColor="#28626d" />
            </linearGradient>
          </defs>
          <circle cx="470" cy="72" r="37" fill="#fff6cd" />
          <path d="M0 210L145 47 227 130 315 28 485 176 568 96 640 150V240H0" fill="#879faf" />
          <path
            d="M99 100l46-53 50 51-39-14-16 17-9-17zM252 101l63-73 81 71-60-26-10 19-27-21z"
            fill="white"
          />
          <path d="M0 154l124 46 116-45 105 63 169-83 126 37v78H0" fill="#477672" />
          <path d="M0 217h640v143H0" fill="url(#water)" />
          <path d="M0 179l171 50L0 258zm640 0L437 230l203 22z" fill="#244c40" />
          <path d="M70 279h140m60-40h108m8 50h170M258 320h57" stroke="#fff8" strokeWidth="3" />
        </svg>
        <figcaption style={{ marginTop: 10 }}>
          <h2>Rund um den Bergsee</h2>
          <small>Wanderung · 2 Stunden</small>
        </figcaption>
      </figure>
      <div className="group">
        {['16 / 9', '4 / 3'].map((r) => (
          <B key={r} primary={ratio === r} aria-pressed={ratio === r} onClick={() => set(r)}>
            {r.replace(' / ', ':')}
          </B>
        ))}
      </div>
    </>
  )
}
function Details({ name }) {
  const [open, show] = useState(false)
  if (name === 'item')
    return (
      <>
        <h2>Berichte</h2>
        <div className="card between">
          <div className="line">
            <Icon />
            <div>
              <b>Jahresbericht 2025</b>
              <div className="hint">Geschäftsjahr 2025 · 24 Seiten</div>
            </div>
          </div>
          <B aria-expanded={open} onClick={() => show(!open)}>
            {open ? 'Schliessen' : 'Öffnen'}
          </B>
        </div>
        {open && <p>Inhalt · Jahresrückblick, Kennzahlen und Ausblick</p>}
      </>
    )
  if (name === 'collapsible')
    return (
      <div className="card stack">
        <div className="between">
          <h2>Quartiergarten</h2>
          <span className="tag">In Planung</span>
        </div>
        <details open>
          <summary>Projektdetails</summary>
          <Rows
            items={[
              ['Standort', 'Nordhof'],
              ['Ansprechperson', 'Mara Keller'],
            ]}
          />
        </details>
      </div>
    )
  if (name === 'trace')
    return (
      <>
        <h2>Bericht erstellen</h2>
        <div className="between">
          <span>Daten eingelesen</span>
          <small>2 s</small>
        </div>
        <details open className="card">
          <summary className="error">Berechnung fehlgeschlagen</summary>
          <p>Keine Verbindung zur Datenquelle. Prüfe die Verbindung vor dem Neustart.</p>
        </details>
        <small>Export wartet auf die Berechnung.</small>
      </>
    )
  return (
    <div className="card stack">
      <h2>Bibliotheksumbau</h2>
      <small>Stand der Vorbereitung</small>
      <b>3 Aufgaben offen</b>
      <p>Nächste Besprechung am 26. November</p>
      <a
        href="#aufgaben"
        onClick={(e) => {
          e.preventDefault()
          show(!open)
        }}
        aria-expanded={open}
      >
        {open ? 'Projekt schliessen' : 'Projekt öffnen'} →
      </a>
      {open && (
        <ul id="aufgaben">
          <li>Grundriss prüfen</li>
          <li>Möbel auswählen</li>
          <li>Termin bestätigen</li>
        </ul>
      )}
    </div>
  )
}
function Docs({ name }) {
  if (name === 'badge')
    return (
      <>
        <h2>Dokumente</h2>
        <small>Aktueller Bearbeitungsstand</small>
        <Rows
          items={[
            ['Budgetplan', <span className="tag dark">In Prüfung</span>],
            ['Sitzungsprotokoll', <span className="tag">Freigegeben</span>],
          ]}
        />
      </>
    )
  if (name === 'separator')
    return (
      <>
        <h2>Bestellübersicht</h2>
        <b>Kontakt</b>
        <p>Lea Meier · lea.meier@example.ch</p>
        <hr style={{ margin: 0, border: 0, borderTop: '1px solid #ddd' }} />
        <b>Versand</b>
        <p>Standardversand · Lieferung in 2–3 Werktagen</p>
      </>
    )
  const code = '{\n  "sprache": "de",\n  "format": "pdf"\n}'
  return (
    <>
      <h2>Bericht konfigurieren</h2>
      <div className="between">
        <b>bericht.json</b>
        <Copy text={code} />
      </div>
      <pre className="muted">
        {code.split('\n').map((v, i) => (
          <div key={i}>
            <span aria-hidden="true" style={{ color: '#777', userSelect: 'none' }}>
              {i + 1}{' '}
            </span>
            {v}
          </div>
        ))}
      </pre>
      <small>Wenn Kopieren nicht verfügbar ist, markiere den Code und kopiere ihn manuell.</small>
    </>
  )
}
export const display = {
  alert: Alert,
  attachment: Uploads,
  progress: Uploads,
  empty: Uploads,
  avatar: People,
  bubble: People,
  marker: People,
  message: People,
  'message-scroller': Scroller,
  'scroll-area': Scroller,
  'aspect-ratio': Trip,
  spinner: Waiting,
  skeleton: Waiting,
  item: Details,
  collapsible: Details,
  card: Details,
  trace: Details,
  'code-block': Docs,
  separator: Docs,
  badge: Docs,
}
