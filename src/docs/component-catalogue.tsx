'use client'
import {BreakableTitle} from './breakable-title'
import {useEffect, useId, useState} from 'react'
import Link from 'next/link'
import {catalogueGroups, catalogueHint, effectiveCatalogueMeta, searchCatalogue, type CatalogueEntry} from './component-catalogue-data'
import {CatalogueMiniature} from './component-catalogue-miniature'
import {Field, FieldDescription, FieldLabel} from '../components/ui/field'
import {Input} from '../components/ui/input'
import {ToggleGroup, ToggleGroupItem} from '../components/ui/toggle-group'
import './component-catalogue.css'

export type CatalogueCategory = {key: string; title: string; hint?: string | null; order?: number}

export function ComponentCatalogue({entries, categories = []}: {entries: CatalogueEntry[]; categories?: CatalogueCategory[]}) {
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
    .map(group => ({...group, hint: catalogueHint(entries, group.id, group.hint)}))
  const found = searchCatalogue(entries, query).filter(entry => task === 'all' || effectiveCatalogueMeta(entry).group === task)
  const suggestedSearch = searchCatalogue(entries, '')[0]?.title
  const reset = () => { setQuery(''); setTask('all'); document.getElementById(id)?.focus() }
  return <section className="component-catalogue" aria-label="Komponentenkatalog">
    <Field className="gap-3 rounded-lg bg-muted p-4 sm:p-6">
      <FieldLabel htmlFor={id} className="block text-[22px] leading-tight font-[650] max-sm:text-[20px]">Was möchtest du gestalten?</FieldLabel>
      <Input id={id} type="search" value={query} onChange={event => { setQuery(event.target.value); setTask('all') }} placeholder="Suchen" className="h-auto min-h-[50px] text-sm" />
      <FieldDescription className="text-[13px]">Nach Aufgabe oder Komponentenname suchen{suggestedSearch && <>, etwa «<BreakableTitle title={suggestedSearch}/>»</>}.</FieldDescription>
    </Field>
    <fieldset className="my-[26px] mb-[22px] min-w-0 border-0 p-0" hidden={!!query}>
      <legend className="mb-2.5 text-sm font-semibold">Oder mit einer Aufgabe einsteigen</legend>
      <ToggleGroup value={[task]} onValueChange={values => { if (values[0]) setTask(values[0]) }} className="grid w-full grid-cols-3 gap-2 max-sm:grid-cols-2">
        <ToggleGroupItem value="all" className="col-span-full h-auto min-h-10 flex-row items-center justify-start gap-2 rounded-[7px] border-border bg-background p-2.5 text-left whitespace-normal data-[pressed]:bg-foreground data-[pressed]:text-background">Alle <span className="text-xs opacity-70">{entries.length}</span></ToggleGroupItem>
        {groups.map(group => <ToggleGroupItem key={group.id} value={group.id} className="h-auto min-h-[58px] flex-col items-start justify-center gap-[3px] rounded-[7px] border-border bg-background p-2.5 text-left whitespace-normal data-[pressed]:bg-foreground data-[pressed]:text-background max-sm:min-h-12"><strong className="text-sm font-semibold">{group.title}</strong><small className="text-xs opacity-75 max-sm:hidden wrap-anywhere">{group.hint}</small></ToggleGroupItem>)}
      </ToggleGroup>
    </fieldset>
    <div className="catalogue-result-line"><p role="status" aria-live="polite">{found.length} von {entries.length} Komponenten{task !== 'all' ? ' · ' + groups.find(group => group.id === task)?.title : ''}</p>{(query || task !== 'all') && <button type="button" onClick={reset}>Alle anzeigen</button>}</div>
    {!found.length ? <div className="catalogue-empty"><h3>Keine passende Komponente gefunden</h3><p>{suggestedSearch ? 'Versuche einen vorhandenen Eintrag wie ' + suggestedSearch + '. Auch ein einzelnes Wort aus dem Namen hilft.' : 'Für dieses System sind noch keine Komponenten veröffentlicht.'}</p><div>{chapterSearch && <button type="button" onClick={() => document.querySelector<HTMLButtonElement>('.handbook-chapter-button')?.click()}>Auch Kapitel und Patterns durchsuchen →</button>}<button type="button" onClick={reset}>Alle Komponenten anzeigen</button></div></div> : <div className="catalogue-groups">{groups.map(group => {
      const items = found.filter(entry => effectiveCatalogueMeta(entry).group === group.id)
      if (!items.length) return null
      return <details className="catalogue-group" key={group.id + (query || task)} open={!!query || task !== 'all' || group.id === groups[0]?.id}><summary><span><strong>{group.title}</strong><small>{items.slice(0, 3).map(entry => entry.title).join(' · ')}{items.length > 3 ? ' …' : ''}</small></span><span className="catalogue-group-count">{items.length}</span></summary><ul>{items.map(entry => { const meta = effectiveCatalogueMeta(entry); return <li key={entry.path}><Link href={entry.path}><CatalogueMiniature shape={meta.shape} slug={entry.slug}/><span className="catalogue-entry-text"><strong><BreakableTitle title={entry.title}/></strong><span>{meta.description}</span></span><span aria-hidden="true">↗</span></Link></li> })}</ul></details>
    })}</div>}
    <p className="catalogue-note">Miniaturen sind schematische Orientierung, keine bedienbaren Beispiele oder Verfügbarkeitsnachweise. Den Stand und die Beispiele findest du auf der jeweiligen Komponentenseite.</p>
  </section>
}
