'use server'

import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@/payload.config'
import type { ReviewField, ReviewResult, ReviewValues } from './types'

const MAX_COMMENT = 500
const MAX_NAME = 60
const MAX_PER_HOUR = 3

function text(formData: FormData, field: string): string {
  const value = formData.get(field)
  return typeof value === 'string' ? value.trim() : ''
}

// Checks a review and saves it as "not approved". It only shows on the About page
// once an editor ticks "Approved" in /admin.
export async function saveReview(
  _previous: ReviewResult | null,
  formData: FormData,
): Promise<ReviewResult> {
  // The trap field: people never see it, so only a program fills it in.
  // It gets a friendly answer, and nothing is saved.
  if (text(formData, 'extra') !== '') return { ok: true }

  const values: ReviewValues = {
    rating: text(formData, 'rating'),
    comment: text(formData, 'comment'),
    name: text(formData, 'name'),
  }

  const errors: Partial<Record<ReviewField, string>> = {}
  const rating = Number(values.rating)
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = 'Choose a rating from 1 to 5 stars.'
  }
  if (values.comment.length > MAX_COMMENT) {
    errors.comment = `Your review can be at most ${MAX_COMMENT} characters. Yours has ${values.comment.length}.`
  }
  if (values.name.length > MAX_NAME) {
    errors.name = `Your name can be at most ${MAX_NAME} characters.`
  }
  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: 'Your review was not sent. Check the fields below.',
      errors,
      values,
    }
  }

  try {
    const payload = await getPayload({ config })

    // Slow down anyone who sends too many: at most MAX_PER_HOUR per hour per connection.
    const forwarded = (await headers()).get('x-forwarded-for') ?? ''
    const key = `review:${forwarded.split(',')[0]?.trim() || 'unknown'}`
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString()
    const recent = await payload.count({
      collection: 'throttle',
      where: { and: [{ key: { equals: key } }, { createdAt: { greater_than: since } }] },
    })
    if (recent.totalDocs >= MAX_PER_HOUR) {
      return {
        ok: false,
        message: 'You sent several reviews in a short time. Please try again in an hour.',
        errors: {},
        values,
      }
    }
    await payload.create({ collection: 'throttle', data: { key } })

    await payload.create({
      collection: 'reviews',
      data: {
        rating,
        comment: values.comment || undefined,
        name: values.name || undefined,
        approved: false,
      },
    })
    return { ok: true }
  } catch (error) {
    console.error('A review could not be saved:', error)
    return {
      ok: false,
      message: 'Something went wrong on our side. Please try again in a moment.',
      errors: {},
      values,
    }
  }
}