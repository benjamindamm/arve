'use client'
import { useState } from 'react'
import { editorialStates, editorialOf, type EditorialState } from './editorial'
import { EditorialPage } from './editorial-page'
export function EditorialDemo() {
  const [state, setState] = useState<EditorialState>('clarify')
  const notes = {
    draft: 'Inhalt und Beispiele werden gerade ausgearbeitet.',
    clarify: 'Sollen beide Antworten gleichzeitig offen bleiben?',
    review: 'Öffne beide Antworten nacheinander und prüfe die schmale Ansicht.',
    checked: 'Beide Antworten bleiben auch in der schmalen Ansicht offen.',
  }
  return (
    <section className="arve-editorial-demo">
      <h2>Status ausprobieren</h2>
      <p>
        Wechsle den Stand des Entwurfs. Die veröffentlichte Fassung 1 bleibt dabei für alle sichtbar. Diese
        Übung speichert keine Änderungen.
      </p>
      <div className="arve-status-options" role="group" aria-label="Redaktionellen Demostatus wählen">
        {editorialStates.map((s) => (
          <button
            key={s.value}
            type="button"
            aria-pressed={state === s.value}
            onClick={() => setState(s.value)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <EditorialPage
        as="section"
        demo
        editorial={editorialOf({
          editorialStatus: state,
          editorialNote: 'Die öffentliche Fassung bleibt unverändert.',
          editorialOwner: 'Beispielteam',
        })}
      >
        <h2>Beispielseite · Häufige Fragen</h2>
        <p>Die Veröffentlichung zeigt eine Abbildung. Der Entwurf enthält das bedienbare Beispiel.</p>
        <p>
          <strong>Öffentlich</strong> · Fassung 1
        </p>
        <p role="status">
          <strong>Entwurf 2</strong> · {editorialStates.find((s) => s.value === state)?.label} ·{' '}
          {state === 'checked'
            ? 'Die Freigabe ist erteilt. Erst die Veröffentlichung ersetzt Fassung 1.'
            : 'Die öffentliche Fassung bleibt unverändert.'}
        </p>
      </EditorialPage>
    </section>
  )
}
