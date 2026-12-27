'use client'

import { useState, type FormEvent } from 'react'
import { saveLessonRequest, type LessonRequestInput } from '@/tasks/lessons/saveLessonRequest'

const LESSONS = [
  { id: 'starter', label: 'Starter Lesson (60 min)', basePrice: 45, gearPrice: 8 },
  { id: 'group', label: 'Group Coaching (60 min)', basePrice: 70, gearPrice: 16 },
  { id: 'tactics', label: 'Match Tactics Clinic (90 min)', basePrice: 95, gearPrice: 16 },
] as const

function getUpcomingWedFriSlots(count = 8) {
  const slots: { value: string; label: string }[] = []
  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)
  cursor.setDate(cursor.getDate() + 1)

  while (slots.length < count) {
    const day = cursor.getDay()
    if (day === 3 || day === 5) {
      const yyyy = cursor.getFullYear()
      const mm = String(cursor.getMonth() + 1).padStart(2, '0')
      const dd = String(cursor.getDate()).padStart(2, '0')
      const iso = `${yyyy}-${mm}-${dd}`
      const weekday = day === 3 ? 'Wednesday' : 'Friday'
      slots.push({ value: iso, label: `${weekday} ${dd}/${mm}/${yyyy} — 19:00` })
    }
    cursor.setDate(cursor.getDate() + 1)
  }

  return slots
}

const SLOTS = getUpcomingWedFriSlots(8)

export function LessonOptions() {
  const [lessonId, setLessonId] = useState<LessonRequestInput['lessonId']>('starter')
  const [gearOption, setGearOption] = useState<LessonRequestInput['gearOption']>('none')
  const [slotDate, setSlotDate] = useState<string>(SLOTS[0]?.value ?? '')
  const [playerName, setPlayerName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [extra, setExtra] = useState('') // honeypot field to catch bots
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  const currentLesson = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0]
  const totalPrice =
    gearOption === 'included' ? currentLesson.basePrice + currentLesson.gearPrice : currentLesson.basePrice

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setFeedback(null)

    try {
      const res = await saveLessonRequest({
        playerName,
        email,
        lessonId,
        gearOption,
        slotDate,
        notes,
        extra,
      })

      if (!res.ok) {
        setFeedback({ ok: false, text: res.message })
      } else {
        setFeedback({
          ok: true,
          text: `Request saved (ID: ${res.id}) for ${currentLesson.label} on ${slotDate} at 19:00.`,
        })
        setPlayerName('')
        setEmail('')
        setNotes('')
      }
    } catch {
      setFeedback({ ok: false, text: 'Something went wrong while submitting. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-xl border p-6">
      <div className="grid gap-2">
        <label htmlFor="lesson-select" className="font-medium">Lesson</label>
        <select
          id="lesson-select"
          value={lessonId}
          onChange={(e) => setLessonId(e.target.value as LessonRequestInput['lessonId'])}
          className="rounded border px-3 py-2"
        >
          {LESSONS.map((lesson) => (
            <option key={lesson.id} value={lesson.id}>
              {lesson.label} — €{lesson.basePrice}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="grid gap-2">
        <legend className="font-medium">Gear</legend>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="gearOption"
            checked={gearOption === 'none'}
            onChange={() => setGearOption('none')}
          />
          Lesson only (€{currentLesson.basePrice})
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="gearOption"
            checked={gearOption === 'included'}
            onChange={() => setGearOption('included')}
          />
          Lesson + gear (€{currentLesson.basePrice + currentLesson.gearPrice})
        </label>
      </fieldset>

      <div className="grid gap-2">
        <label htmlFor="slot-select" className="font-medium">
          Date and time slot (Wednesday & Friday at 19:00)
        </label>
        <select
          id="slot-select"
          value={slotDate}
          onChange={(e) => setSlotDate(e.target.value)}
          className="rounded border px-3 py-2"
          required
        >
          {SLOTS.map((slot) => (
            <option key={slot.value} value={slot.value}>
              {slot.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-2">
        <label htmlFor="player-name" className="font-medium">Name</label>
        <input
          id="player-name"
          type="text"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          required
          maxLength={80}
          className="rounded border px-3 py-2"
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="player-email" className="font-medium">Email</label>
        <input
          id="player-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="rounded border px-3 py-2"
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="lesson-notes" className="font-medium">Notes (optional)</label>
        <textarea
          id="lesson-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={400}
          rows={3}
          className="rounded border px-3 py-2"
        />
      </div>

      {/* Hidden honeypot field */}
      <input
        type="text"
        name="extra"
        value={extra}
        onChange={(e) => setExtra(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex items-center justify-between border-t pt-4">
        <p className="font-semibold">Total: €{totalPrice}</p>
        <button
          type="submit"
          disabled={submitting}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {submitting ? 'Submitting...' : 'Request Lesson'}
        </button>
      </div>

      {feedback && (
        <p role="status" className={feedback.ok ? 'text-green-700' : 'text-red-700'}>
          {feedback.text}
        </p>
      )}
    </form>
  )
}