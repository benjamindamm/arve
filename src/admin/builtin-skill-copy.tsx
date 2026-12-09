'use client'
import React, {useEffect, useState} from 'react'

type Installed = {id: string; title: string; source: string}

export function BuiltinSkillCopy() {
  const [skills, setSkills] = useState<Installed[]>([])
  const [source, setSource] = useState('')
  const [skillId, setSkillId] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    fetch('/api/authoring-skills/installed')
      .then(response => response.ok ? response.json() : {skills: []})
      .then((data: {skills?: Installed[]}) => setSkills((data.skills ?? []).filter(skill => skill.source !== 'database')))
      .catch(() => setSkills([]))
  }, [])
  const copy = async () => {
    setBusy(true); setMessage('')
    try {
      const response = await fetch('/api/authoring-skills/copy-builtin', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({sourceId: source, skillId})})
      const data = await response.json().catch(() => ({}))
      if (!response.ok) setMessage(data.error ?? 'Kopieren fehlgeschlagen.')
      else { setMessage('Entwurf angelegt: ' + data.skillId); setTimeout(() => window.location.reload(), 600) }
    } catch { setMessage('Kopieren fehlgeschlagen.') }
    finally { setBusy(false) }
  }
  return <details style={{margin: '12px 0', border: '1px solid #ddd', borderRadius: 6, padding: '10px 14px'}}>
    <summary style={{cursor: 'pointer', fontWeight: 600}}>Mitgelieferten Skill kopieren</summary>
    <p style={{fontSize: 13, margin: '8px 0'}}>Erzeugt einen Entwurf mit eigener Namespace-ID. Der Built-in bleibt unverändert.</p>
    <label style={{display: 'block', fontSize: 13, marginBottom: 6}}>Quelle
      <select value={source} onChange={event => setSource(event.target.value)} style={{marginLeft: 8}}>
        <option value="">Bitte wählen…</option>
        {skills.map(skill => <option key={skill.id} value={skill.id}>{skill.title} ({skill.id})</option>)}
      </select>
    </label>
    <label style={{display: 'block', fontSize: 13, marginBottom: 6}}>Neue Skill-ID
      <input value={skillId} onChange={event => setSkillId(event.target.value)} placeholder="custom.meine-checkliste" style={{marginLeft: 8, minWidth: 260}}/>
    </label>
    <button type="button" disabled={busy || !source || !skillId} onClick={copy}>{busy ? 'Kopiere…' : 'Als Entwurf kopieren'}</button>
    {message && <p role="status" style={{fontSize: 13, marginTop: 8}}>{message}</p>}
  </details>
}
