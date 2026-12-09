'use client'

import {EditorialBadge} from './editorial-page'
import type {Editorial} from './editorial'
import Link from 'next/link'
import { useId, useRef, useState, type ReactNode } from 'react'
import { Button } from '../components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Field, FieldLabel } from '../components/ui/field'
import { Input } from '../components/ui/input'
import { OUTLINE } from '../components/ui/variant-keys'
import { SearchIcon } from '../components/ui/icons'
import { ScrollArea } from './scroll-area'

type Chapter = { path: string; title: string; context: string; summary?: string; editorial?: Editorial }
export function HandbookNavigation({ chapters, current, children }: { chapters: Chapter[]; current?: string; children: ReactNode }) {
  const searchId = useId()
  const search = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const terms = query.trim().toLocaleLowerCase('de').split(/\s+/).filter(Boolean)
  const results = chapters.filter(chapter => terms.every(term => `${chapter.title} ${chapter.context} ${chapter.summary ?? ''}`.toLocaleLowerCase('de').includes(term)))
  return <div className="handbook-chapter-access">
    <Dialog onOpenChange={open => { if (open) setQuery('') }}>
      <DialogTrigger render={<Button variant={OUTLINE} className="mb-[18px] w-full justify-between max-[600px]:mb-0" />}>
        Kapitel öffnen <SearchIcon className="size-4" />
      </DialogTrigger>
      <DialogContent scrollable={false} initialFocus={search} className="handbook-dialog flex max-h-[calc(100dvh-2.5rem)] flex-col overflow-hidden max-[600px]:p-5">
        <DialogHeader className="shrink-0"><DialogTitle>Kapitel im Handbuch</DialogTitle></DialogHeader>
        <Field className="mt-6 shrink-0">
          <FieldLabel htmlFor={searchId}>Kapitel finden</FieldLabel>
          <Input ref={search} id={searchId} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Titel oder Thema eingeben" />
        </Field>
        <ScrollArea className="mt-4 flex min-h-0 flex-1 flex-col" viewportClassName="min-h-0 flex-1 pr-3">
          {terms.length ? <><p className="handbook-result-count" role="status">{results.length} Kapitel gefunden</p><nav aria-label="Gefundene Kapitel"><ul className="handbook-search-results">{results.map(chapter => <li key={chapter.path}><DialogClose render={<Link href={chapter.path} aria-current={chapter.path === current ? 'page' : undefined} />}><span>{chapter.context}</span><strong>{chapter.editorial&&<EditorialBadge compact editorial={chapter.editorial}/>}{chapter.title}</strong>{chapter.summary && <small>{chapter.summary}</small>}</DialogClose></li>)}</ul></nav></> : <nav className="docs-nav" aria-label="Kapitel">{children}</nav>}
        </ScrollArea>
        <DialogFooter className="mt-4 shrink-0 border-t border-border bg-background pt-4 sm:justify-start">
          <DialogClose render={<Button variant={OUTLINE} />}>Zurück zum Inhalt</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
}
