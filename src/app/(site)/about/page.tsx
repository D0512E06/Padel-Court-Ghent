// The About page. This folder wins over [slug] for /about, so this file shows it.
// It is the About record from the Pages collection, shown like every plain page,
// and below it the reviews: the approved ones, and a form to leave a new one.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { PlainPage } from '@/components/site/PlainPage'
import { ReviewForm } from '@/components/site/ReviewForm'
import { findPage, pageMetadata } from '@/lib/pages'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await findPage('about'))
}

export default async function AboutPage() {
  const page = await findPage('about')
  if (!page) notFound()

  const payload = await getPayload({ config })
  // Only the reviews an editor has approved are ever shown.
  const { docs: reviews } = await payload.find({
    collection: 'reviews',
    where: { approved: { equals: true } },
    sort: '-createdAt',
    limit: 100,
    depth: 0,
  })
  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0

  return (
    <>
      <PlainPage page={page} />

      {/* Same side margins as the text above (INSET in PlainPage.tsx). */}
      <section
        aria-labelledby="reviews-heading"
        className="grid gap-4 px-6 pb-6 sm:px-10 lg:px-14"
      >
        <h2 id="reviews-heading" className="font-heading text-2xl font-extrabold">
          Reviews
        </h2>

        {reviews.length > 0 ? (
          <p className="text-lg">
            Average rating: {average.toFixed(1)} out of 5, from {reviews.length}{' '}
            {reviews.length === 1 ? 'review' : 'reviews'}.
          </p>
        ) : (
          <p className="text-lg">No reviews yet. Be the first!</p>
        )}

        <ul className="grid max-w-(--container-reading) gap-4">
          {reviews.map((review) => (
            <li key={review.id} className="grid gap-1 border-b border-line pb-4">
              <span aria-hidden="true" className="text-2xl leading-none text-mint">
                {'★'.repeat(review.rating)}
                {'☆'.repeat(5 - review.rating)}
              </span>
              <span className="font-bold">
                {review.rating} out of 5 stars{review.name ? ` by ${review.name}` : ''}
              </span>
              {review.comment && <p className="whitespace-pre-line">{review.comment}</p>}
            </li>
          ))}
        </ul>

        <h3 className="mt-4 text-lg font-bold">Leave a review</h3>
        <div className="max-w-(--container-reading)">
          <ReviewForm />
        </div>
      </section>
    </>
  )
}