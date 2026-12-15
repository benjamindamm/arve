'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

function WidthView({ wide, children }: { wide: boolean; children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null)
  const [sizes, setSizes] = useState<{ width: number; free: number }>()
  useEffect(() => {
    const box = frame.current
    const form = box?.firstElementChild
    if (!box || !form || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      const width = form.getBoundingClientRect().width
      const free = (box.getBoundingClientRect().width - width) / 2
      setSizes({
        width: Math.round(width),
        free: Math.max(0, Math.round(free)),
      })
    })
    observer.observe(form)
    observer.observe(box)
    return () => observer.disconnect()
  }, [])
  const margin = sizes ? sizes.free + ' px' : 'Rand'
  return (
    <figure className={wide ? 'sc-wide' : 'sc-narrow'}>
      <figcaption>{wide ? 'Mehr Platz' : 'Wenig Platz'}</figcaption>
      <div className="sc-ruler">
        {wide && <span aria-hidden="true">{margin}</span>}
        <strong>{sizes ? sizes.width + ' px' : 'Formular'}</strong>
        {wide && <span aria-hidden="true">{margin}</span>}
      </div>
      <div className="sc-frame" ref={frame}>
        {children}
      </div>
      <div className="sc-frame-note">
        {wide
          ? sizes
            ? 'Freiraum je Seite · ' + margin
            : 'Freiraum auf beiden Seiten'
          : 'Formular füllt die Breite'}
      </div>
    </figure>
  )
}

export function WidthPair({ children }: { children: ReactNode }) {
  return (
    <div className="sc-widths">
      <WidthView wide={false}>{children}</WidthView>
      <WidthView wide>{children}</WidthView>
    </div>
  )
}
