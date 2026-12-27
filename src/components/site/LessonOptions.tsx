'use client'

import { useState, type FormEvent } from 'react'
import { saveLessonRequest, type LessonRequestInput } from '@/tasks/lessons/saveLessonRequest'

const LESSONS = [
  {
    id: 'private',
    label: 'Private lesson (1 player, 60 min)',
    players: 1,
    basePricePerPlayer: 45,
    gearPricePerSet: 8,
  },
  {
    id: 'duo',
    label: 'Duo lesson (2 players, 60 min)',
    players: 2,
    basePricePerPlayer: 45,
    gearPricePerSet: 8,
  },
  {
    id: 'group',
    label: 'Group coaching (4 players, 60 min)',
    players: 4,
    basePricePerPlayer: 45,
    gearPricePerSet: 8,
  },
] as const

type LessonId = (typeof LESSONS)[number]['id']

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
  const [lessonId, setLessonId] = useState<LessonId>('group')
  const [gearSets, setGearSets] = useState<number>(4)
  const [slotDate, setSlotDate] = useState<string>(SLOTS[0]?.value ?? '')
  const [playerName, setPlayerName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [extra, setExtra] = useState('') // honeypot field to catch bots
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  const currentLesson = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0]
  const clampedGearSets = Math.min(gearSets, currentLesson.players)
  const baseTotal = currentLesson.basePricePerPlayer * currentLesson.players
  const gearTotal = currentLesson.gearPricePerSet * clampedGearSets
  const totalPrice = baseTotal + gearTotal

  function handleLessonChange(nextId: LessonId) {
    setLessonId(nextId)
    const nextLesson = LESSONS.find((l) => l.id === nextId) ?? LESSONS[0]
    setGearSets(nextLesson.players)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setFeedback(null)

    try {
      const payload = {
        playerName,
        email,
        lessonId: lessonId as LessonRequestInput['lessonId'],
        gearOption: clampedGearSets > 0 ? 'included' : 'none',
        playerCount: currentLesson.players,
        gearSets: clampedGearSets,
        totalPrice,
        slotDate,
        notes,
        extra,
      } as LessonRequestInput & {
        playerCount: number
        gearSets: number
        totalPrice: number
      }

      const res = await saveLessonRequest(payload)

      if (!res.ok) {
        setFeedback({ ok: false, text: res.message })
      } else {
        setFeedback({
          ok: true,
          text: `Request saved (ID: ${res.id}) for ${currentLesson.label}, ${currentLesson.players} player(s) and ${clampedGearSets} gear set(s) on ${slotDate} at 19:00.`,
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
        <label htmlFor="lesson-select" className="font-medium">
          Lesson formula
        </label>
        <select
          id="lesson-select"
          value={lessonId}
          onChange={(e) => handleLessonChange(e.target.value as LessonId)}
          className="rounded border px-3 py-2"
        >
          {LESSONS.map((lesson) => (
            <option key={lesson.id} value={lesson.id}>
              {lesson.label} — €{lesson.basePricePerPlayer * lesson.players} (€
              {lesson.basePricePerPlayer} p.p.)
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-1">
        <span className="font-medium">Players</span>
        <p className="rounded border px-3 py-2 text-sm text-ink-soft">
          {currentLesson.players} {currentLesson.players === 1 ? 'player' : 'players'} (fixed for{' '}
          {currentLesson.label.split(' (')[0].toLowerCase()})
        </p>
      </div>

      <fieldset className="grid gap-2">
        <legend className="font-medium">Gear sets needed (own gear = €0 extra)</legend>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: currentLesson.players + 1 }, (_, count) => (
            <button
              key={count}
              type="button"
              onClick={() => setGearSets(count)}
              className={`rounded border px-3 py-1.5 text-sm font-medium ${
                clampedGearSets === count ? 'border-mint bg-mint/15 text-mint' : 'border-line'
              }`}
            >
              {count}
            </button>
          ))}
        </div>
        <p className="text-xs text-ink-soft">
          {clampedGearSets} of {currentLesson.players} players with gear (+€{gearTotal} • €
          {currentLesson.basePricePerPlayer + currentLesson.gearPricePerSet} p.p. with gear)
        </p>
      </fieldset>

      <div className="grid gap-2">
        <label htmlFor="slot-select" className="font-medium">
          Date and time slot (Wednesday &amp; Friday at 19:00)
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
        <label htmlFor="player-name" className="font-medium">
          Name
        </label>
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
        <label htmlFor="player-email" className="font-medium">
          Email
        </label>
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
        <label htmlFor="lesson-notes" className="font-medium">
          Notes (optional)
        </label>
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
        <div className="grid gap-0.5">
          <p className="font-semibold">Total: €{totalPrice}</p>
          <p className="text-xs text-ink-soft">
            {currentLesson.players} players • {clampedGearSets} gear sets (€
            {currentLesson.gearPricePerSet}/set)
          </p>
        </div>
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