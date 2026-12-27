import { useCallback, useId, useLayoutEffect, useRef, useSyncExternalStore } from 'react'
export { B, Feedback, Check } from '../registry/ui'

export function useMediaQuery(query) {
  const subscribe = useCallback(
    (notify) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', notify)
      return () => media.removeEventListener('change', notify)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export function Samples({ children, wide = false }) {
  return <div className={wide ? 'samples wide' : 'samples'}>{children}</div>
}
export function Sample({ label, children }) {
  const id = useId()
  return (
    <div role="group" aria-labelledby={id} className="sample">
      <span className="sample-label" id={id}>
        {label}
      </span>
      {children}
    </div>
  )
}

// A timeout can schedule a React update later than the next animation frame.
// Focus the replacement only once it exists, and never pull focus back from another task.
export function useFocusOnCommit() {
  const requested = useRef(null)
  useLayoutEffect(() => {
    if (!requested.current) return
    const id = requested.current
    requested.current = null
    document.getElementById(id)?.focus()
  })
  return (id) => {
    requested.current = id
  }
}
