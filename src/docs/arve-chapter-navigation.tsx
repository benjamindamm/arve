import Link from 'next/link'
import { guidanceChapters } from './global-guidance'

type Chapter = { slug: string; title: string }
type Target = { path: string; label: string }
const target = (path: string, label: string): Target => ({
  path: '/handbuch' + (path.startsWith('#') ? path : path ? '/' + path : ''),
  label,
})

export function handbookGroups(chapters: Chapter[]) {
  function page(slug: string) {
    const chapter = chapters.find((c) => c.slug === slug)
    if (!chapter) throw Error('Unbekanntes Handbuchkapitel ' + slug)
    return target(slug, chapter.title)
  }
  return [
    {
      title: 'Arve kennenlernen',
      items: [page(''), page('arbeitsweise'), target('#erster-durchlauf', 'Erster Durchlauf')],
    },
    {
      title: 'Design-System aufbauen',
      items: [
        page('eigenes-system'),
        target('eigenes-system#seitenstruktur', 'Seitenstruktur'),
        page('autoren-skills'),
      ],
    },
    {
      title: 'Redaktion',
      items: [
        page('redaktion'),
        page('aenderungen-pruefen'),
        page('rechte-und-freigabe'),
        target('rechte-und-freigabe#versionen', 'Versionsgeschichte'),
      ],
    },
    {
      title: 'Mit Agenten arbeiten',
      items: [
        page('agenten'),
        page('interaktion-mit-agenten'),
        target('aenderungen-pruefen#rueckmeldung', 'Korrektur anfordern'),
      ],
    },
    {
      title: 'Integration',
      items: [
        page('ui-contracts'),
        page('statischer-mcp'),
        target('eigenes-system#datenuebertragung', 'Datenübertragung'),
      ],
    },
    {
      title: 'Gestaltungswissen',
      items: [
        target('wissen', 'Alle Leitfäden'),
        ...guidanceChapters.map((c) => target('wissen/' + c.key, c.title)),
      ],
    },
  ]
}
export function ArveChapterNavigation({
  chapters,
  current,
  currentTitle,
}: {
  currentTitle?: string
  chapters: Chapter[]
  current: string
}) {
  const links = handbookGroups(chapters).map((group) => (
    <div key={group.title}>
      <strong>{group.title}</strong>
      {group.items.map(({ path, label }) => (
        <Link key={path} href={path} aria-current={path === target(current, '').path ? 'page' : undefined}>
          {label}
        </Link>
      ))}
    </div>
  ))
  return (
    <aside className="arve-chapter-navigation">
      <p>Arve-Handbuch</p>
      <nav className="arve-chapters-wide" aria-label="Arve-Handbuch">
        {links}
      </nav>
      <details className="arve-chapters-compact">
        <summary>
          Kapitel · {currentTitle ?? chapters.find((c) => c.slug === current)?.title ?? 'Gestaltungswissen'}
        </summary>
        <nav aria-label="Kapitel wählen">{links}</nav>
      </details>
    </aside>
  )
}
