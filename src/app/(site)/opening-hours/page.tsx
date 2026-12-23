// The Opening hours page (/opening-hours).
// This folder wins over [slug], giving the opening hours a clearer layout.
import type { Metadata } from 'next'
import Link from 'next/link'
import { PageTitle } from '@/components/site/PageTitle'

export const metadata: Metadata = {
  title: 'Opening hours',
  description: 'Find out when our padel courts are open.',
}

const HOURS = [
  { days: 'Monday – Friday', time: '08:00 – 23:00' },
  { days: 'Saturday – Sunday', time: '09:00 – 22:00' },
]

export default function OpeningHoursPage() {
  return (
    <div className="grid gap-block pt-6 sm:pt-10">
      <div className="grid gap-2">
        <PageTitle title="Opening hours" />
        <p className="px-6 text-lg text-ink-soft sm:px-10 lg:px-14">
          Find out when our padel courts are open.
        </p>
      </div>

      <section
        aria-labelledby="hours-heading"
        className="grid gap-6 px-6 pb-10 sm:px-10 lg:px-14"
      >
        <h2 id="hours-heading" className="sr-only">
          Weekly schedule
        </h2>

        <ul className="grid max-w-(--container-reading) gap-4 sm:grid-cols-2">
          {HOURS.map((item) => (
            <li
              key={item.days}
              className="grid gap-1.5 rounded-xl border-2 border-line bg-white/5 p-6 transition-colors hover:border-mint"
            >
              <span className="font-heading text-lg font-extrabold">{item.days}</span>
              <span className="text-2xl font-bold text-mint">{item.time}</span>
            </li>
          ))}
        </ul>

        <div className="grid max-w-(--container-reading) gap-4 rounded-xl border-2 border-mint/60 bg-white/5 p-6">
          <p className="text-lg">
            We are open seven days a week. We recommend booking your court in advance to
            guarantee availability.
          </p>
          <div>
            <Link
              href="/courts"
              className="inline-block rounded-lg bg-mint px-5 py-2.5 font-bold text-black transition-opacity hover:opacity-90"
            >
              View our courts
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
