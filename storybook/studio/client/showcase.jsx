import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, CircleHelp, RotateCcw } from 'lucide-react'
import { brand, studioName } from '../../view/Header'
import exercise from 'virtual:exercise'
import { Workspace } from './Workspace'
import { Dialog } from './shared'
import './style.css'
import './showcase.css'
import '../../view/native-select.css'

const sys = { title: 'Fjord', kind: 'git', capabilities: { integrate: true } }
const initial = ['reset', 'reset']
const noop = () => {}
const versions = exercise.versions.map((version) => {
  for (const section of version.page.sections) {
    if (section.data?.type !== 'story') continue
    const url = new URL('./beispiel/iframe.html', location.href)
    url.searchParams.set('id', section.data.storyId)
    url.searchParams.set('wording', section.data.props.wording)
    section.data.url = url.href
  }
  return version
})

function Review() {
  const [answers, setAnswers] = useState(initial)
  const [approved, sign] = useState(false)
  const [modal, setModal] = useState(null)
  const [done, finish] = useState(false)
  const [cycle, restart] = useState(0)
  const key = answers.join('-') + (approved ? '-approved' : '')
  const state = exercise.states[key]
  const view = {
    ...state,
    changes: exercise.changes.map((change, i) => ({
      ...change,
      decision: state.decisions[i],
      ...(change.kind === 'example'
        ? { label: 'Text im Beispieldialog', before: 'Löschen', base: 'Löschen', after: 'Datei löschen' }
        : {}),
    })),
    versions: Object.fromEntries(Object.entries(state.sides).map(([side, id]) => [side, versions[id]])),
    hasBase: true,
    rows: [state.selected],
    mine: {},
    people: [],
    errors: [],
    parallel: [],
    stale: [],
    comments: [],
    access: { write: false, review: true, publish: true },
    draft: { id: 'exercise', origin: 'Vorschlag', state: 'active', title: 'Klarer bestätigen' },
  }
  function reset() {
    setModal(null)
    finish(false)
    sign(false)
    setAnswers(initial)
    restart((n) => n + 1)
  }
  function act(action, payload) {
    if (action === 'select') {
      setAnswers(
        answers.map((choice, i) =>
          payload.key === undefined || payload.key === String(i) ? payload.choice : choice,
        ),
      )
      sign(false)
    } else if (action === 'approve') sign(true)
    else if (action === 'integrate') finish(true)
    else return false
    return true
  }
  const ctx = {
    simulation: true,
    view,
    sys,
    data: { editor: false },
    modal,
    setModal,
    close: () => setModal(null),
    setDirty: noop,
    guard: () => true,
    navigate: () => setModal(null),
    act,
    announce: noop,
    trackSection: noop,
    showVersion: noop,
  }
  const mismatch = (answers[0] === 'keep') !== (answers[1] === 'keep')
  const hint =
    !state.open &&
    (!state.needed
      ? 'Beide Änderungen abgelehnt. Das Original bleibt bestehen.'
      : mismatch && 'Regel und Schaltfläche weichen ab. Prüfe Änderung 2.')
  return (
    <div className="app showcase">
      <header className="top">
        <a className="brand" href="../" aria-label={studioName + ': Zurück zur Startseite'}>
          {brand.logo && <img src={brand.logo} alt="" width="28" height="28" />}
          {brand.showName && <span>{studioName}</span>}
        </a>
        <span className="demo-tag">Demo</span>
        <small>Nur in diesem Tab</small>
        <span className="grow" />
        <button
          onClick={() => setModal('help')}
          className="demo-help"
          aria-label="So geht’s: Hilfe zur Demo"
          title="So geht’s"
        >
          <CircleHelp />
        </button>
        <button onClick={reset} className="demo-reset" aria-label="Demo neu starten" title="Demo neu starten">
          <RotateCcw />
        </button>
      </header>
      <Workspace
        key={cycle}
        {...ctx}
        hint={hint}
        briefHint={hint && (state.needed ? 'Prüfe Änderung 2' : 'Keine Änderung')}
      />
      {modal === 'help' && (
        <Dialog title="Studio ausprobieren" close={ctx.close}>
          <p>
            Zwei Personen haben dieselbe Regel geändert. Wähle für den Text und das Beispiel jeweils eine
            Fassung. Unter «Vergleich → Basis» siehst du die frühere Regel.
          </p>
          <p>
            Probiere den Dialog im Ergebnis aus. Gib die Seite frei und bereite einen Vorschlag für dein Team
            vor.
          </p>
          <p>Die Demo nutzt Beispieldaten ohne Git-Zugriff. Neu laden setzt alles zurück.</p>
          <footer>
            <a href="../?path=/handbuch/studio">Studio-Handbuch</a>
            <button className="primary" onClick={ctx.close}>
              Zurück zur Demo
            </button>
          </footer>
        </Dialog>
      )}
      {done && (
        <Dialog title="Vorschlag vorbereitet" close={() => finish(false)}>
          <p>In einem Git-Projekt könnte dein Team die freigegebene Seite jetzt prüfen und übernehmen.</p>
          <p>Die Demo hat nichts gespeichert oder veröffentlicht.</p>
          <footer>
            <a href="../">
              <ArrowLeft /> Zur Startseite
            </a>
            <button className="primary" onClick={reset}>
              Noch einmal ausprobieren
            </button>
          </footer>
        </Dialog>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')).render(<Review />)
