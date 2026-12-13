'use client'

import { useEffect, useState } from 'react'
import { SiteAnchor } from './site-anchor'
import { sitePath } from './site-path'
import {
  draftPreviewHref,
  editorialActionsHref,
  type DraftPageActions,
  type EditorialActions,
} from './editorial-preview-paths'

export function EditorialDraftActions({ draft }: { draft: DraftPageActions }) {
  return (
    <div className="editorial-actions">
      <nav className="editorial-versions" aria-label="Seitenfassung">
        {draft.publishedHref && <SiteAnchor href={draft.publishedHref}>Veröffentlicht</SiteAnchor>}
        <span aria-current="page">Entwurf</span>
      </nav>
      <PageActions id={draft.editHref.split('/').pop()} editHref={draft.editHref} />
    </div>
  )
}

export function PublishedEditorialActions({ pageId }: { pageId: number }) {
  const [result, setResult] = useState<{ pageId: number; actions: EditorialActions } | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    const load = async () => {
      try {
        const response = await fetch(sitePath(editorialActionsHref(pageId)), {
          cache: 'no-store',
          signal: controller.signal,
        })
        const actions: EditorialActions | null = response.ok ? await response.json() : null
        if (!controller.signal.aborted) setResult(actions ? { pageId, actions } : null)
      } catch {
        if (!controller.signal.aborted) setResult(null)
      }
    }
    const onRestore = (event: PageTransitionEvent) => {
      if (event.persisted) void load()
    }
    void load()
    window.addEventListener('pageshow', onRestore)
    return () => {
      controller.abort()
      window.removeEventListener('pageshow', onRestore)
    }
  }, [pageId])
  if (result?.pageId !== pageId) return null
  return (
    <div className="editorial-actions">
      {result.actions.hasDraft && (
        <nav className="editorial-versions" aria-label="Seitenfassung">
          <span aria-current="page">Veröffentlicht</span>
          <SiteAnchor href={draftPreviewHref(pageId)}>Entwurf</SiteAnchor>
        </nav>
      )}
      <PageActions id={pageId} editHref={result.actions.editHref} />
    </div>
  )
}

function PageActions({ id, editHref }: { id: string | number | undefined; editHref: string }) {
  return (
    <div className="editorial-links">
      {id && (
        <SiteAnchor className="editorial-edit" href={'/redaktion/aenderungen/' + id}>
          Vergleichen
        </SiteAnchor>
      )}
      <SiteAnchor className="editorial-edit" href={editHref}>
        Bearbeiten
      </SiteAnchor>
    </div>
  )
}
