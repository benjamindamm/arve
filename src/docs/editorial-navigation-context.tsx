'use client'

import {createContext, useContext, useEffect, useState, type ReactNode} from 'react'
import {editorialNavigationHref, type EditorialNavigation} from './editorial-navigation'
import {sitePath, staticPublication} from './site-path'

const emptyNavigation: EditorialNavigation = {entries: [], cards: []}
const EditorialNavigationContext = createContext(emptyNavigation)

export function EditorialNavigationProvider({system, overviewId, children}: {
  system: string
  overviewId?: number
  children: ReactNode
}) {
  const url = editorialNavigationHref(system, overviewId)
  const [result, setResult] = useState<{url: string; navigation: EditorialNavigation} | null>(null)
  useEffect(() => {
    if (staticPublication || (window.parent !== window && window.name === 'arve-public-review')) return
    const controller = new AbortController()
    const load = async () => {
      try {
        const response = await fetch(sitePath(url), {cache: 'no-store', signal: controller.signal})
        const navigation: EditorialNavigation = response.ok ? await response.json() : emptyNavigation
        if (!controller.signal.aborted) setResult({url, navigation})
      } catch {
        if (!controller.signal.aborted) setResult({url, navigation: emptyNavigation})
      }
    }
    const onRestore = (event: PageTransitionEvent) => { if (event.persisted) void load() }
    void load()
    window.addEventListener('pageshow', onRestore)
    return () => {
      controller.abort()
      window.removeEventListener('pageshow', onRestore)
    }
  }, [url])

  return <EditorialNavigationContext.Provider value={result?.url === url ? result.navigation : emptyNavigation}>
    {children}
  </EditorialNavigationContext.Provider>
}

export const useEditorialNavigation = () => useContext(EditorialNavigationContext)
