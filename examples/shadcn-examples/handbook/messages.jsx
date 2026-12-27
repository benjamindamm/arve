import * as U from '../.bound'
import { useState, useEffect, useRef } from 'react'
import { B, Feedback, useMediaQuery } from './common'

function Talk({ group = false }) {
  const [said, like] = useState(false)
  return (
    <>
      <h2>Besprechung · Bericht</h2>
      <article aria-label="Lea, 10.20 Uhr">
        <small>Lea · 10.20 Uhr</small>
        <U.BubbleGroup>
          <U.Bubble variant="muted">
            <U.BubbleContent>Der Bericht ist bereit.</U.BubbleContent>
            <U.BubbleReactions>
              <B
                aria-label="Danke für Leas Bericht"
                aria-describedby="total"
                aria-pressed={said}
                onClick={() => like(!said)}
              >
                Danke
              </B>
              <span className="text-xs" id="total" role="status">
                {said ? '2 Reaktionen' : '1 Reaktion'}
              </span>
            </U.BubbleReactions>
          </U.Bubble>
          {group && (
            <U.Bubble variant="muted">
              <U.BubbleContent>Bitte lies auch den Anhang.</U.BubbleContent>
            </U.Bubble>
          )}
        </U.BubbleGroup>
      </article>
      <article className="justify-self-end" aria-label="Noah, 10.22 Uhr">
        <small>Noah · 10.22 Uhr</small>
        <U.Bubble align="end">
          <U.BubbleContent>Ich prüfe ihn heute.</U.BubbleContent>
        </U.Bubble>
      </article>
    </>
  )
}
function MarkerCase({ added = false }) {
  const [read, mark] = useState(false)
  return (
    <>
      <h2>Schulung · {added ? '09.12 Uhr' : '09.10 Uhr'}</h2>
      <small>Lina · Gestern, 16.20 Uhr</small>
      <p>Der Ablauf ist im Entwurf ergänzt.</p>
      {!read && (
        <U.Marker variant="separator">
          <U.MarkerContent>Ab hier ungelesen</U.MarkerContent>
        </U.Marker>
      )}
      <article aria-label="Noah, 09.10 Uhr">
        <small>Noah · 09.10 Uhr</small>
        <p>Die Unterlagen sind vollständig.</p>
      </article>
      {added && (
        <article aria-label="Lina, 09.12 Uhr">
          <small>Lina · 09.12 Uhr</small>
          <p>Danke, ich drucke sie.</p>
        </article>
      )}
      <U.Marker variant={added ? 'border' : 'default'}>
        <U.MarkerContent role="status">
          {read ? 'Alle Beiträge gelesen' : added ? 'Zwei neue Beiträge' : 'Ein neuer Beitrag'}
        </U.MarkerContent>
      </U.Marker>
      <div>
        <B aria-disabled={read} onClick={() => mark(true)}>
          Als gelesen markieren
        </B>
      </div>
    </>
  )
}
function Support() {
  const [note, say] = useState('')
  const text = 'Ich habe deine Abrechnung geprüft. Die aktualisierte Fassung findest du im Anhang.'
  return (
    <U.Message align="start" role="article" aria-label="Lea · Support · 10.24 Uhr">
      <U.MessageContent>
        <U.MessageHeader>Lea · Support · 10.24 Uhr</U.MessageHeader>
        <p>{text}</p>
        <U.Attachment state="done">
          <U.AttachmentContent>
            <U.AttachmentTitle>Abrechnung.pdf</U.AttachmentTitle>
            <U.AttachmentDescription>PDF · 240 KB · Gespeichert</U.AttachmentDescription>
          </U.AttachmentContent>
        </U.Attachment>
        <U.MessageFooter>
          <B
            aria-label="Kopieren · Leas Nachricht"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(text)
                say('Kopiert.')
              } catch {
                say('Text markieren und von Hand kopieren.')
              }
            }}
          >
            Kopieren
          </B>
          <Feedback>{note}</Feedback>
        </U.MessageFooter>
      </U.MessageContent>
    </U.Message>
  )
}
function Reply() {
  const [state, set] = useState('ready')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const sending = state === 'pending',
    failed = state === 'failed'
  return (
    <>
      <U.Message align="end" role="article" aria-label="Meine Antwort · 10.26 Uhr">
        <U.MessageContent>
          <U.MessageHeader>Ich · 10.26 Uhr</U.MessageHeader>
          <p>Danke, ich habe die Abrechnung erhalten.</p>
          <U.MessageFooter>
            <Feedback>
              {
                {
                  ready: 'Entwurf',
                  pending: 'Wird gesendet …',
                  failed: 'Nicht zugestellt',
                  sent: 'Zugestellt',
                }[state]
              }
            </Feedback>
          </U.MessageFooter>
        </U.MessageContent>
      </U.Message>
      <div className="line">
        <B
          aria-busy={sending}
          aria-disabled={sending || state === 'sent'}
          onClick={() => {
            if (sending || state === 'sent') return
            set('pending')
            timer.current = setTimeout(() => set(failed ? 'sent' : 'failed'), 1300)
          }}
        >
          {failed ? 'Erneut senden' : 'Senden'}
        </B>
      </div>
    </>
  )
}
const lines = [
  'Bitte prüfe die Kosten.',
  'Ich ergänze die Zahlen.',
  'Lageplan korrigiert.',
  'Die Summe stimmt.',
  'Danke für die Rückfrage.',
  'Die Freigabe ist vorbereitet.',
  'Die neue Fassung liegt vor.',
  'Bitte prüfe den Anhang.',
]
function Conversation() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const view = useRef(null),
    last = useRef(null)
  const [count, set] = useState(0)
  function add() {
    const el = view.current
    const follow = el.scrollHeight - el.clientHeight - el.scrollTop < 3
    set((x) => x + 1)
    if (follow)
      requestAnimationFrame(() => {
        el.scrollTop = el.scrollHeight
      })
  }
  const items = [
    'Bitte prüfe die Freigabe bis Donnerstag um 14 Uhr.',
    'Ich ergänze vorher die Zahlen.',
    'Die neue Fassung liegt im Projekt.',
    'Ich prüfe jetzt die Summen.',
    'Vielen Dank.',
    'Die Freigabe ist vorbereitet.',
    ...Array.from({ length: count }, (_, i) => 'Ergänzung ' + (i + 1) + ' zum Bericht'),
  ]
  return (
    <>
      <h2>Projektbesprechung</h2>
      <U.MessageScrollerProvider autoScroll>
        <U.MessageScroller style={{ height: 259 }}>
          <U.MessageScrollerViewport ref={view} aria-label="Gespräch" role="region" tabIndex={0}>
            <U.MessageScrollerContent>
              {items.map((text, i) => (
                <U.MessageScrollerItem messageId={String(i)} key={i}>
                  <article
                    tabIndex={-1}
                    ref={i === items.length - 1 ? last : null}
                    className="ruled"
                    aria-label={'Beitrag ' + (i + 1) + ' · ' + (i % 2 ? 'Nino' : 'Lea')}
                  >
                    <small>{i % 2 ? 'Nino' : 'Lea'}</small>
                    <p>{text}</p>
                  </article>
                </U.MessageScrollerItem>
              ))}
            </U.MessageScrollerContent>
          </U.MessageScrollerViewport>
          <U.MessageScrollerButton
            onClick={() => last.current?.focus({ preventScroll: true })}
            behavior={reduced ? 'instant' : 'smooth'}
            aria-label="Zum Ende"
          />
        </U.MessageScroller>
      </U.MessageScrollerProvider>
      <div>
        <B onClick={add}>Nachricht hinzufügen</B>
      </div>
    </>
  )
}

function Latest() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const items = useRef([])
  function go(i) {
    const el = items.current[i]
    if (!el) return
    el.focus({ preventScroll: true })
    el.scrollIntoView({ block: 'center' })
  }
  return (
    <>
      <h2>Projektbesprechung</h2>
      <div>
        <B onClick={() => go(2)}>Zur ersten ungelesenen Nachricht</B>
      </div>
      <small>Nach dem Sprung mit ↑ und ↓ zwischen Beiträgen wechseln.</small>
      <U.MessageScrollerProvider>
        <U.MessageScroller style={{ height: 254 }}>
          <U.MessageScrollerViewport role="region" aria-label="Gespräch" tabIndex={0}>
            <U.MessageScrollerContent>
              {lines.map((s, i) => (
                <U.MessageScrollerItem messageId={String(i)} key={s}>
                  {i === 2 && (
                    <U.Marker variant="separator">
                      <U.MarkerContent>Ab hier ungelesen</U.MarkerContent>
                    </U.Marker>
                  )}
                  <article
                    className="ruled"
                    tabIndex={-1}
                    ref={(el) => {
                      items.current[i] = el
                    }}
                    onKeyDown={(e) => {
                      if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
                        e.preventDefault()
                        go(i + (e.key === 'ArrowDown' ? 1 : -1))
                      }
                    }}
                    aria-label={(i % 2 ? 'Nino' : 'Lea') + ' · 09.0' + i + ' Uhr'}
                  >
                    <small>
                      {i % 2 ? 'Nino' : 'Lea'} · 09.0{i} Uhr
                    </small>
                    <p>{s}</p>
                  </article>
                </U.MessageScrollerItem>
              ))}
            </U.MessageScrollerContent>
          </U.MessageScrollerViewport>
          <U.MessageScrollerButton
            onClick={() => items.current.at(-1)?.focus({ preventScroll: true })}
            behavior={reduced ? 'instant' : 'smooth'}
            aria-label="Zum Ende"
          />
        </U.MessageScroller>
      </U.MessageScrollerProvider>
    </>
  )
}
export const messages = {
  bubble: { task: Talk, compare: () => <Talk group /> },
  marker: { task: MarkerCase, compare: () => <MarkerCase added /> },
  message: { task: Support, compare: Reply },
  'message-scroller': { task: Conversation, compare: Latest },
}
