'use server'

import { getPayload } from 'payload'
import config from '@payload-config'

const LESSON_PRICES = {
  starter: { base: 45, gear: 8 },
  group: { base: 70, gear: 16 },
  tactics: { base: 95, gear: 16 },
} as const

export type LessonRequestInput = {
  playerName: string
  email: string
  lessonId: keyof typeof LESSON_PRICES
  gearOption: 'none' | 'included'
  slotDate: string // verwacht YYYY-MM-DD
  notes?: string
  extra?: string // valstrikveld
}

export async function saveLessonRequest(input: LessonRequestInput) {
  if (input.extra && input.extra.trim().length > 0) {
    return { ok: false as const, message: 'Request rejected.' }
  }

  const playerName = input.playerName.trim()
  const email = input.email.trim()
  if (!playerName || playerName.length > 80) {
    return { ok: false as const, message: 'Enter your name.' }
  }
  if (!email || !email.includes('@')) {
    return { ok: false as const, message: 'Enter a valid email address.' }
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input.slotDate.trim())
  if (!match) {
    return { ok: false as const, message: 'Choose a valid lesson date.' }
  }

  const dateObj = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 19, 0, 0))
  const day = dateObj.getUTCDay() // 3 = Wednesday, 5 = Friday
  if (day !== 3 && day !== 5) {
    return { ok: false as const, message: 'Lessons are only available on Wednesdays and Fridays at 19:00.' }
  }

  const pricing = LESSON_PRICES[input.lessonId]
  if (!pricing) {
    return { ok: false as const, message: 'Choose a valid lesson.' }
  }

  const totalPrice = input.gearOption === 'included' ? pricing.base + pricing.gear : pricing.base
  const payload = await getPayload({ config })

  const created = await payload.create({
    collection: 'lesson-requests',
    overrideAccess: true,
    data: {
      playerName,
      email,
      lessonId: input.lessonId,
      gearOption: input.gearOption,
      totalPrice,
      slotDate: `${input.slotDate.trim()} 19:00`,
      status: 'pending',
      notes: input.notes?.trim().slice(0, 400) || '',
    },
  })

  return { ok: true as const, id: created.id }
}