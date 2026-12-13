import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { reviewData } from '../../../../docs/review/data'
import { ReviewList } from '../../../../docs/review/list'
import '../../../../docs/review/review.css'
export const metadata = { title: 'Änderungen prüfen', robots: { index: false, follow: false } }
export default async function Page() {
  const result = await reviewData(await headers())
  if (!result) notFound()
  return <ReviewList rows={result.rows} />
}
