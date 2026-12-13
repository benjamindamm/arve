import { createRoot } from 'react-dom/client'
import { useState, useSyncExternalStore, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger, Button } from '../../.bound'
import { Checkbox, Label } from '../../.bound'
import { useArveExtension } from '../../src/protocol'
import '../../src/index.css'
import '../../.bound/layout.css'
import '../site.css'
import './contact.css'

const preference = matchMedia('(prefers-reduced-motion: reduce)')
function observe(fn) {
  preference.addEventListener('change', fn)
  return () => preference.removeEventListener('change', fn)
}
function Contact() {
  const { duration, offset } = useArveExtension()
  const [open, setOpen] = useState(false)
  const [still, setStill] = useState(false)
  const [long, setLong] = useState(false)
  const system = useSyncExternalStore(observe, () => preference.matches)
  const reduced = system || still
  const [animate, allow] = useState(false)
  useEffect(() => {
    if (reduced) allow(false)
  }, [reduced])
  return (
    <div className="stack">
      <div className="line options">
        <Label className="line">
          <Checkbox disabled={system} checked={reduced} onCheckedChange={setStill} />
          {system ? 'Ohne Bewegung (System)' : 'Ohne Bewegung'}
        </Label>
        <Label className="line">
          <Checkbox checked={long} onCheckedChange={setLong} />
          Lange Inhalte
        </Label>
      </div>
      <Collapsible
        open={open}
        onOpenChange={(v) => {
          setOpen(v)
          allow(v && !reduced)
        }}
        className="contact"
      >
        <div className="between">
          <div>
            <small>Kontakt</small>
            <h2>Alex Beispiel</h2>
          </div>
          <CollapsibleTrigger render={<Button variant="outline" size="sm" />}>
            Details {open ? 'schliessen' : 'öffnen'}
            <ChevronDown
              aria-hidden="true"
              size={14}
              style={{ transform: open ? 'rotate(180deg)' : undefined }}
            />
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent>
          <div
            className="info"
            style={{ '--distance': (offset ?? 0.5) + 'rem', '--time': (duration ?? 240) + 'ms' }}
            data-still={reduced || !animate}
          >
            <dl>
              <dt>E-Mail</dt>
              <dd>alex@example.org</dd>
              <dt>Telefon</dt>
              <dd>044 123 45 67</dd>
            </dl>
            {long && (
              <p>
                Verwende für Rückfragen die angegebene E-Mail-Adresse. Wenn sich deine Kontaktangaben ändern,
                halte sie aktuell, damit wichtige Nachrichten dich zuverlässig erreichen.
              </p>
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>
      <small>
        {reduced
          ? 'Die Details erscheinen sofort.'
          : 'Einblenden · ' + (duration ?? 240) + ' ms · ' + (offset ?? 0.5) + ' rem'}
      </small>
    </div>
  )
}
createRoot(document.getElementById('root')).render(<Contact />)
