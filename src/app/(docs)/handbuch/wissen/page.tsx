import Link from 'next/link'
import { ArveGuideShell } from '../../../../docs/arve-guide'
import { guidanceChapters, guidanceEntries, guidancePath } from '../../../../docs/global-guidance'

export default function Page() {
  return (
    <ArveGuideShell section="wissen">
      <p className="arve-guide-eyebrow">Arbeitshilfen aus Arve</p>
      <h1>Leitfäden für die Arbeit am System</h1>
      <p className="lead">Allgemeine Methoden, die unabhängig vom dokumentierten Design-System gelten.</p>
      {guidanceChapters.map((chapter) => {
        const entries = guidanceEntries(chapter.key)
        if (!entries.length) return null
        return (
          <section key={chapter.key} id={chapter.key}>
            <h2>
              <Link href={guidancePath(chapter)}>{chapter.title}</Link>
            </h2>
            {chapter.summary && <p>{chapter.summary}</p>}
            <ul>
              {entries.map((entry) => (
                <li key={entry.id}>
                  <Link href={guidancePath(entry)}>
                    <strong>{entry.title}</strong>
                  </Link>
                  {entry.summary && <p>{entry.summary}</p>}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </ArveGuideShell>
  )
}

export const metadata = { title: 'Gestaltungswissen' }
