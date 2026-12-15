'use client'

import {EditorialBadge} from './editorial-page'
import type {Editorial} from './editorial'
import Link from 'next/link'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Button } from '../components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Field, FieldLabel } from '../components/ui/field'
import { Input } from '../components/ui/input'
import { OUTLINE } from '../components/ui/variant-keys'
import { SearchIcon } from '../components/ui/icons'

type Chapter = { path: string; title: string; context: string; summary?: string; editorial?: Editorial; draft?: true }
export function HandbookNavigation({ chapters, current, children }: { chapters: Chapter[]; current?: string; children: ReactNode }) {
  const searchId = useId()
  const search = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [viewport, setViewport] = useState<{height: number; top: number} | null>(null)
  useEffect(() => {
    // Mobile keyboards can shrink the visual viewport without changing 100dvh.
    const visible = window.visualViewport
    if (!visible) return
    const sync = () => {
      if (visible.height > 0) setViewport({height: visible.height, top: visible.offsetTop})
    }
    sync()
    visible.addEventListener('resize', sync)
    visible.addEventListener('scroll', sync)
    return () => {
      visible.removeEventListener('resize', sync)
      visible.removeEventListener('scroll', sync)
    }
  }, [])
  const terms = query.trim().toLocaleLowerCase('de').split(/\s+/).filter(Boolean)
  const results = chapters.filter(chapter => terms.every(term => `${chapter.title} ${chapter.context} ${chapter.summary ?? ''}`.toLocaleLowerCase('de').includes(term)))
  return <div className="handbook-chapter-access">
    <Dialog onOpenChange={open => { if (open) setQuery('') }}>
      <DialogTrigger render={<Button variant={OUTLINE} className="handbook-chapter-button mb-[18px] w-full justify-between max-[600px]:mb-0" />}>
        Kapitel öffnen <SearchIcon className="size-4" />
      </DialogTrigger>
      <DialogContent scrollable={false} initialFocus={search} data-compact={!!viewport && viewport.height < 560}
        style={viewport ? {maxHeight: `calc(${viewport.height}px - 24px)`, top: viewport.top + viewport.height / 2} : undefined}
        className="handbook-dialog grid h-[min(760px,calc(100dvh-24px))] grid-rows-[auto_auto_minmax(0,1fr)_auto] overflow-hidden max-[600px]:p-5">
        <DialogHeader className="shrink-0"><DialogTitle>Kapitel<span className="chapter-title-detail"> im Handbuch</span></DialogTitle></DialogHeader>
        <Field className="mt-6 shrink-0 max-[600px]:mt-4">
          <FieldLabel htmlFor={searchId}>Kapitel finden</FieldLabel>
          <Input ref={search} id={searchId} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Suchen" />
        </Field>
        {/* One bounded native scroll area keeps touch and keyboard scrolling inside the modal. */}
        <div className="handbook-dialog-scroll mt-4 min-h-0 overflow-y-auto overscroll-contain pr-3 touch-auto" style={{WebkitOverflowScrolling: 'touch'}} tabIndex={0} role="region" aria-label="Kapitel und Arbeitshilfen">
          {terms.length ? <>
            <p className="handbook-result-count" role="status">{results.length} Kapitel gefunden</p>
            <nav aria-label="Gefundene Kapitel">
              <ul className="handbook-search-results">
                {results.map(chapter => {
                  const title = chapter.title.toLocaleLowerCase('de')
                  const direct = terms.every(term => title.includes(term))
                  return <li key={chapter.path}>
                    <DialogClose render={<Link
                      href={chapter.path}
                      aria-current={chapter.path === current ? 'page' : undefined}
                      data-title-match={direct || undefined}
                      onFocus={({currentTarget: link}) => {
                        // A browser may centre a very tall result on its description.
                        const area = link.closest('.handbook-dialog-scroll')
                        if (area && link.matches(':focus-visible') && link.offsetHeight > area.clientHeight) {
                          link.scrollIntoView({block: 'start', behavior: 'instant'})
                        }
                      }}
                    />}>
                      <span>{chapter.context}</span>
                      <strong>{chapter.editorial && <EditorialBadge compact editorial={chapter.editorial}/>}{chapter.title}{chapter.draft && <small className="docs-draft-label">Entwurf</small>}</strong>
                      {chapter.summary && <small>{chapter.summary}</small>}
                    </DialogClose>
                  </li>
                })}
              </ul>
            </nav>
          </> : <nav className="docs-nav" aria-label="Kapitel">{children}</nav>}
        </div>
        {(!viewport || viewport.height >= 560) && <DialogFooter className="mt-4 shrink-0 border-t border-border bg-background pt-4 sm:justify-start">
          <DialogClose render={<Button variant={OUTLINE} />}>Zurück zum Inhalt</DialogClose>
        </DialogFooter>}
      </DialogContent>
    </Dialog>
  </div>
}
