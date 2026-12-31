import { PaletteContrast } from "./PaletteContrast"
import { useEffect, useRef } from 'react'
import { ColorText } from '@arve/docs/color-value'
import { ContentSection } from './Section'
import { Directory, GuideOverview, SystemHome } from './Overviews'
import { ComponentCatalogue, PatternCatalogue } from './Catalogues'
import { followUpSlots, overviewRole, overviewTemplates, templateId } from '../scripts/overview-templates.mjs'
import {
  foundationBindingIssue,
  foundationCards,
  isFoundationOverview,
} from '../scripts/foundation-overview.mjs'
import { HandbookContext, useHandbook } from './Context'
import { focusSection, Link, sectionTarget, StoryLink } from './Links'
import { Cards, Specimen } from './Specimens'
import './reading.css'
import './page.css'
import './overviews.css'
import './native-select.css'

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
              Quellenentwurf herunterladen (FIG)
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

function Ancestors({ parent }) {
  const { pages } = useHandbook()
  const trail = []
  for (let page = parent; page; page = pages.get(page.parent)) trail.unshift(page)
  return (
    <nav className="handbook-trail" aria-label="Übergeordnete Seite">
      {trail.map((item, i) => (
        <StoryLink key={item.id} id={item.docsId}>
          {i > 0 && <span aria-hidden="true">›</span>}
          {item.title}
        </StoryLink>
      ))}
    </nav>
  )
}

function Evidence({ page, notes = [], labelled = false }) {
  const { url, title } = useHandbook()
  const { evidence, implementations, sources } = page
  const contract = evidence && page.contract
  const files = evidence?.files
  return (
    <footer className="references" id="nachweise" tabIndex={-1}>
      {!labelled && <h2>{contract ? 'Referenz und Nachweise' : 'Quelle und Stand'}</h2>}
      {notes.map((section) => <ContentSection key={section.name} page={page} section={section} />)}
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
          <summary>Technischer Contract: {contract.component}</summary>
          <p>
            {contract.library}: {evidence.status}, Revision <code>{contract.revision}</code>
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
                {i.name}: {i.platform}: {i.releaseStatus}
              </h3>
              <p>
                {i.packageName}: {i.contexts.join(', ')}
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
        {title || page.systemId},{' '}
        {page.presentation ? page.presentation.key + ' ' + page.presentation.version : 'Referenzhandbuch'}
      </p>
    </footer>
  )
}

export function Handbook({ data, model, ...options }) {
  const pages = new Map(model.nav.map((p) => [p.id, p]))
  return (
    <HandbookContext.Provider value={{ ...model, ...options, pages }}>
      <Page key={data.id} data={data} />
    </HandbookContext.Provider>
  )
}
function FoundationOverview({ page, main, cards, entries }) {
  const intro = main.filter((s) => !s.name || s.name === 'purpose')
  const body = main.filter((s) => !intro.includes(s))
  const order = ['scope', 'overview-task', 'overview-example']
  const section = (s) => <ContentSection key={s.name ?? 'intro'} page={page} section={s} />
  return (
    <>
      {intro.map(section)}
      <Cards cards={foundationCards(cards, page, entries)} previews />
      {order
        .map((name) => body.find((s) => s.name === name))
        .filter(Boolean)
        .map(section)}
      {body.filter((s) => !order.includes(s.name)).map(section)}
    </>
  )
}

function Page({ data: page }) {
  const { pages, nav } = useHandbook()
  const parent = pages.get(page.parent)
  const entries = nav.filter((p) => p.parent === page.id)
  const kind = overviewRole(page)
  const cards = page.sections.filter((s) => s.data?.type === 'presentationCard')
  const studies = page.sections.filter((s) => s.data?.type === 'study')
  const observations = page.sections.filter((s) => kind === 'pattern' && s.data?.type === 'workflowStudy')
  const followUps = kind ? followUpSlots.map(name => page.sections.find(s => s.name === name)).filter(Boolean) : []
  const main = page.sections.filter(
    (s) => !cards.includes(s) && !studies.includes(s) && !observations.includes(s) && !followUps.includes(s),
  )
  const foundations =
    isFoundationOverview(page) && (page.presentation == null || !foundationBindingIssue(page))
  const colorPage = page.presentation?.key === 'arve.color-page'
  if (colorPage) main.sort((a, b) => Number(b.name === 'color-roles') - Number(a.name === 'color-roles'))
  const catalogue = kind === 'component' || kind === 'pattern'
  const notes = catalogue ? main.filter((s) =>
    ['catalog-sources', 'registry-notes', 'complete-catalogue-scope'].includes(s.name)) : []
  const props = { page, main: main.filter((s) => !notes.includes(s)), cards, entries }
  function content() {
    if (foundations) return <FoundationOverview {...props} />
    if (kind === 'home') return <SystemHome {...props} />
    if (kind === 'layout' || kind === 'guide') return <GuideOverview {...props} />
    if (kind === 'component') return <ComponentCatalogue {...props} />
    if (kind === 'pattern') return <PatternCatalogue {...props} observations={observations} />
    return (
      <>
        {!main.length && cards.length > 0 && <Cards cards={cards} />}
        {main.map((section, i) => (
          <ContentSection key={section.name ?? i} page={page} section={section}>
            {i === 0 && cards.length > 0 && <Cards cards={cards} />}
            {colorPage && section.name === "palette-contrast" && <PaletteContrast sections={main} slot={i} />}
          </ContentSection>
        ))}
      </>
    )
  }
  useEffect(() => {
    document.documentElement.lang = 'de'
    const anchor = sectionTarget(page.docsId)
    if (!anchor) return
    const target = document.getElementById(anchor)
    if (!target) return
    return focusSection(target)
  }, [page])
  return (
    <article
      className="sb-unstyled article handbook"
      lang="de"
      data-page={page.id}
      data-overview={kind}
      data-template={colorPage ? templateId(page.presentation) : kind && templateId(overviewTemplates[kind])}
    >
      {parent && <Ancestors parent={parent} />}
      {kind === 'home' && <p className="home-eyebrow">Designsystem</p>}
      <h1>{page.title}</h1>
      {kind !== 'home' && !(kind === 'pattern' && page.patternIndex?.records.length) &&
        !(kind === 'component' && notes.length && entries.length) &&
        page.summary &&
        !main.some((s) => s.name === 'catalog-intro' && s.text?.includes(page.summary)) && (
          <p className="lead"><ColorText text={page.summary}/></p>
        )}
      {page.component && <Jumps page={page} sections={main} />}
      {content()}
      {page.role === 'chapter' &&
        !foundations &&
        !entries.length &&
        !cards.length &&
        !observations.length && (
          <p className="chapter-empty">Zu diesem Kapitel gibt es noch keine Unterseiten.</p>
        )}
      {studies.length > 0 && (
        <details>
          <summary>{studies.length === 1 ? 'Studie: ' + studies[0].data.title : 'Ausführliche Studien'}</summary>
          {studies.map((s) => (
            <section id={s.name} key={s.name}>
              <span id={s.anchor} />
              <Specimen section={s} />
            </section>
          ))}
        </details>
      )}
      {kind === 'foundation' && (
        <Directory entries={entries.filter((p) => p.navigation !== 'contextual' && !cards.some((c) => c.data.pageSlug === p.id))} />
      )}
      {followUps.length > 0 && (
        <div className="overview-followups">
          {followUps.map(section => <ContentSection key={section.name} page={page} section={section} followUp />)}
        </div>
      )}
      {page.task && <NextSteps page={page} />}
      {catalogue ? (
        <details>
          <summary>Quelle und Stand</summary>
          <Evidence page={page} notes={notes} labelled />
        </details>
      ) : foundations && page.presentation?.order === 'navigation' ? (
        <details><summary>Quelle und Stand</summary><Evidence page={page} /></details>
      ) : <Evidence page={page} />}
    </article>
  )
}
