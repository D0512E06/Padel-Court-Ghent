'use client'

import { useState } from 'react'
import Link from 'next/link'

const LESSONS = [
  {
    id: 'starter',
    title: 'Starter Lesson (60 min)',
    coach: 'Lars Schroyens',
    basePrice: 45,
    gearPrice: 8,
    summary: 'Basics, glass walls and positioning for beginners.',
  },
  {
    id: 'group',
    title: 'Group Coaching (60 min, up to 4 players)',
    coach: 'Lars Schroyens',
    basePrice: 70,
    gearPrice: 16,
    summary: 'Rallies, net play and match rhythm with your group.',
  },
  {
    id: 'tactics',
    title: 'Match Tactics Clinic (90 min)',
    coach: 'Jules Everaert',
    basePrice: 95,
    gearPrice: 16,
    summary: 'Doubles positioning, bandeja basics and game scenarios.',
  },
]

export function LessonOptions() {
  const [selectedId, setSelectedId] = useState(LESSONS[0].id)
  const [withGear, setWithGear] = useState(false)

  const lesson = LESSONS.find((item) => item.id === selectedId) ?? LESSONS[0]
  const total = withGear ? lesson.basePrice + lesson.gearPrice : lesson.basePrice

  return (
    <section className="grid gap-5 rounded-xl border-2 border-line bg-white/5 p-6">
      <div className="grid gap-2">
        <h2 className="font-heading text-2xl font-extrabold">Choose a lesson</h2>
        <div className="flex flex-wrap gap-2">
          {LESSONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              aria-pressed={item.id === selectedId}
              className={`rounded-lg border-2 px-4 py-2 font-semibold ${
                item.id === selectedId
                  ? 'border-mint bg-mint text-black'
                  : 'border-line text-ink'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-2">
        <p className="text-sm text-ink-soft">
          Coach: <strong className="text-ink">{lesson.coach}</strong> — {lesson.summary}
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setWithGear(false)}
            aria-pressed={!withGear}
            className={`rounded-lg border-2 px-4 py-2 font-semibold ${
              !withGear ? 'border-mint bg-mint text-black' : 'border-line text-ink'
            }`}
          >
            Lesson only (€{lesson.basePrice})
          </button>
          <button
            type="button"
            onClick={() => setWithGear(true)}
            aria-pressed={withGear}
            className={`rounded-lg border-2 px-4 py-2 font-semibold ${
              withGear ? 'border-mint bg-mint text-black' : 'border-line text-ink'
            }`}
          >
            Lesson + gear (+€{lesson.gearPrice})
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
        <div>
          <p className="text-sm text-ink-soft">
            {withGear ? 'Includes rackets & balls' : 'Bring your own racket & balls'}
          </p>
          <p className="text-2xl font-extrabold text-mint">€{total}</p>
        </div>
        <Link
          href={`/contact?lesson=${lesson.id}&gear=${withGear ? 'included' : 'none'}`}
          className="rounded-lg bg-white px-4 py-2.5 font-bold text-black"
        >
          Request {withGear ? 'with gear' : 'lesson only'}
        </Link>
      </div>
    </section>
  )
}