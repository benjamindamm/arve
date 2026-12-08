'use client'

import {useDocumentInfo} from '@payloadcms/ui'
import {useEffect, useState} from 'react'

type ProfileOption = {id: string; version: string; chapters: number}
type ModuleState = {moduleId: string; state: string; reason: string}
type Chapter = {key: string; title: string; pageType: string; status: 'existing' | 'new' | 'conflict'}
type Preview = {chapters: Chapter[]; disabledModules: string[]; counts: {existing: number; new: number; conflict: number}}

const statusLabel: Record<Chapter['status'], string> = {existing: 'bestehend', new: 'neu', conflict: 'Konflikt'}

export function ProfilePanel() {
  const {id} = useDocumentInfo()
  const system = typeof id === 'number' ? id : undefined
  const [profiles, setProfiles] = useState<ProfileOption[]>([])
  const [modules, setModules] = useState<ModuleState[]>([])
  const [blocks, setBlocks] = useState<string[]>([])
  const [selected, setSelected] = useState('')
  const [preview, setPreview] = useState<Preview | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!system) return
    fetch(`/api/profiles/options?system=${system}`)
      .then(async response => {
        const data = await response.json()
        if (!response.ok) throw new Error(data?.errors?.[0]?.message ?? 'Profile konnten nicht geladen werden.')
        setProfiles(data.profiles ?? [])
        setModules(data.moduleState?.modules ?? [])
        setBlocks(data.blocks ?? [])
      })
      .catch(error => setMessage(String(error.message ?? error)))
  }, [system])

  const loadPreview = async () => {
    if (!system || !selected) return
    const [profileId, version] = selected.split('@')
    const response = await fetch(`/api/profiles/preview?system=${system}&id=${encodeURIComponent(profileId)}&version=${encodeURIComponent(version)}`)
    const data = await response.json()
    if (!response.ok) { setMessage(data?.errors?.[0]?.message ?? 'Vorschau fehlgeschlagen.'); return }
    setPreview(data.preview)
    setMessage('')
  }

  const apply = async () => {
    if (!system || !selected || !preview) return
    if (!window.confirm('Fehlende Kapitel als Entwürfe anlegen? Bestehende Seiten werden nicht verändert.')) return
    const [profileId, version] = selected.split('@')
    const response = await fetch(`/api/profiles/apply?system=${system}&id=${encodeURIComponent(profileId)}&version=${encodeURIComponent(version)}&confirm=1`, {method: 'POST'})
    const data = await response.json()
    if (!response.ok) { setMessage(data?.errors?.[0]?.message ?? 'Anwendung fehlgeschlagen.'); return }
    setPreview(data.previewAfter)
    setMessage(`Angelegt: ${data.created?.length ?? 0}`)
  }

  return (
    <section style={{marginBlock: 24, padding: 16, border: '1px solid var(--theme-elevation-150)', borderRadius: 8}}>
      <h3 style={{marginTop: 0}}>Strukturprofil</h3>
      {!system ? <p>Bitte das Design-System zuerst speichern, dann steht die Profilvorschau bereit.</p> : (
        <>
          <p style={{marginTop: 0}}>Profil wählen, Vorschau prüfen und erst dann fehlende Kapitel als Entwürfe anlegen.</p>
          <div style={{display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap'}}>
            <select value={selected} onChange={event => { setSelected(event.target.value); setPreview(null); setMessage('') }} style={{minWidth: 280}}>
              <option value="">Profil wählen…</option>
              {profiles.map(profile => <option key={`${profile.id}@${profile.version}`} value={`${profile.id}@${profile.version}`}>{profile.id} · {profile.version} ({profile.chapters} Kapitel)</option>)}
            </select>
            <button type="button" onClick={loadPreview} disabled={!selected}>Vorschau</button>
            <button type="button" onClick={apply} disabled={!preview || preview.counts.new + preview.counts.conflict === 0}>Anwenden</button>
          </div>
          {message && <p role="status">{message}</p>}
          {preview && (
            <div style={{marginTop: 16}}>
              <p>Bestehend: {preview.counts.existing} · Neu: {preview.counts.new} · Konflikte: {preview.counts.conflict}</p>
              {preview.disabledModules.length > 0 && <p>Deaktivierte empfohlene Module: {preview.disabledModules.join(', ')}</p>}
              <table style={{width: '100%', borderCollapse: 'collapse'}}>
                <thead><tr><th style={{textAlign: 'left'}}>Kapitel</th><th style={{textAlign: 'left'}}>Seitentyp</th><th style={{textAlign: 'left'}}>Stand</th></tr></thead>
                <tbody>{preview.chapters.map(chapter => <tr key={chapter.key}><td>{chapter.title}</td><td>{chapter.pageType}</td><td>{statusLabel[chapter.status]}</td></tr>)}</tbody>
              </table>
            </div>
          )}
          <details style={{marginTop: 16}}>
            <summary>Verfügbare Bausteine und Module</summary>
            <p>Bausteine: {blocks.join(', ') || 'keine'}</p>
            <p>Module: {modules.length ? modules.map(module => `${module.moduleId} (${module.state})`).join(', ') : 'keine Konfiguration (Legacy-Modus)'}</p>
          </details>
        </>
      )}
    </section>
  )
}
