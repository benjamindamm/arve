'use client'
import { useEffect, useRef, type ReactNode } from 'react'

// Keep direct links from handbooks and saved bookmarks usable with one topic list.
export function SkillDisclosure({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    function reveal() {
      const node = ref.current
      if (!node || window.location.hash !== '#' + encodeURIComponent(id)) return
      node.open = true
      node.querySelector('summary')?.focus({ preventScroll: true })
      node.scrollIntoView({ block: 'start' })
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    return () => window.removeEventListener('hashchange', reveal)
  }, [id])
  return (
    <details ref={ref} id={id}>
      <summary>{title}</summary>
      {children}
    </details>
  )
}
