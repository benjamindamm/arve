import { useEffect } from 'react'

// Public documents may be composed on another origin. Only exchange page and
// anchor IDs with the embedding host. No access to the manager's DOM.
export function PortalLink({ page }) {
  useEffect(() => {
    if (window.parent === window.top || !document.referrer) return
    const origin = new URL(document.referrer).origin
    if (!/^https?:/.test(origin)) return
    const send = (type, props = {}) =>
      window.top.postMessage({ type: 'arve/' + type, id: page.docsId, ...props }, origin)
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
      const detail = target.closest('details') ?? target.querySelector(':scope > details')
      if (detail) detail.open = true
      target.scrollIntoView()
      target.focus({ preventScroll: true })
    }
    let raf
    let previous = ''
    const scroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = null
        const section =
          [...document.querySelectorAll('.handbook > section[id],.handbook > footer[id]')].findLast(
            (el) => el.getBoundingClientRect().top < 100,
          )?.id ?? ''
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
