import { useEffect } from 'react'
import { focusSection, visibleSections } from './Links'

// Public documents may be composed on another origin. Only exchange page and
// anchor IDs and the Composition reference with the embedding host.
export function PortalLink({ page }) {
  useEffect(() => {
    if (window.parent === window.top || !document.referrer) return
    const origin = new URL(document.referrer).origin
    if (!/^https?:/.test(origin)) return
    const ref = new URLSearchParams(location.search).get('refId')
    const send = (type, props = {}) =>
      window.top.postMessage({ type: 'arve/' + type, ref, id: page.docsId, ...props }, origin)
    function receive(e) {
      if (
        e.source !== window.top ||
        e.origin !== origin ||
        e.data?.type !== 'arve/jump' ||
        e.data?.id !== page.docsId
      )
        return
      const target = document.getElementById(e.data.section)
      if (!target?.closest('.handbook')) return
      focusSection(target)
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
      cancelAnimationFrame(raf)
      window.removeEventListener('message', receive)
      window.removeEventListener('scroll', scroll)
    }
  }, [page.docsId])
  return null
}
