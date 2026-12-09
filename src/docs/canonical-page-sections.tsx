import type {ReactNode} from 'react'

export type CanonicalSection = {key: string; label: string; text: string}

/**
 * Renders the canonical sections in order. Empty sections are omitted by readTemplate.
 * Extras (for example an executable example) belong to a section, not to a second structure.
 */
export function CanonicalPageSections({sections, extras = {}}: {sections: CanonicalSection[]; extras?: Record<string, ReactNode>}) {
  return (
    <>
      {sections.map(section => (
        <section className="component-section" key={section.key} id={section.key}>
          <h2>{section.label}</h2>
          <p style={{whiteSpace: 'pre-line'}}>{section.text}</p>
          {extras[section.key]}
        </section>
      ))}
    </>
  )
}
