import { useEffect, useRef, useState } from 'react'
import { CatalogueMiniature } from '@arve/docs/component-catalogue-miniature'
import { searchComponents } from '../scripts/component-search.mjs'
import { searchPatterns } from '../scripts/pattern-index.mjs'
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
  const [facets, setFacets] = useState(resume?.facets ?? {})
  const field = useRef(null)
  const root = useRef(null)
  const active = Boolean(query.trim())
  function reset() {
    search('')
    setFacets({})
  }
  function remember(event) {
    const link = event.target.closest('a[data-result]')
    if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    returning.set(nav, { page: page.id, query, facets, target: link.dataset.result })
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
    function reveal(event) {
      const key = event.target.closest('[data-section]')?.dataset.section
      const record = page.patternIndex?.records.find((r) => r.key === key)
      reset()
      if (record) setFacets({ category: [record.category] })
    }
    el.addEventListener('arve-reveal', reveal)
    return () => el.removeEventListener('arve-reveal', reveal)
  }, [nav, page.id])
  return { root, field, query, facets, setFacets, search, active, remember, reset }
}

function CatalogueSearch({ filter, label, placeholder }) {
  const { field, query } = filter
  return (
    <label>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <input
        type="search"
        ref={field}
        aria-label={label}
        placeholder={placeholder}
        value={query}
        onChange={(e) => filter.search(e.target.value)}
      />
    </label>
  )
}

function Topics({ groups, choose, root }) {
  return (
    <div className="pattern-topics">
      {groups.map((group) => (
        <button
          type="button"
          key={group.key}
          onClick={() => {
            choose(group.key)
            const el = root.current
            requestAnimationFrame(() => {
              if (!el.isConnected) return
              el.scrollIntoView({ block: 'start' })
              el.querySelector('[role=status]')?.focus({ preventScroll: true })
            })
          }}
        >
          <span>
            <strong>{group.title}</strong>
            {group.hint && <small>{group.hint}</small>}
          </span>
          <span>{group.items.length}</span>
          <Arrow />
        </button>
      ))}
    </div>
  )
}

function sections(page, items) {
  return items.map((s) => <ContentSection key={s.name ?? 'intro'} page={page} section={s} />)
}

function ComponentList({ entries, found = entries }) {
  // Studio verifies every destination even when the user has narrowed the list.
  const visible = new Set(found)
  const items = [...found, ...entries.filter((entry) => !visible.has(entry))]
  return (
    <ul className="component-entries directory" hidden={!found.length}>
      {items.map((entry) => (
        <li key={entry.id} hidden={!visible.has(entry)}>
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
  const found = searchComponents(entries, filter.query, page.searchMetadata?.componentNames)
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
          className="catalogue pattern-browser"
          ref={filter.root}
          onClickCapture={filter.remember}
        >
          {entries.length > 1 && (
            <div className="pattern-tools">
              <CatalogueSearch
                filter={filter}
                label="Komponenten suchen"
                placeholder="Komponente oder Aufgabe"
              />
            </div>
          )}
          {filter.active && (
            <div className="catalogue-results">
              <p role="status" tabIndex={-1}>
                {found.length ? found.length + ' Treffer' : 'Keine Treffer.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  filter.reset()
                  filter.field.current.focus()
                }}
              >
                Zurücksetzen
              </button>
            </div>
          )}
          {filter.active || (groups.length === 1 && groups[0].key === '@other') ? (
            <ComponentList entries={entries} found={found} />
          ) : (
            groups.map((group) => (
              <section className="component-group" key={group.key}>
                <h2>
                  {group.title} <small>{group.items.length}</small>
                </h2>
                <ComponentList entries={group.items} />
              </section>
            ))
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
          <small>Beobachtung: {name}</small>
        </span>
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

const dimensions = { category: 'Aufgabe', situation: 'Situation', context: 'Kontext' }

export function PatternCatalogue({ page, main, observations }) {
  const filter = useCatalogue(page)
  const { query, facets, setFacets, field } = filter
  const { pages } = useHandbook()
  const [expanded, expand] = useState(false)
  const { categories, records } = page.patternIndex
  if (!records.length) return sections(page, main)
  const searchable = records.length > 1
  const selected = Object.entries(facets).flatMap(([key, values]) => values.map((value) => ({ key, value })))
  const active = !!(query.trim() || selected.length)
  const groups = Object.groupBy(records, (r) => r.category)
  const order = [...new Set([...Object.keys(categories), ...Object.keys(groups)])].filter(
    (key) => groups[key],
  )
  const found = active
    ? searchPatterns(records, query, facets).map((hit) => hit.record)
    : searchable
      ? []
      : records
  const visible = new Set(found)
  const other = active && !found.length && selected.length ? searchPatterns(records, query).length : 0
  const studies = new Map(observations.map((s) => [s.name, s]))
  function toggle(key, value) {
    const old = facets[key] ?? []
    setFacets({ ...facets, [key]: old.includes(value) ? old.filter((v) => v !== value) : [...old, value] })
  }
  function reset() {
    filter.reset()
    expand(false)
    field.current.focus()
  }
  return (
    <div className="catalogue pattern-browser" ref={filter.root} onClickCapture={filter.remember}>
      {searchable && (
        <>
          <div
            className="pattern-tools"
            id={main.some((s) => s.name === 'catalog-intro') ? undefined : 'catalog-intro'}
          >
            <CatalogueSearch filter={filter} label="Patterns suchen" placeholder="Aufgabe oder Problem" />
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="pattern-options"
              onClick={() => expand(!expanded)}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M2 7h5m4 0h11M2 17h11m4 0h5" />
                <circle cx="9" cy="7" r="2" />
                <circle cx="15" cy="17" r="2" />
              </svg>
              Filter
            </button>
          </div>
          <div id="pattern-options" hidden={!expanded}>
            {Object.entries(dimensions).map(([key, title]) => {
              const values =
                key === 'category' ? order : [...new Set(records.map((r) => r[key]).filter(Boolean))].sort()
              return (
                values.length > 0 && (
                  <fieldset key={key}>
                    <legend>{title}</legend>
                    {values.map((value) => (
                      <button
                        type="button"
                        key={value}
                        aria-pressed={!!facets[key]?.includes(value)}
                        onClick={() => toggle(key, value)}
                      >
                        {value}
                      </button>
                    ))}
                  </fieldset>
                )
              )
            })}
          </div>
          {!expanded && selected.length > 0 && (
            <div className="pattern-selected">
              {selected.map(({ key, value }) => (
                <button
                  type="button"
                  key={key + value}
                  aria-label={value + ' entfernen'}
                  onClick={() => {
                    toggle(key, value)
                    field.current.focus()
                  }}
                >
                  {value} ×
                </button>
              ))}
            </div>
          )}
          {!active && (
            <Topics
              root={filter.root}
              groups={order.map((key) => ({
                key,
                title: key,
                hint: categories[key] || groups[key][0].title,
                items: groups[key],
              }))}
              choose={(key) => {
                toggle('category', key)
                expand(false)
              }}
            />
          )}
          <div className="catalogue-results" hidden={!active}>
            <p role="status" tabIndex={-1}>
              {found.length ? found.length + ' Treffer' : 'Keine Treffer.'}
            </p>
            <button type="button" onClick={reset}>
              Zurücksetzen
            </button>
          </div>
          {active &&
            !found.length &&
            (other ? (
              <button className="pattern-retry" type="button" onClick={() => setFacets({})}>
                {other} Treffer ohne Filter anzeigen
              </button>
            ) : (
              <p>Versuche einen kürzeren Begriff oder wähle nach dem Zurücksetzen eine Aufgabe.</p>
            ))}
        </>
      )}
      <div className="pattern-hits observations">
        {[...found, ...records.filter((r) => !visible.has(r))].map((r) =>
          r.kind === 'observation' ? (
            <Observation
              key={r.key}
              section={studies.get(r.key)}
              hidden={!visible.has(r)}
              relations={r.relations}
            />
          ) : (
            <div key={r.key} hidden={!visible.has(r)}>
              <StoryLink
                id={pages.get(r.target)?.docsId}
                elementId={r.key}
                fragment={r.section}
                data-section={r.key}
                data-result={r.key}
              >
                <span id={r.anchor}>
                  <strong>{r.title}</strong>
                  <small>{r.summary}</small>
                  <small>{['Leitfaden', r.situation || r.context].filter(Boolean).join(', ')}</small>
                </span>
                <Arrow />
              </StoryLink>
            </div>
          ),
        )}
      </div>
      {sections(page, main)}
    </div>
  )
}
