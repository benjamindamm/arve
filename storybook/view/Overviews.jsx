import { Arrow, HandbookIcon } from './HandbookIcon'
import { Link, StoryLink } from './Links'
import { useHandbook } from './Context'
import { ContentSection } from './Section'
import { Cards } from './Specimens'
import { homeSlots, homeTasks, homeReferences } from '../scripts/overview-templates.mjs'

// Keep the chapter list independent of introductory text and curated shortcuts.
export function Directory({ entries, title = 'In diesem Kapitel', topics = false }) {
  if (!entries.length) return null
  return (
    <section className={topics ? 'home-topics' : 'chapter-pages'}>
      <h2 id={topics ? 'arve:topics' : undefined}>{title}</h2>
      <ul className="directory">
        {entries.map((entry) => (
          <li key={entry.id}>
            <StoryLink id={entry.docsId}>
              {topics && <HandbookIcon entry={entry} />}
              <span>
                <strong>{entry.title}</strong>
                {!topics && entry.summary && <small>{entry.summary}</small>}
              </span>
              <Arrow />
            </StoryLink>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function SystemHome({ page, main, cards, entries }) {
  const { guidance } = useHandbook()
  const intro = main.filter((s) => !s.name || s.name === 'purpose')
  const notes = main.filter((s) => !intro.includes(s) && !homeSlots.includes(s.name))
  const byName = new Map(main.map((s) => [s.name, s]))
  const firstNote = notes.find((s) => s.text?.startsWith('## '))
  const showTopics =
    entries.length > 0 &&
    (byName.has('home-tasks') || homeTasks.some((slot) => byName.has(slot)) || firstNote)
  const render = (section) => <ContentSection key={section.name ?? 'intro'} page={page} section={section} />
  function group(name, keys, heading) {
    const title = byName.get(name)
    const items = keys.map((key) => byName.get(key)).filter(Boolean)
    if (!items.length) return title ? render(title) : null
    return (
      <div className={name}>
        {title ? render(title) : <h2>{heading}</h2>}
        <div className="home-columns">
          {items.map((item) => (
            <ContentSection key={item.name} page={page} section={item} icon={item.name.slice(5)} />
          ))}
        </div>
      </div>
    )
  }
  return (
    <>
      <div className="home-intro">
        {!intro.length && page.summary && <p>{page.summary}</p>}
        {intro.map(render)}
        {(showTopics || firstNote) && (
          <div className="home-shortcuts">
            {showTopics && (
              <Link page={page} href="#arve:topics">
                Alle Themen <span aria-hidden="true">↓</span>
              </Link>
            )}
            {firstNote && (
              <Link page={page} href={'#' + firstNote.name}>
                {firstNote.text.split('\n')[0].slice(3)} <span aria-hidden="true">↓</span>
              </Link>
            )}
          </div>
        )}
      </div>
      {group('home-tasks', homeTasks, 'Womit möchtest du beginnen?')}
      {group('home-references', homeReferences, 'Weiter nachschlagen')}
      {byName.has('home-example') && (
        <ContentSection page={page} section={byName.get('home-example')} icon="example" />
      )}
      {cards.length > 0 && <Cards cards={cards} />}
      {notes.map(render)}
      <Directory entries={entries} title="Alle Themen" topics />
      {guidance?.length > 0 && (
        <aside className="global-links">
          <h2>Arbeitshilfen aus Arve</h2>
          <ul className="directory">
            {guidance.map((g) => (
              <li key={g.id}>
                <a href={g.url} target="_blank" rel="noopener noreferrer">
                  <HandbookIcon name="chapter" />
                  <span>{g.title}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </>
  )
}

export function GuideOverview({ page, main, cards, entries }) {
  const intro = main.filter((s) => !s.name || s.name === 'purpose')
  const choices = main.filter((s) => s.name === 'guide-links' || s.name?.startsWith('guide-sketch-'))
  const body = main.filter((s) => !intro.includes(s) && !choices.includes(s))
  // Only explicit decision lists and sketches replace an automatic child link.
  // A mention in running text must not make a page disappear from the directory.
  const linked = new Set(cards.map((c) => c.data.pageSlug))
  for (const [href, target] of Object.entries(page.links)) {
    if (choices.some((s) => s.text?.includes('](' + href + ')'))) linked.add(target.page)
  }
  const render = (section) => <ContentSection key={section.name ?? 'intro'} page={page} section={section} />
  return (
    <>
      {intro.map(render)}
      {choices.map(render)}
      {cards.length > 0 && <Cards cards={cards} />}
      <Directory entries={entries.filter((p) => !linked.has(p.id))} />
      {body.map(render)}
    </>
  )
}
