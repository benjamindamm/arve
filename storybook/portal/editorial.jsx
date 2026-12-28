import { createContext, useContext, useEffect, useState } from 'react'
import { Menu } from '@base-ui/react/menu'
import { ClipboardCheck, EyeOff } from 'lucide-react'
import { Status, label } from '../view/Editorial'

export const Editorial = createContext(null)
export function Marker({ item }) {
  const map = useContext(Editorial)
  const status = map?.[item.ref]?.[item.id]?.status
  return status && <Status compact status={status} />
}

// No draft IDs, search strings, files or personal data go into a public link.
// The read-only overlay is opt-in, and only available with a live Studio session.
export function useEditorial(system) {
  const [active, setActive] = useState(
    Boolean(__STUDIO__ && new URLSearchParams(location.search).get('redaktion') === '1'),
  )
  const [rows, set] = useState(null)
  useEffect(() => {
    set(null)
    if (!__STUDIO__ || !active || !system || __REFS__[system.ref]?.studio === false) return
    let ended = false
    let counter = 0
    async function refresh() {
      const current = ++counter
      try {
        const res = await fetch(__STUDIO__ + '/api/portal?system=' + encodeURIComponent(system.ref), {
          credentials: 'include',
          cache: 'no-store',
          referrerPolicy: 'no-referrer',
          signal: AbortSignal.timeout(5000),
        })
        if (!res.ok) throw Error()
        const data = await res.json()
        if (!ended && current === counter) set({ [system.ref]: data })
      } catch {
        if (!ended && current === counter) set(null)
      }
    }
    refresh()
    const timer = setInterval(refresh, 20000)
    window.addEventListener('focus', refresh)
    return () => {
      ended = true
      clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [active, system])
  return {
    active,
    rows,
    disable: () => {
      setActive(false)
      set(null)
    },
  }
}
export function ReviewIndicator({ item, review }) {
  const status = review.rows?.[item.ref]?.[item.id]?.status
  return status && <Status status={status} />
}

export function StudioLink({ item, section, review }) {
  if (!__STUDIO__ || item.viewMode !== 'docs' || __REFS__[item.ref]?.studio === false) return null
  const row = review.rows?.[item.ref]?.[item.id]
  const page = item.content?.id ?? row?.id
  if (!page) return null
  const url = new URL(__STUDIO__)
  url.searchParams.set('system', item.ref)
  if (page) url.searchParams.set('page', page)
  if (section) url.searchParams.set('section', section)
  const status = row?.status && label[row.status]
  return (
    <>
      <Menu.Separator />
      <Menu.LinkItem closeOnClick href={url.href} referrerPolicy="no-referrer">
        <ClipboardCheck />
        Änderungen prüfen
      </Menu.LinkItem>
      {status && (
        <Menu.Item onClick={review.disable}>
          <EyeOff />
          <span>
            Redaktionsstatus ausblenden<small>Original · {status}</small>
          </span>
        </Menu.Item>
      )}
    </>
  )
}
