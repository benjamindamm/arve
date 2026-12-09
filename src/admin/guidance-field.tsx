'use client'
import React from 'react'
import {useField} from '@payloadcms/ui'
import {globalGuidance, guidanceChapters} from '../docs/global-guidance'

type Props = {path: string; readOnly?: boolean; field?: {label?: string; admin?: {description?: string}}}

/**
 * Ordered, curated selection of global Arve guidance. The stored value stays a
 * plain ID array; unknown IDs are shown so an editor can remove them.
 */
export function GuidanceField({path, readOnly, field}: Props) {
  const {value, setValue} = useField<string[]>({path})
  const parsed = typeof value === 'string' ? (() => { try { return JSON.parse(value) } catch { return [] } })() : value
  const selected = Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  const known = new Set(globalGuidance.map(entry => entry.id))
  const missing = selected.filter(id => !known.has(id))
  const set = (ids: string[]) => { if (!readOnly) setValue(ids) }
  const toggle = (id: string) => set(selected.includes(id) ? selected.filter(item => item !== id) : [...selected, id])
  const move = (index: number, delta: number) => {
    const next = [...selected]
    const target = index + delta
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    set(next)
  }
  return <div className="field-type guidance-field">
    <label className="field-label">{field?.label ?? 'Arbeitshilfen aus Arve'}</label>
    {field?.admin?.description && <p className="field-description">{field.admin.description}</p>}
    {missing.length > 0 && <p role="alert" style={{color: '#a82f32', fontSize: 13}}>Unbekannte IDs: {missing.join(', ')}. Bitte entfernen.</p>}
    {readOnly ? <p>{selected.length} Einträge ausgewählt.</p> : <>
      <p className="field-description">Reihenfolge der zweiten Sidebar-Sektion. Nur veröffentlichte, globale Leitfäden erscheinen.</p>
      {selected.length > 0 && <ol style={{margin: '8px 0 16px', paddingLeft: 22}}>
        {selected.map((id, index) => {
          const entry = globalGuidance.find(candidate => candidate.id === id)
          return <li key={id} style={{marginBottom: 4}}>
            <span>{entry?.title ?? id}</span>{' '}
            <button type="button" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Nach oben">↑</button>{' '}
            <button type="button" onClick={() => move(index, 1)} disabled={index === selected.length - 1} aria-label="Nach unten">↓</button>{' '}
            <button type="button" onClick={() => toggle(id)} aria-label="Entfernen">Entfernen</button>
          </li>
        })}
      </ol>}
      {guidanceChapters.map(chapter => {
        const entries = globalGuidance.filter(entry => entry.chapter === chapter.key)
        if (!entries.length) return null
        return <fieldset key={chapter.key} style={{margin: '10px 0', border: '1px solid #ddd', borderRadius: 6, padding: '8px 12px'}}>
          <legend style={{fontSize: 13, fontWeight: 600}}>{chapter.title}</legend>
          {entries.map(entry => <label key={entry.id} style={{display: 'block', fontSize: 13, margin: '4px 0'}}>
            <input type="checkbox" checked={selected.includes(entry.id)} onChange={() => toggle(entry.id)} /> {entry.title}
          </label>)}
        </fieldset>
      })}
    </>}
  </div>
}
