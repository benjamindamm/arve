import { useEffect, useRef, useState } from 'react'
import { CatalogueMiniature } from '@arve/docs/component-catalogue-miniature'
import { normal, searchTerms, sectionTerms } from '../scripts/search-terms.mjs'
import { useHandbook } from './Context'
import { revealSection, StoryLink } from './Links'
import { Arrow } from './HandbookIcon'
import { ContentSection } from './Section'
import { Cards } from './Specimens'

// A Storybook preview keeps its own navigation model. Never put search text in
// the shared URL or carry it into another system or Studio revision.
const returning = new WeakMap()
function useCatalogue(page) {
  const { nav } = useHandbook()
  const saved = returning.get(nav)
  const resume = saved?.page === page.id ? saved : null
  const [query, search] = useState(resume?.query || '')
  const [category, select] = useState(resume?.category || '')
  const field = useRef(null)
  const root = useRef(null)
  const q = normal(query)
  const terms = searchTerms(q)
  const active = Boolean(query.trim() || category)
  const matches = (...parts) => {
    const text = normal(parts.flat().join(' '))
    return text.includes(q) || (terms.length > 0 && terms.every((term) => text.includes(term)))
  }
  function reset() {
    search('')
    select('')
  }
  function remember(event) {
    const link = event.target.closest('a[data-result]')
    if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    returning.set(nav, { page: page.id, query, category, target: link.dataset.result })
  }
  useEffect(() => {
    const el = root.current
    if (!el) return
    const last = returning.get(nav)
    if (last?.page === page.id) {
      returning.delete(nav)
      const link = [...el.querySelectorAll('a[data-result]')].find((a) => a.dataset.result === last.target)
      if (link) {
        revealSection(link)
        link.focus()
      }
    }
    el.addEventListener('arve-reveal', reset)
    return () => el.removeEventListener('arve-reveal', reset)
  }, [nav, page.id])
  return { root, field, query, category, search, select, active, matches, remember, reset }
}

function Filters({ filter, label, groups, groupLabel }) {
  return (
    <div className="catalogue-filters">
      <label>
        {label}
        <input
          type="search"
          ref={filter.field}
          placeholder="Aufgabe oder Name"
          value={filter.query}
          onChange={(e) => filter.search(e.target.value)}
        />
      </label>
      {groups?.length > 1 && (
        <label>
          {groupLabel}
          <select value={filter.category} onChange={(e) => filter.select(e.target.value)}>
            <option value="">Alle</option>
            {groups.map(({ key, title }) => (
              <option key={key} value={key}>
                {title}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  )
}

function Results({ filter, children, empty }) {
  return (
    <div className="catalogue-results">
      <p role="status">
        {empty ? 'Keine Treffer. Prüfe den Suchbegriff oder setze die Auswahl zurück.' : children}
      </p>
      {filter.active && (
        <button
          type="button"
          onClick={() => {
            filter.reset()
            filter.field.current.focus()
          }}
        >
          Zurücksetzen
        </button>
      )}
    </div>
  )
}

function sections(page, items) {
  return items.map((s) => <ContentSection key={s.name ?? 'intro'} page={page} section={s} />)
}

function ComponentList({ items, found }) {
  return (
    <ul className="component-entries directory">
      {items.map((entry) => (
        <li key={entry.id} hidden={!found.has(entry)}>
          <StoryLink id={entry.docsId} data-result={entry.id}>
            {entry.catalogue && <CatalogueMiniature shape={entry.catalogue.shape} />}
            <span>
              <strong>{entry.title}</strong>
              <small>{entry.catalogue?.description ?? entry.summary}</small>
            </span>
            <Arrow />
          </StoryLink>
        </li>
      ))}
    </ul>
  )
}

export function ComponentCatalogue({ page, main, cards, entries }) {
  const { categories } = useHandbook()
  const filter = useCatalogue(page)
  const intro = main.filter((s) => !s.name || ['purpose', 'catalog-intro'].includes(s.name))
  const other = { title: 'Weitere Komponenten' }
  const groups = [...categories, other]
    .map((group) => ({
      ...group,
      key: group.key ?? '@other',
      items: entries.filter((p) => p.catalogue?.category === group.key),
    }))
    .filter((group) => group.items.length)
  const found = new Set(
    groups.flatMap(({ key, title, hint, items }) =>
      items.filter(
        (p) =>
          (!filter.category || filter.category === key) &&
          filter.matches(
            p.title,
            p.summary,
            p.component,
            p.catalogue?.description,
            p.catalogue?.keywords,
            title,
            hint,
          ),
      ),
    ),
  )
  return (
    <>
      {intro.map((s) => (
        <ContentSection
          page={page}
          key={s.name ?? 'intro'}
          section={s}
          collapsible={entries.length > 1 && s.name === 'catalog-intro'}
        />
      ))}
      {cards.length > 0 && <Cards cards={cards} />}
      {entries.length > 0 && (
        <section
          aria-label="Komponentenkatalog"
          className="catalogue"
          ref={filter.root}
          onClickCapture={filter.remember}
        >
          {entries.length > 1 && (
            <>
              <Filters filter={filter} label="Komponenten suchen" groupLabel="Aufgabe" groups={groups} />
              <Results filter={filter} empty={!found.size}>
                {filter.active && found.size + ' von '}
                {entries.length} Komponenten
              </Results>
            </>
          )}
          {groups.length === 1 ? (
            <ComponentList items={entries} found={found} />
          ) : (
            groups.map(({ key, title, hint, items }, i) => {
              const count = items.filter((p) => found.has(p)).length
              return (
                <details
                  className="catalogue-group"
                  key={key}
                  hidden={!count}
                  open={filter.active || i === 0}
                >
                  <summary>
                    <strong>{title}</strong>
                    {hint && <small>{hint}</small>}
                    <span>{count}</span>
                  </summary>
                  <ComponentList items={items} found={found} />
                </details>
              )
            })
          )}
        </section>
      )}
      {sections(
        page,
        main.filter((s) => !intro.includes(s)),
      )}
    </>
  )
}

function Observation({ section: { name, data, anchor }, hidden, relations }) {
  const { pages } = useHandbook()
  const caption = data.caption?.replace(/^Kategorie: [^·]+(· )?/, '')
  return (
    <details id={name} hidden={hidden} data-section={name}>
      <summary id={anchor}>
        <span>
          {data.title}
          <small>{data.summary}</small>
        </span>
        <small>{name}</small>
      </summary>
      <ol>
        {data.steps.map((s, i) => (
          <li key={i}>
            <strong>{s.title}</strong> {s.description} {s.next}
          </li>
        ))}
      </ol>
      {relations?.map(({ target, section, why }) => {
        const topic = pages.get(target)
        return (
          topic && (
            <p className="related-rule" key={target + '/' + section}>
              <StoryLink id={topic.docsId} fragment={section} data-result={name + '/' + target}>
                {topic.title}
                <Arrow />
              </StoryLink>
              {why}
            </p>
          )
        )
      })}
      {caption && <small>{caption}</small>}
      {data.source && <small className="observation-source">{data.source}</small>}
    </details>
  )
}

export function PatternCatalogue({ page, main, cards, entries, observations }) {
  const filter = useCatalogue(page)
  const { pages } = useHandbook()
  const intro = main.filter((s) => !s.name || ['purpose', 'catalog-intro'].includes(s.name))
  const guides = [
    ...cards.map(({ name, anchor, data }) => ({
      name,
      anchor,
      title: data.title,
      summary: data.summary,
      target: pages.get(data.pageSlug),
    })),
    ...entries
      .filter((p) => !cards.some((c) => c.data.pageSlug === p.id))
      .map((p) => ({
        title: p.title,
        summary: p.summary,
        target: p,
      })),
  ]
  const grouped = Object.groupBy(
    observations,
    (s) => s.data.caption?.match(/^Kategorie: ([^·]+)/)?.[1].trim() || 'Weitere Abläufe',
  )
  const groups = Object.entries(grouped)
  const matches = (item) =>
    filter.matches(item.title, item.summary, item.target?.title, sectionTerms(page.searchMetadata, item.name))
  const found = new Set(
    observations.filter(({ name, data }) =>
      filter.matches(
        name,
        data.title,
        data.summary,
        data.caption,
        data.steps.map((s) => s.title),
        sectionTerms(page.searchMetadata, name),
      ),
    ),
  )
  const count = (filter.category ? (grouped[filter.category] ?? []) : observations).filter((s) =>
    found.has(s),
  ).length
  const guideCount = guides.filter(matches).length
  const searchable = guides.length + observations.length > 1
  const notes = main.filter((s) => !intro.includes(s))
  return (
    <>
      {sections(page, intro)}
      <div className="catalogue" ref={filter.root} onClickCapture={filter.remember}>
        {searchable && (
          <>
            <Filters
              filter={filter}
              label="Patterns suchen"
              groupLabel="Kategorie der Abläufe"
              groups={groups.map(([title]) => ({ key: title, title }))}
            />
            <Results filter={filter} empty={!count && !guideCount}>
              {guides.length > 0 &&
                (filter.active
                  ? `${guideCount} von ${guides.length} Einstiegen`
                  : `${guides.length} Einstiege`)}
              {guides.length > 0 && observations.length > 0 && ' · '}
              {observations.length > 0 &&
                (filter.active
                  ? `${count} von ${observations.length} Abläufen`
                  : `${observations.length} Abläufe`)}
            </Results>
          </>
        )}
        {guides.length > 0 && (
          <section className="pattern-guides" hidden={!guideCount}>
            <h2>Aufgaben und Leitfäden</h2>
            <ul className="directory">
              {guides.map((g) => (
                <li key={g.name ?? g.target.id} hidden={!matches(g)}>
                  <StoryLink
                    id={g.target?.docsId}
                    elementId={g.name}
                    data-section={g.name}
                    data-result={g.name ?? g.target.id}
                  >
                    <span id={g.anchor}>
                      <strong>{g.title}</strong>
                      <small>{g.summary}</small>
                    </span>
                    {g.target && <Arrow />}
                  </StoryLink>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div hidden={filter.active}>
          {sections(
            page,
            notes.filter((s) => s.name === 'pattern-guidance'),
          )}
        </div>
        {observations.length > 0 && (
          <section className="observations" hidden={!count}>
            <h2>Beobachtete Abläufe</h2>
            <p>Öffne eine Gruppe, um die Schritte und die Quelle einer Beobachtung zu prüfen.</p>
            {groups.map(([title, items]) => (
              <details
                className="catalogue-group"
                key={title}
                open={filter.active}
                hidden={(filter.category && filter.category !== title) || !items.some((s) => found.has(s))}
              >
                <summary>
                  <strong>{title}</strong>
                  <span>{items.filter((s) => found.has(s)).length}</span>
                </summary>
                {items.map((s) => (
                  <Observation
                    key={s.name}
                    section={s}
                    hidden={!found.has(s)}
                    relations={page.searchMetadata?.patterns?.find((p) => p.patternId === s.name)?.relations}
                  />
                ))}
              </details>
            ))}
          </section>
        )}
      </div>
      {sections(
        page,
        notes.filter((s) => s.name !== 'pattern-guidance'),
      )}
    </>
  )
}
