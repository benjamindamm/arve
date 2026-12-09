'use client'
import {useEffect, useId, useState} from 'react'
import Link from 'next/link'
import type {Entry} from './published-documentation'
import {catalogueGroups, effectiveCatalogueMeta, searchCatalogue} from './component-catalogue-data'
import {CatalogueMiniature} from './component-catalogue-miniature'
import './component-catalogue.css'

export type CatalogueCategory = {key: string; title: string; hint?: string | null; order?: number}

export function ComponentCatalogue({entries, categories = []}: {entries: Entry[]; categories?: CatalogueCategory[]}) {
  const id = useId()
  const [query, setQuery] = useState('')
  const [task, setTask] = useState('all')
  const [chapterSearch, setChapterSearch] = useState(false)
  useEffect(() => { setChapterSearch(!!document.querySelector('.handbook-chapter-button')) }, [])
  const baseGroups = categories.length
    ? categories.map(category => ({id: category.key, title: category.title, hint: category.hint ?? ''}))
    : catalogueGroups.map(group => ({id: group.id, title: group.title, hint: group.hint}))
  const groups = [...baseGroups, {id: 'other', title: 'Weitere Komponenten', hint: 'Alle weiteren veröffentlichten Einträge'}]
    .filter(group => entries.some(entry => effectiveCatalogueMeta(entry).group === group.id))
  const found = searchCatalogue(entries, query).filter(entry => task === 'all' || effectiveCatalogueMeta(entry).group === task)
  const reset = () => { setQuery(''); setTask('all') }
  return <section className="component-catalogue" aria-label="Komponentenkatalog">
    <div className="catalogue-search"><label htmlFor={id}>Was möchtest du gestalten?</label><input id={id} type="search" value={query} onChange={event => { setQuery(event.target.value); setTask('all') }} placeholder="Zum Beispiel: Land, Datei, Fehler, Datum …"/><p>Nach Aufgabe oder Komponentenname suchen. Die kleinen Skizzen dienen der Orientierung.</p></div>
    <fieldset className="catalogue-tasks" hidden={!!query}><legend>Oder mit einer Aufgabe einsteigen</legend><div><button type="button" aria-pressed={task === 'all'} onClick={() => setTask('all')}>Alle <span>{entries.length}</span></button>{groups.map(group => <button type="button" key={group.id} aria-pressed={task === group.id} onClick={() => setTask(group.id)}><strong>{group.title}</strong><small>{group.hint}</small></button>)}</div></fieldset>
    <div className="catalogue-result-line"><p role="status" aria-live="polite">{found.length} von {entries.length} Komponenten{task !== 'all' ? ' · ' + groups.find(group => group.id === task)?.title : ''}</p>{(query || task !== 'all') && <button type="button" onClick={reset}>Alle anzeigen</button>}</div>
    {!found.length ? <div className="catalogue-empty"><h3>Keine passende Komponente gefunden</h3><p>Versuche einen Aufgabenbegriff wie „Auswahl“, „Datei“, „Fehler“ oder „Datum“. Für zusammengesetzte Aufgaben hilft auch ein einzelnes Stichwort.</p><div>{chapterSearch && <button type="button" onClick={() => document.querySelector<HTMLButtonElement>('.handbook-chapter-button')?.click()}>Auch Kapitel und Patterns durchsuchen →</button>}<button type="button" onClick={reset}>Alle Komponenten anzeigen</button></div></div> : <div className="catalogue-groups">{groups.map(group => {
      const items = found.filter(entry => effectiveCatalogueMeta(entry).group === group.id)
      if (!items.length) return null
      return <details className="catalogue-group" key={group.id + (query || task)} open={!!query || task !== 'all'}><summary><span><strong>{group.title}</strong><small>{items.slice(0, 3).map(entry => entry.title).join(' · ')}{items.length > 3 ? ' …' : ''}</small></span><span className="catalogue-group-count">{items.length}</span></summary><ul>{items.map(entry => { const meta = effectiveCatalogueMeta(entry); return <li key={entry.path}><Link href={entry.path}><CatalogueMiniature shape={meta.shape} slug={entry.slug}/><span className="catalogue-entry-text"><strong>{entry.title}</strong><span>{meta.description}</span></span><span aria-hidden="true">↗</span></Link></li> })}</ul></details>
    })}</div>}
    <p className="catalogue-note">Miniaturen sind schematische Orientierung, keine bedienbaren Beispiele oder Verfügbarkeitsnachweise. Den Stand und die Beispiele findest du auf der jeweiligen Komponentenseite.</p>
  </section>
}
