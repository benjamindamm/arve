import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { reviewData } from '../../../../../docs/review/data'
import { editorialPageId } from '../../../../../docs/editorial-preview-paths'
import { Comparison } from '../../../../../docs/review/comparison'
import '../../../../../docs/review/review.css'
export const metadata = { title: 'Fassungen vergleichen', robots: { index: false, follow: false } }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = editorialPageId((await params).id)
  if (!id) notFound()
  const detail = (await reviewData(await headers(), id))?.detail
  if (!detail) notFound()
  return <Comparison detail={detail} />
}
