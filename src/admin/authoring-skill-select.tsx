'use client'
import React, {useEffect, useState} from 'react'
import {useField, useFormFields} from '@payloadcms/ui'

type Installed = {id: string; title: string; source: string}

/** Installed skills only; free text stays visible for older values during migration. */
export function AuthoringSkillSelect({path}: {path: string}) {
  const id = React.useId()
  const {value, setValue} = useField<string>({path})
  const mode = useFormFields(([fields]) => fields.authoringSkillMode?.value as string | undefined)
  const [skills, setSkills] = useState<Installed[]>([])
  useEffect(() => {
    fetch('/api/authoring-skills/installed')
      .then(response => response.ok ? response.json() : {skills: []})
      .then((data: {skills?: Installed[]}) => setSkills(data.skills ?? []))
      .catch(() => setSkills([]))
  }, [])
  if (mode !== 'override') return null
  const current = value ?? ''
  const known = skills.some(skill => skill.id === current)
  return <div className="field-type arve-authoring-skill">
    <label className="field-label" htmlFor={id}>Eigener Skill</label>
    <select id={id} value={current} onChange={event => setValue(event.target.value || null)}>
      <option value="">Skill wählen…</option>
      {!known && current && <option value={current}>{current} (nicht installiert)</option>}
      {skills.map(skill => <option key={skill.id} value={skill.id}>{skill.title} ({skill.id})</option>)}
    </select>
    <p className="field-description">Nur installierte Skills. Fehlt der gewünschte Skill, zuerst in der Sammlung Autoren-Skills veröffentlichen.</p>
  </div>
}
