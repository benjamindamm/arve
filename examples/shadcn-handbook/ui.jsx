import { useState } from 'react'
import { Button } from '@base-ui/react/button'
import { Checkbox } from '@base-ui/react/checkbox'
export function B({ primary, children, ...props }) {
  return (
    <Button className={'cn-button cn-button-variant-' + (primary ? 'default' : 'outline')} {...props}>
      {children}
    </Button>
  )
}
export function Check({ children, checked, set }) {
  return (
    <label className="line">
      <Checkbox.Root data-slot="checkbox" checked={checked} onCheckedChange={set}>
        <Checkbox.Indicator data-slot="checkbox-indicator">
          <Icon name="check" />
        </Checkbox.Indicator>
      </Checkbox.Root>
      {children}
    </label>
  )
}
export function Icon({ name = 'file' }) {
  const paths = {
    file: 'M14 2H5v20h14V7z M14 2v6h5 M9 13h6M9 17h5',
    check: 'm4 12 5 5L20 6',
    copy: 'M8 8h13v13H8zM15 5V3H3v12h2',
    save: 'M3 3h14l4 4v14H3z M8 3v6h8V3M8 21v-7h8v7',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
    warn: 'M12 3 2 21h20zM12 10v4m0 3v.3',
    down: 'm6 9 6 6 6-6',
    close: 'M6 6l12 12M6 18 18 6',
    left: 'm14 5-7 7 7 7',
    right: 'm10 5 7 7-7 7',
    pin: 'M6 3h12l-2 8 3 3H5l3-3zM12 14v7',
  }
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}
export function Copy({ text }) {
  const [note, set] = useState('')
  return (
    <div className="line">
      <B
        aria-label="Kopieren"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text)
            set('Kopiert')
          } catch {
            set('Text markieren und mit Ctrl+C kopieren.')
          }
        }}
      >
        <Icon name="copy" /> Kopieren
      </B>
      <small role="status">{note}</small>
    </div>
  )
}
export function Rows({ items }) {
  return items.map(([a, b], i) => (
    <div className="between ruled" key={i}>
      <span>{a}</span>
      <span>{b}</span>
    </div>
  ))
}
export function Feedback({ children }) {
  return (
    <div role="status" className="feedback">
      {children}
    </div>
  )
}
