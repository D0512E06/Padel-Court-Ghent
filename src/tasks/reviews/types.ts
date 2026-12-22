// The shapes the review form and the server agree on.
export type ReviewField = 'rating' | 'comment' | 'name'

// What the visitor typed, kept as text so it can be shown again after a mistake.
export type ReviewValues = { rating: string; comment: string; name: string }

export type ReviewResult =
  | { ok: true }
  | {
      ok: false
      message: string
      errors: Partial<Record<ReviewField, string>>
      values: ReviewValues
    }