import { useEffect } from 'react'
import { focusSection, visibleSections } from './Links'

// Public documents may be composed on another origin. Only exchange page and
// anchor IDs and the Composition reference with the embedding host.
export function PortalLink({ page }) {
  useEffect(() => {
    if (window.parent === window.top) return
    // Same-origin previews can still register under Referrer-Policy: no-referrer.
    // Never broaden the target origin for a cross-origin embed.
    const origin = document.referrer ? new URL(document.referrer).origin : location.origin
    if (!/^https?:/.test(origin)) return
    const ref = new URLSearchParams(location.search).get('refId')
    const send = (type, props = {}) =>
      window.top.postMessage({ type: 'arve/' + type, ref, id: page.docsId, ...props }, origin)
    let visibility, cancelFocus
    function cancelJump() {
      visibility?.disconnect()
      visibility = null
      cancelFocus?.()
      cancelFocus = null
    }
    function receive(e) {
      if (
        e.source !== window.top ||
        e.origin !== origin ||
        e.data?.type !== 'arve/jump' ||
        e.data?.id !== page.docsId
      )
        return
      cancelJump()
      const target = document.getElementById(e.data.section)
      if (!target?.closest('.handbook')) return
      // Composition can render the document while its frame is still hidden.
      // WebKit ignores focus there. Wait for the frame, not the target, which
      // may be below the fold or inside a closed section.
      visibility = new IntersectionObserver((entries, observer) => {
        if (observer !== visibility || !entries.at(-1)?.isIntersecting) return
        cancelJump()
        // New portals focus this frame before sending the jump. Recheck on
        // every paint so a late preview only scrolls after focus has moved.
        const { focus } = e.data
        cancelFocus = focusSection(target, () => focus === undefined || (focus && document.hasFocus()))
      })
      visibility.observe(document.documentElement)
    }
    let raf
    let previous = ''
    const scroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = null
        const section = visibleSections().findLast((el) => el.getBoundingClientRect().top < 100)?.id ?? ''
        if (previous !== section) {
          previous = section
          send('position', { section })
        }
      })
    }
    window.addEventListener('message', receive)
    window.addEventListener('scroll', scroll, { passive: true })
    send('document')
    return () => {
      cancelJump()
      cancelAnimationFrame(raf)
      window.removeEventListener('message', receive)
      window.removeEventListener('scroll', scroll)
    }
  }, [page.docsId])
  return null
}
