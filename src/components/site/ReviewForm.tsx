'use client'

// The review form on the About page: pick stars (1 to 5), optionally write a text and
// a first name. The stars are real radio buttons, so the arrow keys work, and every
// rating also comes as words. The checks and the save happen on the server
// (src/tasks/reviews/saveReview.ts).
import { useActionState, useEffect, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { FieldError } from '@/components/site/FieldError'
import { Notice } from '@/components/site/Notice'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { saveReview } from '@/tasks/reviews/saveReview'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Sending your review…' : 'Send review'}
    </Button>
  )
}

export function ReviewForm() {
  const [state, formAction] = useActionState(saveReview, null)
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const summary = useRef<HTMLDivElement>(null)

  const failed = state && !state.ok ? state : null
  const errors = failed?.errors ?? {}
  const values = failed?.values ?? { rating: '', comment: '', name: '' }

  // After a send, move the keyboard focus to the message: a screen reader reads it out.
  useEffect(() => {
    if (state) summary.current?.focus()
  }, [state])

  if (state?.ok) {
    return (
      <div ref={summary} tabIndex={-1} className="rounded-frame">
        <Notice label="Thank you">
          <p>Your review was sent. It appears on this page after we have checked it.</p>
        </Notice>
      </div>
    )
  }

  return (
    <form action={formAction} noValidate className="grid gap-6">
      {failed && (
        <div ref={summary} tabIndex={-1} className="rounded-frame">
          <Notice label="Review not sent">
            <p>{failed.message}</p>
          </Notice>
        </div>
      )}

      <fieldset
        className="grid gap-2"
        aria-describedby={errors.rating ? 'review-rating-error' : undefined}
      >
        <legend className="mb-2 font-bold">
          Your rating <span className="font-normal text-ink-soft">(required)</span>
        </legend>
        <div className="flex" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => {
            const filled = n <= (hover || rating)
            return (
              <span key={n} className="relative">
                <input
                  type="radio"
                  id={`review-rating-${n}`}
                  name="rating"
                  value={n}
                  checked={rating === n}
                  onChange={() => setRating(n)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={`review-rating-${n}`}
                  onMouseEnter={() => setHover(n)}
                  className={`block cursor-pointer p-1.5 text-4xl leading-none peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus ${filled ? 'text-mint' : 'text-ink-soft'}`}
                >
                  <span aria-hidden="true">{filled ? '★' : '☆'}</span>
                  <span className="sr-only">
                    {n} {n === 1 ? 'star' : 'stars'}
                  </span>
                </label>
              </span>
            )
          })}
        </div>
        <p className="text-ink-soft">
          {rating ? `${rating} out of 5 stars` : 'Choose 1 to 5 stars.'}
        </p>
        {errors.rating && <FieldError id="review-rating-error">{errors.rating}</FieldError>}
      </fieldset>

      <div className="grid gap-2">
        <Label htmlFor="review-comment">
          Your review <span className="font-normal text-ink-soft">(optional)</span>
        </Label>
        <p id="review-comment-hint" className="text-ink-soft">
          What did you like? At most 500 characters.
        </p>
        <Textarea
          id="review-comment"
          name="comment"
          defaultValue={values.comment}
          aria-invalid={errors.comment ? true : undefined}
          aria-describedby={
            errors.comment ? 'review-comment-hint review-comment-error' : 'review-comment-hint'
          }
        />
        {errors.comment && <FieldError id="review-comment-error">{errors.comment}</FieldError>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="review-name">
          Your first name <span className="font-normal text-ink-soft">(optional)</span>
        </Label>
        <Input
          id="review-name"
          name="name"
          autoComplete="given-name"
          defaultValue={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'review-name-error' : undefined}
        />
        {errors.name && <FieldError id="review-name-error">{errors.name}</FieldError>}
      </div>

      {/* The trap field: name="extra" is checked in saveReview.ts. People never see it,
          a screen reader skips it and Tab never reaches it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="review-extra">Leave this field empty</label>
        <input id="review-extra" name="extra" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <p className="text-ink-soft">
        We check every review before it appears. Your name only shows if you fill it in.
      </p>

      <SubmitButton />
    </form>
  )
}