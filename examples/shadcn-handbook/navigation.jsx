import { useState, Fragment } from 'react'
import { Tabs } from '@base-ui/react/tabs'
import { B, Icon, Feedback, Rows } from './ui'
function Breadcrumb() {
  const labels = ['Start', 'Bauprojekte', 'Schulhaus Nord'],
    [index, set] = useState(2)
  return (
    <>
      <nav aria-label="Brotkrumen" className="line">
        {labels.slice(0, index + 1).map((label, i) => (
          <Fragment key={label}>
            {i > 0 && <Icon name="right" />}
            {i === index ? (
              <span aria-current="page">{label}</span>
            ) : (
              <button onClick={() => set(i)}>{label}</button>
            )}
          </Fragment>
        ))}
      </nav>
      <div className="card stack">
        <h2>{labels[index]}</h2>
        {index === 2 ? (
          <>
            <p>Neubau für zwölf Schulklassen</p>
            <small>Geplanter Bezug im Sommer 2028</small>
          </>
        ) : (
          <B onClick={() => set(index + 1)}>
            {labels[index + 1]}
            <Icon name="right" />
          </B>
        )}
      </div>
    </>
  )
}
function Carousel() {
  const [i, set] = useState(0)
  return (
    <section
      aria-label="Berichtsvorschauen"
      className="stack"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') set(Math.min(2, i + 1))
        if (e.key === 'ArrowLeft') set(Math.max(0, i - 1))
      }}
    >
      <div className="card stack">
        <small>Oktober 2026</small>
        <h2>{['Monatsübersicht', 'Erträge', 'Kosten'][i]}</h2>
        <div className="line" style={{ height: 66, alignItems: 'end' }}>
          {[
            [22, 30, 18, 44, 56, 42],
            [32, 50, 42, 55, 60, 62],
            [10, 20, 24, 11, 4, 20],
          ][i].map((height, j) => (
            <span key={j} style={{ height, background: '#252525', borderRadius: 4, flex: 1 }} />
          ))}
        </div>
      </div>
      <div className="between">
        <B disabled={!i} aria-label="Vorheriger Bericht" onClick={() => set(i - 1)}>
          <Icon name="left" />
        </B>
        <span role="status">Bericht {i + 1} von 3</span>
        <B disabled={i === 2} aria-label="Nächster Bericht" onClick={() => set(i + 1)}>
          <Icon name="right" />
        </B>
      </div>
    </section>
  )
}
function Command() {
  const [q, search] = useState(''),
    [i, set] = useState(0),
    [message, report] = useState('')
  const matches = ['Bericht speichern', 'Bericht exportieren', 'Bericht freigeben'].filter((s) =>
      s.toLowerCase().includes(q.trim().toLowerCase()),
    ),
    n = matches.filter((s) => !s.endsWith('freigeben')).length
  function run(j) {
    if (j < n) report(matches[j].endsWith('speichern') ? 'Bericht gespeichert.' : 'Export vorbereitet.')
  }
  return (
    <>
      <div className="card stack">
        <input
          aria-label="Befehl suchen"
          placeholder="Befehl suchen…"
          value={q}
          role="combobox"
          aria-expanded="true"
          aria-controls="results"
          aria-activedescendant={n ? 'cmd' + i : undefined}
          onChange={(e) => {
            search(e.target.value)
            set(0)
            report('')
          }}
          onKeyDown={(e) => {
            if (n && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
              e.preventDefault()
              set((i + n + (e.key === 'ArrowDown' ? 1 : -1)) % n)
            }
            if (e.key === 'Enter') run(i)
            if (e.key === 'Escape') {
              search('')
              set(0)
            }
          }}
        />
        <div role="listbox" id="results" aria-label="Befehle">
          {matches.map((s, j) => (
            <button
              key={s}
              role="option"
              id={'cmd' + j}
              aria-selected={i === j && j < n}
              disabled={j >= n}
              className={'between chip ' + (i === j && j < n ? 'muted' : '')}
              style={{ width: '100%' }}
              tabIndex={-1}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                set(j)
                run(j)
              }}
            >
              {s}
              {s.endsWith('speichern') && <kbd>⌘S</kbd>}
            </button>
          ))}
        </div>
        {!matches.length && <small>Kein Befehl gefunden</small>}
      </div>
      <Feedback>{message}</Feedback>
    </>
  )
}
function Keys() {
  const [count, set] = useState(0)
  return (
    <>
      <div className="line">
        <B
          primary
          onClick={() => set(count + 1)}
          onKeyDown={(e) => {
            if (e.ctrlKey && e.key.toLowerCase() === 's') {
              e.preventDefault()
              set(count + 1)
            }
          }}
        >
          <Icon name="save" />
          Speichern
        </B>
        <span>
          <kbd>Ctrl</kbd> + <kbd>S</kbd>
        </span>
      </div>
      <Feedback>
        {count ? 'Gespeichert · ' + count : 'Windows und Linux · Beide Tasten gemeinsam drücken'}
      </Feedback>
    </>
  )
}
function Navigation({ name }) {
  const side = name === 'sidebar',
    [shown, show] = useState(side),
    [i, set] = useState(0)
  const labels = side
    ? ['Übersicht', 'Monatsberichte', 'Einstellungen']
    : ['Übersicht', 'Umsatzbericht', 'Kostenbericht']
  const link = (j) => (
    <button
      key={j}
      className={'chip ' + (i === j ? 'muted' : '')}
      aria-current={i === j ? 'page' : undefined}
      onClick={() => {
        set(j)
        if (!side) show(false)
      }}
    >
      {labels[j]}
      {!side && j > 0 && (
        <small style={{ display: 'block' }}>
          {j === 1 ? 'Einnahmen nach Monat' : 'Ausgaben nach Kategorie'}
        </small>
      )}
    </button>
  )
  return (
    <div
      className={'card ' + (side ? 'line' : 'stack')}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          show(false)
          document.getElementById('nav-trigger').focus()
        }
      }}
    >
      <nav className={side ? 'stack' : 'line'} aria-label="Hauptnavigation">
        {!side && link(0)}
        <button id="nav-trigger" className="chip line" aria-expanded={shown} onClick={() => show(!shown)}>
          {side ? 'Menü' : 'Berichte'}
          <Icon name="down" />
        </button>
        {shown && (
          <div className={side ? 'stack' : 'card line'}>
            {side && link(0)}
            {link(1)}
            {link(2)}
          </div>
        )}
      </nav>
      <section className="stack" style={{ flex: '1 1 140px' }}>
        <h2>{labels[i]}</h2>
        {
          (side
            ? ['12 erstellte Berichte', 'Oktober 2026', 'Sprache · Deutsch']
            : ['Oktober 2026', 'CHF 12 400', 'CHF 8 200'])[i]
        }
      </section>
    </div>
  )
}
function Pagination() {
  const [i, set] = useState(1)
  return (
    <>
      <h2>Belegarchiv</h2>
      <Rows
        items={
          [
            [
              ['Porto', '16.11.2026'],
              ['Fachliteratur', '15.11.2026'],
            ],
            [
              ['Büromaterial', '12.11.2026'],
              ['Bahnfahrt Bern', '09.11.2026'],
            ],
            [
              ['Verpflegung', '08.11.2026'],
              ['Parkgebühr', '07.11.2026'],
            ],
          ][i]
        }
      />
      <nav className="line" aria-label="Belegseiten">
        <B aria-label="Zurück" disabled={!i} onClick={() => set(i - 1)}>
          <Icon name="left" />
        </B>
        {[0, 1, 2].map((j) => (
          <button
            key={j}
            className={'chip ' + (j === i ? 'current-page' : '')}
            aria-current={j === i ? 'page' : undefined}
            onClick={() => set(j)}
          >
            {j + 1}
          </button>
        ))}
        <B aria-label="Weiter" disabled={i === 2} onClick={() => set(i + 1)}>
          <Icon name="right" />
        </B>
      </nav>
      <small role="status">Seite {i + 1} von 3</small>
    </>
  )
}
function Reports() {
  return (
    <>
      <h2>Monatsbericht · Oktober 2026</h2>
      <Tabs.Root defaultValue={0} className="stack">
        <Tabs.List
          activateOnFocus={false}
          aria-label="Aufträge"
          className="muted line"
          style={{ padding: 4, width: 'fit-content' }}
        >
          {['Übersicht', 'Einzelheiten'].map((s, i) => (
            <Tabs.Tab key={s} className="chip" value={i}>
              {s}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <Tabs.Panel value={0}>24 abgeschlossen · 3 offen</Tabs.Panel>
        <Tabs.Panel value={1}>
          <Rows
            items={[
              ['Abgeschlossen · Inland', '18'],
              ['Abgeschlossen · Ausland', '6'],
              ['Offen · Inland', '3'],
            ]}
          />
        </Tabs.Panel>
      </Tabs.Root>
    </>
  )
}
function Toggle() {
  const [a, set] = useState([true, true, false])
  return (
    <>
      <div role="group" className="line" aria-label="Textformat">
        {['Fett', 'Kursiv'].map((s, i) => (
          <B
            key={s}
            aria-pressed={a[i]}
            primary={a[i]}
            onClick={() => set(a.map((b, j) => (i === j ? !b : b)))}
          >
            {s}
          </B>
        ))}
      </div>
      <p className="muted" style={{ fontWeight: a[0] ? 700 : 400, fontStyle: a[1] ? 'italic' : 'normal' }}>
        Rückblick auf das Quartal
      </p>
      <div>
        <B primary={a[2]} aria-pressed={a[2]} onClick={() => set([a[0], a[1], !a[2]])}>
          <Icon name="pin" />
          Bericht anheften
        </B>
      </div>
    </>
  )
}
export const navigation = {
  breadcrumb: Breadcrumb,
  carousel: Carousel,
  command: Command,
  kbd: Keys,
  'navigation-menu': Navigation,
  sidebar: Navigation,
  pagination: Pagination,
  tabs: Reports,
  'toggle-group': Toggle,
}
