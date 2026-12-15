'use client'
import './approval-queue.css'

import {systemIDs} from '../editorial/roles'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useAuth, useConfig } from '@payloadcms/ui'
import type { DesignSystem, Page } from '../payload-types'

type Entry = Pick<
  Page,
  'id' | 'title' | 'updatedAt' | '_status' | 'editorialStatus' | 'designSystem'
>
type System = Pick<DesignSystem, 'id' | 'name'>
type Queue = { systems: System[]; pages: Entry[] }

async function readAll<T>(url: string, signal: AbortSignal) {
  const rows: T[] = []
  for (let page = 1; ; page++) {
    const response = await fetch(url + '&limit=100&page=' + page, {
      signal,
      cache: 'no-store',
    })
    if (!response.ok) throw Error('Freigaben konnten nicht geladen werden.')
    const result = await response.json()
    rows.push(...result.docs)
    if (!result.hasNextPage) return rows
  }
}

async function loadQueue(api: string, signal: AbortSignal): Promise<Queue> {
  const [systems, entries] = await Promise.all([
    readAll<System>(
      api + '/design-systems?depth=0&select[name]=true&sort=name',
      signal,
    ),
    readAll<Entry>(
      api +
        '/pages?draft=true&depth=0&sort=-updatedAt,id' +
        '&where[_status][equals]=draft&where[editorialStatus][equals]=review' +
        '&select[title]=true&select[designSystem]=true&select[updatedAt]=true&select[_status]=true&select[editorialStatus]=true',
      signal,
    ),
  ])
  // Only system pages have an editorial comparison.
  const ids = new Set(systems.map((s) => s.id))
  const pages = entries.filter(
    (p) =>
      p._status === 'draft' &&
      p.editorialStatus === 'review' &&
      typeof p.designSystem === 'number' &&
      ids.has(p.designSystem),
  )
  return { systems, pages }
}

const perPage = 5
const date = new Intl.DateTimeFormat('de-CH', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

function ApprovalQueue({ api }: { api: string }) {
  const [queue, setQueue] = useState<Queue>()
  const [error, setError] = useState(false)
  const [retry, reload] = useState(0)
  const [system, select] = useState('')
  const [query, search] = useState('')
  const [page, go] = useState(0)
  useEffect(() => {
    let pending: AbortController | undefined
    function refresh() {
      if (document.hidden || pending) return
      const controller = new AbortController()
      pending = controller
      loadQueue(api, controller.signal)
        .then((data) => {
          if (controller.signal.aborted) return
          setQueue(data)
          setError(false)
        })
        .catch(() => {
          if (!controller.signal.aborted) setError(true)
        })
        .finally(() => {
          pending = undefined
        })
    }
    refresh()
    window.addEventListener('pageshow', refresh)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    const timer = window.setInterval(refresh, 60000)
    return () => {
      pending?.abort()
      window.clearInterval(timer)
      window.removeEventListener('pageshow', refresh)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [api, retry])

  const { systems = [], pages = [] } = queue ?? {}
  const term = query.trim().toLowerCase()
  const matches = pages.filter(
    (p) =>
      (!system || String(p.designSystem) === system) &&
      p.title.toLowerCase().includes(term),
  )
  const last = Math.max(0, Math.ceil(matches.length / perPage) - 1)
  const current = Math.min(page, last)
  const start = current * perPage
  return (
    <section className="arve-queue" aria-labelledby="arve-queue-heading">
      <header>
        <h2 id="arve-queue-heading">
          Zur Freigabe {queue && !error && <span>{pages.length}</span>}
        </h2>
        <a href="/redaktion/aenderungen">Alle Änderungen prüfen →</a>
      </header>
      {error ? (
        <p role="alert">
          Freigaben konnten nicht geladen werden.{' '}
          <button onClick={() => reload((n) => n + 1)}>Erneut versuchen</button>
        </p>
      ) : !queue ? (
        <p role="status">Freigaben werden geladen …</p>
      ) : !pages.length ? (
        <p role="status">Alle Freigaben sind erledigt.</p>
      ) : (
        <>
          <div className="aq-tools">
            <select
              aria-label="Design-System"
              value={system}
              onChange={(e) => {
                select(e.target.value)
                go(0)
              }}
            >
              <option value="">Alle Design-Systeme</option>
              {systems.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <input
              type="search"
              aria-label="Seitentitel suchen"
              placeholder="Seitentitel suchen"
              value={query}
              onChange={(e) => {
                search(e.target.value)
                go(0)
              }}
            />
          </div>
          <div className="aq-row aq-labels" aria-hidden="true">
            <span>Seite</span>
            <span>Design-System</span>
            <span>Geändert ↓</span>
            <span>Status</span>
            <span />
          </div>
          <ul>
            {matches.slice(start, start + perPage).map((p) => (
              <li className="aq-row" key={p.id}>
                <strong>{p.title}</strong>
                <span>
                  {systems.find((s) => s.id === p.designSystem)?.name}
                </span>
                <time dateTime={p.updatedAt}>
                  {date.format(new Date(p.updatedAt))}
                </time>
                <span className="aq-state">Im Review</span>
                <a
                  href={'/redaktion/aenderungen/' + p.id}
                  aria-label={p.title + ' vergleichen'}
                >
                  Vergleichen →
                </a>
              </li>
            ))}
          </ul>
          <footer>
            <span role="status">
              {matches.length
                ? start +
                  1 +
                  '–' +
                  Math.min(start + perPage, matches.length) +
                  ' von ' +
                  matches.length
                : 'Keine passenden Seiten'}
            </span>
            {last > 0 && (
              <div>
                <button disabled={!current} onClick={() => go(current - 1)}>
                  Zurück
                </button>{' '}
                <button
                  disabled={current === last}
                  onClick={() => go(current + 1)}
                >
                  Weiter
                </button>
              </div>
            )}
          </footer>
        </>
      )}
    </section>
  )
}

export function AuthorDashboard() {
  const { config } = useConfig()
  const { user } = useAuth()
  return (
    <>
      {user && (user.isAdministrator || systemIDs({...user,collection:'users'},'publisher').length>0) && (
        <ApprovalQueue key={user.id} api={config.routes.api} />
      )}
      <section className="arve-author-start">
        <h2>Am Handbuch arbeiten</h2>
        <p>Design-System wählen, Seiten finden und Inhalte bearbeiten.</p>
        <Link href={config.routes.admin + '/handbook'}>
          Seitenbaum öffnen →
        </Link>
        <a href="/handbuch/eigenes-system">Anleitung für Autoren →</a>
      </section>
    </>
  )
}
