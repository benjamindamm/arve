import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from 'reference-accordion'
import { useArveExtension } from '../shadcn-examples/src/protocol'

const questions = [
  ['material', 'Was soll ich mitbringen?', 'Bitte bring ein Notizbuch und eine Trinkflasche mit.'],
  [
    'anreise',
    'Wie erreiche ich den Kursort?',
    'Nimm ab Bahnhof die Tramlinie 4 bis «Museum». Der Eingang liegt direkt gegenüber der Haltestelle.',
  ],
  ['abmeldung', 'Wie kann ich mich abmelden?', 'Öffne deine Bestätigungsmail und wähle «Vom Kurs abmelden».'],
]

function Course() {
  useArveExtension()
  const [multiple, setMultiple] = useState(true)
  const [locked, setLocked] = useState(false)
  const [open, setOpen] = useState(['material'])
  function changeMode(next) {
    setMultiple(next)
    if (!next) setOpen((values) => values.slice(-1))
  }
  function toggleLock(next) {
    setLocked(next)
    if (next) setOpen((values) => values.filter((id) => id !== 'abmeldung'))
  }
  return (
    <>
      <h2 id="topic">Vor dem Kursbesuch</h2>
      <Accordion aria-labelledby="topic" multiple={multiple} value={open} onValueChange={setOpen}>
        {questions.map(([id, title, answer]) => (
          <AccordionItem key={id} value={id} disabled={id === 'abmeldung' && locked}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionContent>
              <p>{answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="controls">
        <div className="mode" role="group" aria-label="Offene Antworten">
          <button aria-pressed={!multiple} onClick={() => changeMode(false)}>
            Einzeln
          </button>
          <button aria-pressed={multiple} onClick={() => changeMode(true)}>
            Mehrere
          </button>
        </div>
        <label>
          <input type="checkbox" checked={locked} onChange={(event) => toggleLock(event.target.checked)} />
          Abmeldung deaktivieren
        </label>
      </div>
    </>
  )
}
createRoot(document.getElementById('root')).render(<Course />)
