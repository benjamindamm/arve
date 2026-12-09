'use client'

import {useFormFields} from '@payloadcms/ui'
import {pageTypeLabels} from '../docs/page-types'
import {templateFor} from '../docs/page-templates'
import {resolveAuthoringSkill} from '../docs/authoring-skill-binding'

const roleLabels: Record<string, string> = {
  home: 'Startseite',
  chapter: 'Kapitel',
  subchapter: 'Unterkapitel',
  page: 'Seite',
}
const chapterLabels: Record<string, string> = {
  foundation: 'Grundlagen',
  component: 'Komponenten',
  pattern: 'UX-Patterns',
  layout: 'Seitenlayouts',
  guide: 'Weitere Themen',
  other: 'Andere',
}
const skillLabels: Record<string, string> = {
  inherit: 'vom Kapitel geerbt',
  override: 'eigener Skill',
  detached: 'bewusst nicht gebunden',
}

/** Advisory only: shows the canonical order and which fields are filled. Empty fields are valid. */
export function CanonicalStructurePanel() {
  const state = useFormFields(([fields]) => ({
    pageType: fields.pageType?.value as string | undefined,
    role: fields.structureRole?.value as string | undefined,
    chapter: fields.chapterRole?.value as string | undefined,
    skillMode: fields.authoringSkillMode?.value as string | undefined,
    skill: fields.authoringSkill?.value as string | undefined,
    template: fields.template?.value as Record<string, Record<string, unknown>> | undefined,
  }))
  const template = templateFor(state.pageType)
  const resolved = resolveAuthoringSkill({mode: state.skillMode as any, override: state.skill, pageType: state.pageType})
  if (!template) return null
  const values = state.template?.[template.key] ?? {}
  const notes = (state.template as any)?.notes
  const hasNotes = typeof notes === 'string' && notes.trim()
  const filled = template.fields.filter(field => typeof values[field.key] === 'string' && (values[field.key] as string).trim()).length + (hasNotes ? 1 : 0)
  return (
    <div style={{border: '1px solid var(--theme-elevation-150)', borderRadius: 4, padding: '1rem', margin: '1rem 0'}}>
      <h3 style={{marginTop: 0}}>Aufbau dieser Seite</h3>
      <p style={{marginTop: 0}}>
        {pageTypeLabels[state.pageType as keyof typeof pageTypeLabels] ?? state.pageType}
        {state.role ? ' · ' + (roleLabels[state.role] ?? state.role) : ''}
        {state.chapter ? ' · ' + (chapterLabels[state.chapter] ?? state.chapter) : ''}
      </p>
      <p>Pflicht sind nur Titel, URL-Kennung, Design-System und Seitentyp. Inhaltliche Abschnitte dürfen leer bleiben, wenn das System das Konzept nicht kennt.</p>
      <ol style={{margin: '0.5rem 0 0.75rem', paddingLeft: '1.25rem'}}>
        {template.fields.map(field => {
          const value = values[field.key]
          const hasValue = typeof value === 'string' && value.trim()
          return <li key={field.key} style={{opacity: hasValue ? 1 : 0.65}}>{field.label}{hasValue ? '' : ' · leer (erlaubt)'}</li>
        })}
        <li style={{opacity: hasNotes ? 1 : 0.65}}>Weitere Hinweise{hasNotes ? '' : ' · leer (erlaubt)'}</li>
      </ol>
      <p style={{marginBottom: 0}}>
        Autoren-Skill: {skillLabels[state.skillMode ?? 'inherit'] ?? state.skillMode}
        {resolved.source === 'override' || resolved.source === 'detached' ? (resolved.skill ? ' · ' + resolved.skill : '') : ''}
        {resolved.source === 'page-type' ? ' · Seitentyp-Standard: ' + resolved.skill : ''}
        {resolved.source === 'chapter' ? ' · Kapitel-Standard: ' + resolved.skill : ''}
        {(state.skillMode ?? 'inherit') === 'inherit' && !resolved.skill ? ' · Kapitel-Standard wird beim Lesen aufgelöst' : ''}
        {' · '}{filled} von {template.fields.length + 1} Abschnitten gefüllt.
      </p>
    </div>
  )
}
