// The Reviews page (/reviews).
// It shows the approved reviews from the Reviews collection and a form to leave a new one.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { PageTitle } from '@/components/site/PageTitle'
import { ReviewForm } from '@/components/site/ReviewForm'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Reviews',
  description: 'Read what players say about Padel Court Ghent and leave your own review.',
}

export default async function ReviewsPage() {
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
    <div className="grid gap-block pt-6 sm:pt-10">
      <div className="grid gap-2">
        <PageTitle title="Reviews" />
        <p className="px-6 text-lg text-ink-soft sm:px-10 lg:px-14">
          Read what other players think about our courts and leave your own review.
        </p>
      </div>

            <section
        aria-labelledby="reviews-heading"
        className="grid gap-8 px-6 pb-10 sm:px-10 lg:px-14"
      >
        <div className="grid gap-4">
          <h2 id="reviews-heading" className="font-heading text-2xl font-extrabold">
            Player reviews
          </h2>

          {reviews.length > 0 ? (
            <p className="text-lg">
              Average rating:{' '}
              <span className="font-bold text-mint">{average.toFixed(1)} out of 5</span>, from{' '}
              {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}.
            </p>
          ) : (
            <div className="max-w-(--container-reading) rounded-xl border-2 border-line bg-white/5 p-5">
              <p className="text-lg font-semibold">No reviews yet. Be the first!</p>
            </div>
          )}

          <ul className="grid max-w-(--container-reading) gap-4">
            {reviews.map((review) => (
              <li
                key={review.id}
                className="grid gap-2 rounded-xl border-2 border-line bg-white/5 p-5"
              >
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
        </div>

        <div className="max-w-(--container-reading) rounded-xl border-2 border-mint/60 bg-white/5 p-6">
          <h3 className="mb-4 font-heading text-xl font-extrabold text-mint">
            Leave a review
          </h3>
          <ReviewForm />
        </div>
      </section>
    </div>
  )
}
