// The Opening hours page (/opening-hours).
// This folder wins over [slug], giving the opening hours a clearer layout.
import type { Metadata } from 'next'
import { ButtonLink } from '@/components/site/ButtonLink'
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
      <PageTitle
        title="Opening hours"
        intro="Find out when our padel courts are open."
      />

      <section
        aria-labelledby="hours-heading"
        className="grid gap-6 pb-10"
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
            <ButtonLink href="/courts" className="w-fit">
              View our courts
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
