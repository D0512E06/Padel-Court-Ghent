// One clinic's page, /courts/<slug>: example task 2, "book a clinic slot". It shows the clinic and
// the booking form with the time slots that have not started yet and their places left.
// The checks and the save are in src/tasks/book-slot/ (see its README.md).
//
// Bookings are private: this page reads only HOW MANY bookings each slot has, never a name or an
// e-mail address.
import { randomUUID } from 'node:crypto'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { BookingForm } from '@/components/site/BookingForm'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { formatSlotTime, imageFrom } from '@/lib/format'
import { membersAreaOn, signedInMember } from '@/lib/membersArea'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findClinic = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'clinics',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    joins: false,
  })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const clinic = await findClinic((await params).slug)
  if (!clinic) return {}
  return {
    title: clinic.name,
    description:
      clinic.summary && clinic.summary !== 'T04-2YLQ'
        ? clinic.summary
        : `Book a time slot for ${clinic.name} at Padel Court Ghent.`,
  }
}

export default async function ClinicPage({ params }: Props) {
  const clinic = await findClinic((await params).slug)
  // No clinic with this slug: the "not found" page, which explains and offers a way on.
  if (!clinic) notFound()
  const payload = await getPayload({ config })

  // The clinic's time slots that have not started yet, earliest first. At most the next 100: the
  // later ones appear here as the earlier ones pass.
  const upcoming = await payload.find({
    collection: 'timeSlots',
    where: { clinic: { equals: clinic.id }, startsAt: { greater_than: new Date().toISOString() } },
    sort: 'startsAt',
    depth: 0,
    limit: 100,
    joins: false,
  })
  // The bookings of those slots, in one question to the database. Bookings are private, so this
  // server code reads them with overrideAccess: true, and `select` fetches only which slot each one is
  // for: never a name or an e-mail address. (No slots: nothing to ask.)
  const booked =
    upcoming.docs.length === 0
      ? { docs: [] }
      : await payload.find({
          collection: 'bookings',
          where: { timeSlot: { in: upcoming.docs.map((slot) => slot.id) } },
          select: { timeSlot: true },
          depth: 0,
          pagination: false,
          overrideAccess: true,
        })
  // How many bookings each slot has: slot id -> number of bookings.
  const taken = new Map<number, number>()
  for (const booking of booked.docs) {
    const slotId = booking.timeSlot as number
    taken.set(slotId, (taken.get(slotId) ?? 0) + 1)
  }
  // For each slot: its time in words and how many places are left.
  const slots = upcoming.docs.map((slot) => ({
    id: slot.id,
    label: formatSlotTime(slot.startsAt),
    placesLeft: Math.max(0, slot.places - (taken.get(slot.id) ?? 0)),
  }))
  const allFull = slots.length > 0 && slots.every((slot) => slot.placesLeft === 0)

  // Determine whether this is an Indoor or Outdoor court.
  const isIndoor = clinic.name.toLowerCase().includes('indoor')
  const isOutdoor = clinic.name.toLowerCase().includes('outdoor')

  // Look for a matching indoor/outdoor photo in Media; fall back to the aerial court photo.
  const targetImage = isIndoor
    ? 'indoor-padel'
    : isOutdoor
      ? 'outdoor-padel'
      : 'padel-court-aerial'
  let picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: targetImage } },
      limit: 1,
    })
  ).docs[0]
  if (!picture) {
    picture = (
      await payload.find({
        collection: 'media',
        where: { filename: { contains: 'padel-court-aerial' } },
        limit: 1,
      })
    ).docs[0]
  }

  // Hide the T04-2YLQ placeholder code and show a clear court description instead.
  const defaultDescription = isIndoor
    ? 'Play year-round in any weather on our panoramic indoor padel courts. Featuring high ceilings, professional LED lighting, and climate control for the best match experience.'
    : isOutdoor
      ? 'Enjoy fresh air and natural light on our modern outdoor padel courts. Built with high-grip artificial turf and floodlighting for evening matches.'
      : 'Reserve your padel court and enjoy a great match at Padel Court Ghent.'
  const description =
    clinic.summary && clinic.summary !== 'T04-2YLQ' ? clinic.summary : defaultDescription

  // The place, from the Site facts global (src/globals/SiteFacts.ts).
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  // The optional members' area (src/lib/membersArea.ts).
  const member = membersAreaOn() ? await signedInMember(payload, await headers()) : null

  return (
    <article className="pb-10">
      <ParentLink href="/courts" label="Courts" current={clinic.name} />
      <PageTitle
        title={clinic.name}
        intro="Choose a time slot and book your padel court for your next match."
        image={imageFrom(picture)}
        className="mt-3 sm:mt-4"
      />

      <div className="grid gap-block lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        {/* First in the page (a phone shows it first), on the right on wide screens. */}
        <section
          aria-labelledby="facts"
          className="framed grid gap-4 p-6 offset-coral lg:col-start-2 lg:row-start-1"
        >
          <h2 id="facts" className="text-xl font-extrabold">
            At a glance
          </h2>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3">
            <dt className="text-ink-soft">Opening hours</dt>
            <dd className="grid gap-0.5 font-semibold">
              <span>Mon–Fri: 08:00–23:00</span>
              <span>Sat–Sun: 09:00–22:00</span>
            </dd>
            {clinic.capacity && (
              <>
                <dt className="text-ink-soft">Number of courts</dt>
                <dd className="font-semibold text-mint">{clinic.capacity}</dd>
              </>
            )}
            {facts.place && (
              <>
                <dt className="text-ink-soft">Place</dt>
                <dd className="min-w-0 font-semibold [overflow-wrap:anywhere]">{facts.place}</dd>
              </>
            )}
          </dl>
        </section>

        <div className="grid content-start gap-block lg:col-start-1 lg:row-start-1">
          <section
            aria-labelledby="about"
            className="grid gap-3 rounded-xl border-2 border-line bg-white/5 p-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="about" className="text-2xl font-extrabold">
                About the court
              </h2>
              {(isIndoor || isOutdoor) && (
                <span className="rounded-full border border-mint/60 bg-mint/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-mint">
                  {isIndoor ? 'Indoor' : 'Outdoor'}
                </span>
              )}
            </div>
            <p className="max-w-(--container-reading) text-ink-soft">{description}</p>
          </section>

          {(clinic.equipment ?? []).length > 0 && (
            <section
              aria-labelledby="equipment"
              className="grid gap-3 rounded-xl border-2 border-line bg-white/5 p-6"
            >
              <h2 id="equipment" className="text-2xl font-extrabold">
                Rental gear at reception 
              </h2>
              <p className="text-sm text-ink-soft">
                Click an item to view the 1-hour rental price and court suitability; rentals are arranged at reception.
              </p>
              <ul className="mt-1 flex flex-wrap gap-3">
                {(clinic.equipment ?? []).map((item) =>
                  typeof item === 'object' ? (
                    <li key={item.id} className="shrink-0">
                      <Link
                        href={`/equipment/${item.slug}`}
                        className="block w-max whitespace-nowrap rounded-lg border-2 border-mint/60 bg-white/5 px-4 py-2 font-semibold transition-colors hover:border-mint hover:text-mint"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ) : null,
                )}
              </ul>
            </section>
          )}

          <section aria-labelledby="book" className="framed grid gap-5 p-5 offset-coral sm:p-8">
            <h2 id="book" className="text-2xl font-extrabold">
              Book a time slot
            </h2>
            {slots.length === 0 ? (
              <Notice tone="warning" label="No times yet">
                <p>There are no upcoming time slots yet. Check back soon.</p>
              </Notice>
            ) : allFull ? (
              <Notice tone="warning" label="Fully booked">
                <p className="font-semibold">Every time slot is full.</p>
                <p>Check this page again later: a place frees up when someone cancels.</p>
              </Notice>
            ) : (
              // The time slots are shown inside the form, by SlotPicker (src/components/site/SlotPicker.tsx).
              // requestId: a new random code for each form, so the same form sent twice saves one booking.
              <BookingForm
                clinic={clinic.slug}
                slots={slots}
                requestId={randomUUID()}
                member={member && { name: member.name ?? '', email: member.email }}
              />
            )}
          </section>
        </div>
      </div>
    </article>
  )
}
