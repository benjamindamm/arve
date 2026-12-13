import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArveGuideShell } from '../../../../../docs/arve-guide'
import {
  globalGuidance,
  guidanceBySlug,
  guidanceChapter,
  guidanceEntries,
  guidancePath,
} from '../../../../../docs/global-guidance'
import { GuidanceContent } from '../../../../../docs/guidance-content'
import { guidanceChapters } from '../../../../../docs/global-guidance'

export function generateStaticParams() {
  return [
    ...globalGuidance.map((entry) => ({ section: entry.slug })),
    ...guidanceChapters.map((chapter) => ({ section: chapter.key })),
  ]
}

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const chapter = guidanceChapter(section)
  const entry = chapter ? undefined : guidanceBySlug(section)
  if (!chapter && !entry) notFound()
  return (
    <ArveGuideShell
      section={`wissen/${chapter?.key ?? entry?.chapter}`}
      currentTitle={entry?.title ?? chapter?.title}
    >
      <p className="arve-guide-eyebrow">Arbeitshilfen aus Arve</p>
      {chapter ? (
        <>
          <h1>{chapter.title}</h1>
          {chapter.summary && <p className="lead">{chapter.summary}</p>}
          <p>
            <Link href="/handbuch/wissen">Alle Leitfäden</Link>
          </p>
          <ul>
            {guidanceEntries(chapter.key).map((item) => (
              <li key={item.id}>
                <Link href={guidancePath(item)}>
                  <strong>{item.title}</strong>
                </Link>
                {item.summary && <p>{item.summary}</p>}
              </li>
            ))}
          </ul>
        </>
      ) : entry ? (
        <>
          <h1>{entry.title}</h1>
          {entry.summary && <p className="lead">{entry.summary}</p>}
          <p>
            <Link
              href={
                guidanceChapter(entry.chapter)
                  ? guidancePath(guidanceChapter(entry.chapter)!)
                  : '/handbuch/wissen'
              }
            >
              ← {guidanceChapter(entry.chapter)?.title ?? 'Alle Leitfäden'}
            </Link>
          </p>
          <GuidanceContent entry={entry} />
        </>
      ) : null}
    </ArveGuideShell>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const chapter = guidanceChapter(section)
  return { title: chapter ? chapter.title + ' · Übersicht' : guidanceBySlug(section)?.title }
}
