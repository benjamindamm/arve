import { useEffect } from 'react'
import { Menu } from '@base-ui/react/menu'
import { Tabs } from '@base-ui/react/tabs'
import { Search } from 'lucide-react'
import { version } from '../package.json'
import { Brand, brand, HeaderMenu } from '../view/Header'
import './home.css'

const workflows = [
  {
    id: 'designs',
    label: 'Aus bestehenden Designs',
    short: 'Designs',
    links: [
      ['Mit Autoren-Skills starten', '/handbuch/autoren-skills'],
      ['Zusammenarbeit', '/handbuch/arbeitsweise'],
    ],
    description:
      'Der Agent analysiert vorhandene Entwürfe und erkennt wiederkehrende Komponenten, Layouts und Muster. Daraus schlägt er eine Gliederung und erste Handbuchseiten vor. Das Team entscheidet, welche Muster als gemeinsame Regeln gelten.',
  },
  {
    id: 'gespraech',
    label: 'Im Gespräch mit dem Agenten',
    short: 'Gespräch',
    links: [
      ['Farbklärung ausprobieren', '/handbuch/interaktion-mit-agenten'],
      ['Redaktion und Seitenstatus', '/handbuch/studio'],
    ],
    description:
      '«Unsere Markenfarbe ist rot. Wie unterscheiden wir primäre Aktionen von Fehlern?», fragt das Team. Der Agent zeigt zwei Farbzuordnungen und fragt nach der gewünschten Bedeutung. Das Team vergleicht, entscheidet oder lässt die Frage offen. Daraus entsteht eine Richtlinie für das Handbuch.',
  },
  {
    id: 'ziele',
    label: 'Von Zielen zum Aufbau',
    short: 'Ziele',
    links: [
      ['Ein eigenes System aufbauen', '/handbuch/eigenes-system'],
      [brand.guide, '/handbuch'],
    ],
    description:
      '«Unsere Formulare sollen auf dem Smartphone leichter zu bedienen sein.» Der Agent schlägt passende Layouts, Komponenten und Bedienmuster vor und zeigt, welche Regeln das Handbuch dafür braucht. Das Team wählt aus, was es weiter ausarbeiten will.',
  },
]

function Workflows() {
  return (
    <section
      tabIndex={-1}
      id="workflows"
      className="shell platform-workflows"
      aria-labelledby="workflows-title"
    >
      <h2 id="workflows-title">Wie das Handbuch entsteht</h2>
      <p className="platform-workflows-intro">
        Ein bestehendes Design, eine mündlich formulierte Regel oder ein Ziel reichen als Ausgangspunkt. Der
        Agent macht daraus einen Vorschlag, den das Team prüft und ins Handbuch übernimmt.
      </p>
      <Tabs.Root defaultValue="designs">
        <Tabs.List activateOnFocus className="platform-workflow-tabs" aria-label="Arbeitsweg wählen">
          {workflows.map(({ id, label, short }) => (
            <Tabs.Tab key={id} value={id}>
              <span>{label}</span>
              <span>{short}</span>
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {workflows.map(({ id, label, description, links }) => (
          <Tabs.Panel key={id} value={id} keepMounted className="platform-workflow-panel">
            <h3>{label}</h3>
            <p>{description}</p>
            <div className="platform-workflow-actions">
              {links.map(([text, href], action) => (
                <a
                  key={href}
                  href={'?path=' + href}
                  className={action === 0 ? 'platform-primary-link' : 'platform-workflow-secondary'}
                >
                  {text}
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </section>
  )
}

export function SearchButton({ onClick }) {
  return (
    <button className="search" onClick={onClick} aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k">
      <Search />
      <span>Suchen</span>
      <kbd>{navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'} K</kbd>
    </button>
  )
}

function HomeHeader({ finding, onSearch }) {
  return (
    <>
      <a className="skip" href="#inhalt">
        Zum Inhalt
      </a>
      <header>
        <div className="shell">
          <Brand />
          <SearchButton onClick={onSearch} />
          <HeaderMenu dialog={finding}>
            <Menu.Item onClick={onSearch}>
              <Search />
              Suchen
            </Menu.Item>
            <Menu.Separator />
            <Menu.LinkItem closeOnClick href="#inhalt">
              Startseite
            </Menu.LinkItem>
            <Menu.LinkItem closeOnClick href="#workflows">
              Zusammenarbeit
            </Menu.LinkItem>
            <Menu.LinkItem closeOnClick href="#mcp">
              Mit KI arbeiten
            </Menu.LinkItem>
            <Menu.LinkItem closeOnClick href="#systeme">
              Design-Systeme
            </Menu.LinkItem>
            <Menu.LinkItem closeOnClick href="?path=/handbuch">
              {brand.guide}
            </Menu.LinkItem>
            {__STUDIO__ && (
              <Menu.LinkItem closeOnClick referrerPolicy="no-referrer" href={__STUDIO__}>
                Handbuch pflegen <span aria-hidden="true">↗</span>
              </Menu.LinkItem>
            )}
            {__STUDIO_SHOWCASE__ && (
              <Menu.LinkItem closeOnClick href="./studio-demo/">Studio ausprobieren</Menu.LinkItem>
            )}
            {__WITH_LEGACY__ && (
              <>
                <Menu.Separator />
                <Menu.LinkItem
                  closeOnClick
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/benjamindamm/arve/blob/main/CHANGELOG.md"
                >
                  {brand.name} {version} <small>Änderungen ↗</small>
                </Menu.LinkItem>
              </>
            )}
          </HeaderMenu>
        </div>
      </header>
    </>
  )
}

export function Home({ systems, notices, loading, pathUrl, finding, onSearch }) {
  const direct = !loading && systems.length === 1 && !notices.length ? systems[0] : null
  useEffect(() => {
    const url = new URL(location.href)
    if (url.searchParams.has('redaktion')) {
      url.searchParams.delete('redaktion')
      history.replaceState(null, '', url)
    }
    // The directory can grow when Composition finishes loading.
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [loading])
  return (
    <div className="platform-page">
      <HomeHeader finding={finding} onSearch={onSearch} />
      <main id="inhalt" tabIndex={-1} className="platform-home">
        <section className="platform-hero" aria-labelledby="arve-title">
          <div className="shell platform-intro">
            <div className="platform-intro-copy">
              <p className="platform-eyebrow">Design-Systeme mit Storybook</p>
              <h1 id="arve-title">UX für Teams und Agenten</h1>
              <p className="platform-lead">
                In {brand.name} findet ihr die passende Komponente, könnt sie direkt ausprobieren und seht,
                welche Regeln in eurem Projekt gelten.
              </p>
              <p className="platform-scope">
                Jedes Design-System hat sein eigenes Handbuch. Wie ihr es aufbaut und Änderungen in Studio
                prüft, zeigt das <a href="?path=/handbuch">{brand.guide}</a>.
              </p>
              <div className="platform-actions">
                <a className="platform-primary-link" href={direct ? pathUrl(direct.items[0]) : '#systeme'}>
                  {direct ? direct.title + ' öffnen' : 'Design-Systeme öffnen'}{' '}
                  <span aria-hidden="true">{direct ? '→' : '↓'}</span>
                </a>
                <a className="platform-text-link" href="#workflows">
                  Arbeitswege entdecken <span aria-hidden="true">↓</span>
                </a>
                {__STUDIO__ && (
                  <a className="platform-text-link" referrerPolicy="no-referrer" href={__STUDIO__}>
                    Handbuch pflegen <span aria-hidden="true">→</span>
                  </a>
                )}
                {__STUDIO_SHOWCASE__ && (
                  <a className="platform-text-link" href="./studio-demo/">
                    Studio ausprobieren <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </div>
            <figure className="platform-map">
              <figcaption>Ein gemeinsamer Zugang zu euren Design-Systemen</figcaption>
              <div className="platform-map-sources">
                <div>
                  <strong>Designwissen</strong>
                  <span>Regeln und Beispiele</span>
                </div>
                <span className="platform-map-plus" aria-hidden="true">
                  +
                </span>
                <div>
                  <strong>
                    <a href="?path=/handbuch/ui-contracts">UI Contracts</a>
                  </strong>
                  <span>Optionale Erweiterung</span>
                </div>
              </div>
              <div className="platform-map-connector" aria-hidden="true">
                ↓
              </div>
              <div className="platform-map-center">
                <div className="platform-map-brand">
                  {brand.logo && <img src={brand.logo} alt={brand.showName ? '' : brand.name} />}
                  {brand.showName && <strong>{brand.name}</strong>}
                </div>
                <span>Mehrere Systeme. Eigene Handbücher.</span>
              </div>
              <div className="platform-map-branches" aria-hidden="true">
                <span>↓</span>
                <span>↓</span>
              </div>
              <div className="platform-map-readers">
                <div>
                  <strong>Teams</strong>
                  <span>Im Portal nachschlagen</span>
                </div>
                <div>
                  <strong>KI-Agenten</strong>
                  <span>{__WITH_LEGACY__ ? 'Über MCP abrufen' : 'Markdown lesen'}</span>
                </div>
              </div>
            </figure>
          </div>
        </section>

        <Workflows />

        <section tabIndex={-1} id="mcp" className="platform-mcp" aria-labelledby="mcp-title">
          <div className="shell platform-mcp-grid">
            <div className="platform-mcp-copy">
              <p className="platform-eyebrow">Mit KI arbeiten</p>
              <h2 id="mcp-title">Der Agent kennt die Regeln</h2>
              <p>
                Der Agent liest die Markdown-Dateien eures Design-Systems im Projekt. Er prüft, welche
                Komponenten es gibt und welche UX-Regeln für den Auftrag gelten.
              </p>
              <dl className="platform-responsibilities">
                <div>
                  <dt>Das Handbuch liefert Wissen.</dt>
                  <dd>Direkt aus eurem Design-System.</dd>
                </div>
                <div>
                  <dt>Der Skill führt die Arbeit.</dt>
                  <dd>Auswählen, umsetzen und prüfen.</dd>
                </div>
                <div>
                  <dt>Das Team entscheidet.</dt>
                  <dd>Über offene Fragen, Änderungen und Freigaben.</dd>
                </div>
              </dl>
              {__WITH_LEGACY__ ? (
                <>
                  <p>Auch diese statische Website lässt sich über das lokale MCP-Paket verbinden.</p>
                  <p>
                    <a className="platform-text-link" href="./handbuch/statischer-mcp/">
                      MCP für statische Websites einrichten <span aria-hidden="true">→</span>
                    </a>
                  </p>
                </>
              ) : (
                <a className="platform-text-link" href="?path=/handbuch/agenten">
                  Mit Agenten arbeiten <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
            <figure className="platform-agent-example">
              <figcaption>
                So kommt Wissen in den Auftrag <span>Beispiel</span>
              </figcaption>
              <div className="platform-agent-request">
                <span>Ihr beauftragt den Agenten</span>
                <blockquote>„Baue einen Button zum Speichern ein.“</blockquote>
              </div>
              <div className="platform-agent-context">
                <p>
                  Der Agent ruft aus {brand.name} ab <span aria-hidden="true">↓</span>
                </p>
                <dl>
                  <div>
                    <dt>Einsatzregeln</dt>
                    <dd>Wann der Button passt und wie er beschriftet wird.</dd>
                  </div>
                  <div>
                    <dt>
                      UI Contract <span className="platform-optional">optional</span>
                    </dt>
                    <dd>Schnittstelle, Gestaltung, Verhalten und Barrierefreiheit.</dd>
                  </div>
                  <div>
                    <dt>Plattformstand</dt>
                    <dd>Verfügbare Implementierung, Version und Prüfungen.</dd>
                  </div>
                </dl>
              </div>
              <div className="platform-agent-result">
                <span aria-hidden="true">↳</span>
                <p>Mit diesen Vorgaben setzt der Agent den Auftrag in eurem Projekt um.</p>
              </div>
            </figure>
          </div>
        </section>

        <section
          tabIndex={-1}
          id="systeme"
          className="shell platform-directory"
          aria-labelledby="systeme-title"
        >
          <div className="platform-directory-intro">
            <p className="platform-eyebrow">Einsteigen</p>
            <h2 id="systeme-title">
              Eure Systeme.
              <br />
              Ein gemeinsamer Ort.
            </h2>
            <p>
              {brand.name} gibt die Struktur vor. Ihr pflegt darin für jedes Design-System eigene Grundlagen,
              Komponenten, Layouts und UX-Patterns. So können mehrere Systeme nebeneinander bestehen und sich
              unabhängig weiterentwickeln.
            </p>
          </div>
          <div className="platform-directory-list">
            <p className="platform-eyebrow">Design-System auswählen</p>
            {loading && <p role="status">Design-Systeme werden geladen …</p>}
            {systems.length > 0 && (
              <ul className="platform-systems">
                {systems.map(({ ref, title, items }) => (
                  <li key={ref}>
                    <a href={pathUrl(items[0])}>
                      <span>
                        <strong>{title}</strong>
                        <small>
                          {[
                            [items.filter((item) => !item.story).length, 'Seite', 'Seiten'],
                            [items.filter((item) => item.story).length, 'Story', 'Stories'],
                          ]
                            .filter(([count]) => count)
                            .map(([count, one, many]) => count + ' ' + (count === 1 ? one : many))
                            .join(' · ')}
                        </small>
                      </span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {notices.map(({ ref, problem }) => (
              <p key={ref}>{problem}</p>
            ))}
            {!loading && !systems.length && (
              <a className="platform-text-link" href="?path=/handbuch">
                {brand.guide} öffnen <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </section>
      </main>
      <footer className="shell">
        <span>{brand.name} · Design-Systeme</span>
        {__WITH_LEGACY__ ? <a href="./sitemap/">Sitemap</a> : <a href="?path=/handbuch">{brand.guide}</a>}
        {__STUDIO__ ? (
          <a referrerPolicy="no-referrer" href={__STUDIO__}>
            Handbuch pflegen
          </a>
        ) : (
          <span>Veröffentlichtes Handbuch</span>
        )}
      </footer>
    </div>
  )
}
