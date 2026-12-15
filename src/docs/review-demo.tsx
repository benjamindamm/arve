'use client'
import { useRef, useState } from 'react'
import { Button } from '../components/ui/button'
import { CopyTextButton } from './copy-text-button'

const questions = [
  ['Wo finde ich meine Rechnung?', 'Öffne „Rechnungen“ in deinem Konto.'],
  ['Wie lade ich sie herunter?', 'Wähle die Rechnung und dann „PDF laden“.'],
]
const views = ['Veröffentlicht', 'Entwurf', 'Nebeneinander', 'Felder', 'Beispiele', 'Meine Notizen']
const rule = 'Mehrere Antworten dürfen offen bleiben.'
const noteTemplate =
  'Die erste Antwort schliesst sich beim Öffnen der zweiten. Bitte korrigiere nur das Beispiel und prüfe beide Antworten zusammen.'
export function ReviewExample() {
  const heading = useRef<HTMLElement>(null)
  const [view, choose] = useState('Nebeneinander')
  const [fixed, correct] = useState(false)
  const [marks, mark] = useState(false)
  const [note, write] = useState(noteTemplate)
  const [decision, decide] = useState('')
  const [tested, test] = useState(false)
  const [opened, open] = useState<number[]>([])
  const [seen, observe] = useState<number[]>([])
  const preview = views.indexOf(view) < 3
  function toggle(i: number) {
    const next = opened.includes(i) ? opened.filter((n) => n !== i) : fixed ? [...opened, i] : [i]
    open(next)
    if (next.length === 2) test(true)
    if (!seen.includes(i)) observe([...seen, i])
  }
  function reset(revised: boolean) {
    heading.current?.focus()
    correct(revised)
    decide(revised ? 'Erneut prüfen' : '')
    open([])
    observe([])
    test(false)
    choose('Nebeneinander')
    write(revised ? '' : noteTemplate)
  }
  return (
    <figure className="review-guide-example gd-demo">
      <figcaption ref={heading} tabIndex={-1}>
        <strong>Häufige Fragen</strong> · Lokale Demo · Entwurf {fixed ? '2' : '1'}
      </figcaption>
      <p className="guide-caption">
        Vereinfachter Arve-Vergleich mit erfundenen Daten. Hier bleibt alles bis zum Neuladen im Browser.
      </p>
      <div role="group" aria-label="Vergleichsansicht" className="gd-actions">
        {views.map((v) => (
          <Button
            key={v}
            size="sm"
            variant={v === view ? 'default' : 'outline'}
            aria-pressed={v === view}
            onClick={() => choose(v)}
          >
            {v}
          </Button>
        ))}
      </div>
      {preview && (
        <label className="gd-option">
          <input type="checkbox" checked={marks} onChange={(e) => mark(e.target.checked)} />
          Feldrahmen anzeigen
        </label>
      )}
      {preview && (
        <div className={view === 'Nebeneinander' ? 'arve-guide-cards' : 'review-single'} data-marks={marks}>
          {view !== 'Entwurf' && (
            <section>
              <h3>Veröffentlicht</h3>
              <p>{rule}</p>
              <h4>Abbildung</h4>
              {questions.map(([q, a]) => (
                <div key={q}>
                  <strong>{q}</strong>
                  <p>{a}</p>
                </div>
              ))}
            </section>
          )}
          {view !== 'Veröffentlicht' && (
            <section>
              <h3>Entwurf</h3>
              <p>{rule}</p>
              <h4>Bedienbares Beispiel</h4>
              {questions.map(([q, a], i) => (
                <div key={q}>
                  <button aria-expanded={opened.includes(i)} onClick={() => toggle(i)}>
                    {opened.includes(i) ? '−' : '+'} {q}
                  </button>
                  {opened.includes(i) && <p>{a}</p>}
                </div>
              ))}
            </section>
          )}
        </div>
      )}
      {view === 'Felder' && (
        <>
          <h3>Feldvergleich</h3>
          <p>
            <strong>Unverändert</strong> · {rule}
          </p>
          <p>− Abbildung mit beiden Antworten</p>
          <p>+ Bedienbares Beispiel · {fixed ? 'Mehrere Antworten möglich' : 'Nur eine Antwort möglich'}</p>
        </>
      )}
      {view === 'Beispiele' && (
        <>
          <h3>Beispiele und sichtbare Ausgabe</h3>
          <p>Häufige Fragen · Bereit</p>
          <p>
            Das Beispiel ist gestartet. Öffne im Entwurf beide Fragen und kontrolliere, welche Antworten
            sichtbar bleiben.
          </p>
          <Button variant="outline" onClick={() => choose('Entwurf')}>
            In Vorschau zeigen
          </Button>
        </>
      )}
      {view === 'Meine Notizen' && (
        <>
          <h3>Meine Notizen</h3>
          <label>
            Persönliche Notiz
            <textarea value={note} onChange={(e) => write(e.target.value)} rows={3} />
          </label>
          <div className="gd-actions">
            <Button disabled={!note.trim()} onClick={() => decide('Für mich vormerken')}>
              Für mich vormerken
            </Button>
            <Button variant="outline" disabled={!tested} onClick={() => decide('Persönlich geprüft')}>
              Für mich als geprüft markieren
            </Button>
          </div>
          {!tested && (
            <p>
              Für diese Übung kannst du die Prüfung abschliessen, wenn beide Antworten gleichzeitig sichtbar
              waren.
            </p>
          )}
        </>
      )}
      <div role="status">
        {decision && (
          <p>
            <strong>{decision}</strong> ·{' '}
            {decision === 'Persönlich geprüft'
              ? 'Die fachliche Freigabe steht noch aus.'
              : decision === 'Erneut prüfen'
                ? 'Öffne beide Fragen noch einmal.'
                : 'Gib die Notiz selbst im Gespräch weiter.'}
          </p>
        )}
        {preview && view !== 'Veröffentlicht' && seen.length === 2 && (
          <p>
            {tested
              ? 'Beide Antworten konnten gleichzeitig geöffnet werden.'
              : fixed
                ? 'Lass die erste Frage offen und öffne die zweite.'
                : 'Beim Öffnen einer Frage schliesst sich die andere.'}
          </p>
        )}
      </div>
      {decision === 'Für mich vormerken' && <CopyTextButton label="Notiz kopieren" value={note} />}
      <div className="gd-actions">
        {!fixed && (
          <Button variant="outline" onClick={() => reset(true)}>
            Korrigierten Entwurf simulieren
          </Button>
        )}
        <Button variant="ghost" onClick={() => reset(false)}>
          Neu starten
        </Button>
      </div>
    </figure>
  )
}
