import Markdown from 'react-markdown'
import { useHandbook } from './Context'
import { Link } from './Links'
import { Arrow, HandbookIcon } from './HandbookIcon'
import { Specimen, TextVisual } from './Specimens'

function GuideChoice({ children }) {
  const parts = typeof children === 'string' ? children.split(' · ') : []
  if (parts.length !== 2)
    return (
      <>
        <span>{children}</span>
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

function Text({ page, section, icon, collapsible }) {
  const { image } = useHandbook()
  const { name = '', text } = section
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
        components={{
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
              {name === 'guide-links' ? (
                <GuideChoice>{children}</GuideChoice>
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

export function ContentSection({ page, section, children, icon, collapsible }) {
  const { name, anchor, data } = section
  return (
    <section id={name} data-section={name ?? 'intro'} tabIndex={-1}>
      {anchor && <span tabIndex={-1} id={anchor} />}
      {data ? (
        <Specimen section={section} />
      ) : (
        <Text page={page} section={section} icon={icon} collapsible={collapsible} />
      )}
      {children}
    </section>
  )
}
