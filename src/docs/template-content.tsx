import {Content} from './content'

type Section = {key: string; label: string; text: string}
type Block = {sectionKey?: string | null; [key: string]: unknown}

/**
 * Renders the canonical sections in order. Blocks bound to a section appear
 * inside it; unbound blocks keep the legacy order below the sections.
 */
export function TemplateContent({sections, blocks = [], system}: {sections: Section[]; blocks?: Block[] | null; system?: string}) {
  const all = blocks ?? []
  const bound = (key: string) => all.filter(block => block.sectionKey === key)
  const known = new Set(sections.map(section => section.key))
  const legacy = all.filter(block => !block.sectionKey || !known.has(block.sectionKey))
  return (
    <>
      {sections.map(({key, label, text}) => (
        <section className="component-section" key={key} id={key}>
          <h2>{label}</h2>
          <p style={{whiteSpace: 'pre-line'}}>{text}</p>
          <Content blocks={bound(key) as any} system={system} />
        </section>
      ))}
      <Content blocks={legacy as any} system={system} />
    </>
  )
}
