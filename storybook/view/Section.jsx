import Markdown from 'react-markdown'
import { ColorText } from '@arve/docs/color-value'

// Annotate prose after Markdown parsing so URLs, code blocks and specimen
// source stay intact. No author-supplied HTML or executable MDX is required.
function colorLiterals() {
  function walk(node) {
    if (!node.children || node.tagName === 'pre') return
    node.children = node.children.map(child => {
      if (child.type === 'text' && /#[a-f0-9]{3}/i.test(child.value))
        return {type:'element', tagName:'span', properties:{}, children:[child]}
      walk(child)
      return child
    })
  }
  return walk
}
import remarkGfm from 'remark-gfm'
import { GuidanceDemo } from '../../src/docs/guidance-demos'
import '../portal/exercises.css'
import { useHandbook } from './Context'
import { Link } from './Links'
import { LayoutSketch } from './LayoutSketch'
import { ChartSketch } from './ChartSketch'
import { Arrow, HandbookIcon } from './HandbookIcon'
import { Specimen, TextVisual } from './Specimens'

function GuideChoice({ children, sketch, charts }) {
  const parts = typeof children === 'string' ? children.split(' · ') : []
  if (parts.length !== 2)
    return (
      <>
        <span>{children}</span>
        <Arrow />
      </>
    )
  if (sketch)
    return (
      <>
        {charts ? <ChartSketch kind={sketch} /> : <LayoutSketch kind={sketch} />}
        <span className="layout-choice">
          <strong>{parts[0]}</strong>
          <small>{parts[1]}</small>
        </span>
        <Arrow />
      </>
    )
  return (
    <>
      <span>{parts[0]}</span>
      <small>{parts[1]}</small>
      <Arrow />
    </>
  )
}

function Text({ page, section, icon, collapsible, followUp }) {
  const { image, pages } = useHandbook()
  const { name = '', text } = section
  function topic(href) {
    const target = pages.get(page.links[href]?.page)
    return target?.chapterRole ? target : pages.get(target?.parent)
  }
  const detail =
    collapsible ||
    name.endsWith('-evidence') ||
    (/^dv-(archetype|conflict|form)-/.test(name) && name !== 'dv-form-choice')
  const heading = detail && text.match(/^## (.+)\n+/)
  // The palette component already includes the codes as accessible text.
  const body = name.startsWith('dv-palette-') ? text.replace(/^Grundpalette: .+$/gm, '') : text
  const content = (
    <>
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[colorLiterals]}
        components={{
          span: ({ children }) => typeof children === 'string' ? <ColorText text={children}/> : <span>{children}</span>,
          pre: ({ node, children }) => {
            const code = node.children[0]
            if (code?.properties?.className?.includes('language-arve-demo')) {
              return <div className="handbook-exercise"><GuidanceDemo kind={code.children[0].value.trim()} /></div>
            }
            return <pre>{children}</pre>
          },
          table: ({ children }) => <div className="guide-table"><table>{children}</table></div>,
          h3: ({ children }) => (
            <h3>
              {icon && <HandbookIcon name={icon} />}
              {children}
            </h3>
          ),
          img: ({ src, alt, title }) => {
            const item = page.images?.find((i) => i.href === src)
            return item ? (
              <img
                className="arve-picture"
                src={image ? image(item.path) : './' + item.path}
                alt={alt ?? ''}
                title={title}
              />
            ) : null
          },
          a: ({ href, children }) => (
            <Link page={page} href={href}>
              {followUp ? (
                <>
                  <HandbookIcon entry={topic(href)} />
                  <span>{children}</span>
                  <Arrow />
                </>
              ) : name === 'guide-links' ? (
                <GuideChoice
                  charts={page.chapterRole === 'guide'}
                  sketch={page.presentation?.sketches?.[page.links[href]?.page]}
                >
                  {children}
                </GuideChoice>
              ) : icon ? (
                <>
                  <span>{children}</span>
                  <Arrow />
                </>
              ) : (
                children
              )}
            </Link>
          ),
        }}
      >
        {heading ? body.slice(heading[0].length) : body}
      </Markdown>
      <TextVisual name={section.name} />
    </>
  )
  return heading ? (
    <details>
      <summary>{heading[1]}</summary>
      {content}
    </details>
  ) : (
    content
  )
}

export function ContentSection({ page, section, children, icon, collapsible, followUp }) {
  const { name, anchor, data } = section
  return (
    <section id={name} data-section={name ?? 'intro'} tabIndex={-1}>
      {followUp && <h2>{name === 'next-steps' ? 'Nächste Schritte' : 'Weiterführende Links'}</h2>}
      {anchor && anchor !== name && <span tabIndex={-1} id={anchor} />}
      {data ? (
        <Specimen section={section} />
      ) : (
        <Text page={page} section={section} icon={icon} collapsible={collapsible} followUp={followUp} />
      )}
      {children}
    </section>
  )
}
