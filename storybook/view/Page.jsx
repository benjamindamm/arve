import { useEffect, useRef } from 'react'
import Markdown from 'react-markdown'
import { CatalogueMiniature } from '@arve/docs/component-catalogue-miniature'
import { HandbookContext, useHandbook } from './Context'
import { Link, sectionTarget, StoryLink } from './Links'
import { Cards, Specimen, TextVisual } from './Specimens'
import './page.css'

function Directory({ parent, cards }) {
  const { nav, categories } = useHandbook()
  const children = nav.filter((p) => p.parent === parent.id && !cards.some((c) => c.data.pageSlug === p.id))
  if (!children.length) return null
  const catalogue = parent.chapterRole === 'component' && categories.length
  return (
    catalogue
      ? [...categories, ...(children.some((c) => !c.catalogue) ? [{ title: 'Weitere Komponenten' }] : [])]
      : [{ title: parent.role === 'home' ? 'Alle Kapitel' : 'In diesem Kapitel' }]
  ).map((group) => {
    const entries = children.filter((p) => !catalogue || p.catalogue?.category === group.key)
    if (!entries.length) return null
    return (
      <section key={group.title}>
        <h2>{group.title}</h2>
        {group.hint && <p>{group.hint}</p>}
        <div className="directory">
          {entries.map((p) => (
            <StoryLink key={p.id} id={p.docsId}>
              {p.catalogue && <CatalogueMiniature shape={p.catalogue.shape} slug={p.component} />}
              <strong>{p.title}</strong>
              <span>{p.catalogue?.description ?? p.summary}</span>
            </StoryLink>
          ))}
        </div>
      </section>
    )
  })
}

function Jumps({ page, sections }) {
  const outline = useRef(null)
  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 600px)')
    const sync = () => {
      outline.current.open = !narrow.matches
    }
    sync()
    narrow.addEventListener('change', sync)
    return () => narrow.removeEventListener('change', sync)
  }, [])
  return (
    <details className="jump-list" ref={outline}>
      <summary>Auf dieser Seite</summary>
      <nav className="jumps" aria-label="Auf dieser Komponentenseite">
        {sections
          .filter((s) => s.text?.startsWith('## '))
          .map((s) => (
            <Link key={s.name} page={page} href={'#' + s.name}>
              {s.text.split('\n')[0].slice(3)}
            </Link>
          ))}
        <Link page={page} href="#weiterarbeiten">
          Weiterarbeiten
        </Link>
        <Link page={page} href="#nachweise">
          Nachweise
        </Link>
      </nav>
    </details>
  )
}

function NextSteps({ page }) {
  const { pages, url } = useHandbook()
  const fig = page.evidence?.files[page.component + '.fig']
  const task = pages.get(page.task.page)
  return (
    <section id="weiterarbeiten" tabIndex={-1}>
      <h2>Weiterarbeiten</h2>
      <ul>
        {fig && (
          <li>
            <a href={(url || '.') + '/' + fig} download={page.component + '.fig'}>
              Quellenentwurf herunterladen · FIG
            </a>
            <p>Prüfe den Entwurf im Designwerkzeug. Die Datei ist keine freigegebene Figma-Bibliothek.</p>
          </li>
        )}
        {task && (
          <li>
            <StoryLink id={task.docsId}>{page.task.label}</StoryLink>
          </li>
        )}
        <li>
          <Link page={page} href="#plattformstand">
            Stand der Implementierung prüfen
          </Link>
        </li>
      </ul>
    </section>
  )
}

function Evidence({ page }) {
  const { url, title } = useHandbook()
  const { evidence, implementations, sources } = page
  const contract = evidence && page.contract
  const files = evidence?.files
  return (
    <footer className="references" id="nachweise" tabIndex={-1}>
      <h2>{contract ? 'Referenz und Nachweise' : 'Quelle und Stand'}</h2>
      {sources?.length > 0 && (
        <ul>
          {sources.map((link) => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      {contract && (
        <details id="contract">
          <summary>Technischer Contract · {contract.component}</summary>
          <p>
            {contract.library} · {evidence.status} · Revision <code>{contract.revision}</code>
          </p>
          <ul>
            {Object.entries(files).map(([name, file]) => (
              <li key={name}>
                <a href={(url || '.') + '/' + file} download={name.split('/').at(-1)}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <img
            id="design-vorschau"
            src={(url || '.') + '/' + files['preview.png']}
            loading="lazy"
            alt={'Statische Designvorschau für ' + page.title}
          />
          <h3>Herkunft und Lizenzen im Contract-Paket</h3>
          <ul>
            {Object.entries(evidence.licenses).map(([name, file]) => (
              <li key={name}>
                <a href={(url || '.') + '/' + file} download={name.split('/').at(-1)}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
      {contract && (
        <details id="plattformstand">
          <summary>Plattformen und Implementierungen</summary>
          {!implementations && <p>Keine Implementierung veröffentlicht.</p>}
          {implementations?.map((i) => (
            <div key={i.name}>
              <h3>
                {i.name} · {i.platform} · {i.releaseStatus}
              </h3>
              <p>
                {i.packageName} · {i.contexts.join(', ')}
              </p>
              <p>{i.verification.scope}</p>
              <p>
                <code>{i.verification.evidence}</code>
              </p>
              {i.contract.revision !== contract.revision && (
                <p>Der geprüfte Contract weicht vom aktuellen Seitenstand ab.</p>
              )}
              <p>
                Geprüfte Revision <code>{i.contract.revision}</code>
              </p>
            </div>
          ))}
        </details>
      )}
      <p>
        {title || page.systemId} ·{' '}
        {page.presentation ? page.presentation.key + ' ' + page.presentation.version : 'Referenzhandbuch'}
      </p>
    </footer>
  )
}

function Text({ page, section }) {
  const { image } = useHandbook()
  const { name = '', text } = section
  const detail =
    name.endsWith('-evidence') || (/^dv-(archetype|conflict|form)-/.test(name) && name !== 'dv-form-choice')
  const heading = detail && text.match(/^## (.+)\n+/)
  // The palette component already includes the codes as accessible text.
  const body = name.startsWith('dv-palette-') ? text.replace(/^Grundpalette: .+$/gm, '') : text
  const content = (
    <>
      <Markdown
        components={{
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
              {children}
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

function Observation({ section: { name, data, anchor } }) {
  return (
    <details id={name}>
      <summary id={anchor}>
        {name} · {data.title}
      </summary>
      <p>{data.summary}</p>
      <ol>
        {data.steps.map((s, i) => (
          <li key={i}>
            <strong>{s.title}</strong> {s.description} {s.next}
          </li>
        ))}
      </ol>
      <p>{data.caption.split(' · ')[1]}</p>
      <small>{data.source}</small>
    </details>
  )
}

function Observations({ items }) {
  const groups = Object.groupBy(items, (s) => s.data.caption.split(' · ')[0].replace(/^Kategorie: /, ''))
  return (
    <section>
      <h2>Beobachtete Abläufe</h2>
      <p>
        Diese Beobachtungen sind Anregungen für wiederkehrende Aufgaben. Die fachliche Freigabe steht aus.
      </p>
      {Object.entries(groups).map(([title, entries]) => (
        <section key={title}>
          <h3>{title}</h3>
          {entries.map((s) => (
            <Observation key={s.name} section={s} />
          ))}
        </section>
      ))}
    </section>
  )
}

export function Handbook({ data, model, ...options }) {
  const pages = new Map(model.nav.map((p) => [p.id, p]))
  return (
    <HandbookContext.Provider value={{ ...model, ...options, pages }}>
      <Page data={data} />
    </HandbookContext.Provider>
  )
}
function Page({ data: page }) {
  const { pages, guidance } = useHandbook()
  const parent = pages.get(page.parent)
  const cards = page.sections.filter((s) => s.data?.type === 'presentationCard')
  const studies = page.sections.filter((s) => s.data?.type === 'study')
  const observations = page.sections.filter((s) => /^UX-\d+$/.test(s.name))
  const main = page.sections.filter(
    (s) => !cards.includes(s) && !studies.includes(s) && !observations.includes(s),
  )
  const componentCatalogue = page.chapterRole === 'component'
  useEffect(() => {
    document.documentElement.lang = 'de'
    const anchor = sectionTarget(page.docsId)
    if (!anchor) return
    const target = document.getElementById(anchor)
    if (!target) return
    const details = target.closest('details') ?? target.querySelector(':scope > details')
    if (details) details.open = true
    const tick = requestAnimationFrame(() => {
      target.scrollIntoView()
      target.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(tick)
  }, [page])
  return (
    <article className="sb-unstyled article handbook" lang="de" data-page={page.id}>
      {parent && (
        <nav aria-label="Übergeordnete Seite">
          <StoryLink id={parent.docsId}>{parent.title}</StoryLink>
        </nav>
      )}
      <h1>{page.title}</h1>
      {page.role !== 'home' && <p className="lead">{page.summary}</p>}
      {page.component && <Jumps page={page} sections={main} />}
      {main.map((section, i) => {
        const { name, anchor, data } = section
        const content = data ? <Specimen section={section} /> : <Text page={page} section={section} />
        return (
          <section key={name ?? i} id={name} data-section={name ?? 'intro'} tabIndex={-1}>
            {anchor && <span tabIndex={-1} id={anchor} />}
            {content}
            {i === 0 && cards.length > 0 && (
              <Cards cards={cards} previews={page.chapterRole === 'foundation'} />
            )}
            {i === 0 && componentCatalogue && <Directory parent={page} cards={cards} />}
          </section>
        )
      })}
      {studies.length > 0 && (
        <details>
          <summary>Ausführliche Studien</summary>
          {studies.map((s) => (
            <section id={s.name} key={s.name}>
              <span id={s.anchor} />
              <Specimen section={s} />
            </section>
          ))}
        </details>
      )}
      {observations.length > 0 && <Observations items={observations} />}
      {!componentCatalogue && <Directory parent={page} cards={cards} />}
      {page.role === 'home' && guidance?.length > 0 && (
        <aside className="global-links">
          <h2>Weitere Leitfäden im Arve-Handbuch</h2>
          <ul>
            {guidance.map((g) => (
              <li key={g.id}>
                <a href={g.url} target="_blank" rel="noopener noreferrer">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}
      {page.task && <NextSteps page={page} />}
      <Evidence page={page} />
    </article>
  )
}
