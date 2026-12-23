// The Contact page. This folder wins over [slug] for /contact, so this file shows it.
// It is the Contact record from the Pages collection, shown like every plain page, plus the e-mail
// address and the place from the Site facts global: both are kept once, in /admin, and change here
// (and on the workshop pages) the moment an editor saves them.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { PlainPage } from '@/components/site/PlainPage'
import { findPage, pageMetadata } from '@/lib/pages'
import config from '@/payload.config'

// The team shown on the contact page. Names and numbers are made up.
const STAFF = [
  { name: 'Daan Erkelens', role: 'Club manager', phone: '+32 4 000 00 01' },
  { name: 'Maaike Boumans', role: 'Front desk and bookings', phone: '+32 4 000 00 02' },
  { name: 'Lars Schroyens', role: 'Padel coach', phone: '+32 4 000 00 03' },
  { name: 'Sander Arryn', role: 'Court maintenance', phone: '+32 4 000 00 04' },
  { name: 'Wout Heylen', role: 'Lounge and bar', phone: '+32 4 000 00 05' },
  { name: 'Jules Everaert', role: 'Events and tournaments', phone: '+32 4 000 00 06' },
]

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await findPage('contact'))
}

export default async function ContactPage() {
  const page = await findPage('contact')
  if (!page) notFound()
  const payload = await getPayload({ config })
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  return (
    <PlainPage page={page}>
      {/* A short list of labelled facts: each label says what the value is. The global's fields are
          all required, so it is either complete or, on a site started without the example content,
          never saved and empty: then the list is left out.
          On a phone each label sits above its value, so a long e-mail address never pushes the page
          sideways; minmax(0,1fr) and overflow-wrap let a very long one wrap instead. */}
      {facts.email && facts.place && (
        <dl className="grid max-w-(--container-reading) grid-cols-1 gap-x-6 text-lg sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-y-2">
          <dt className="font-bold whitespace-nowrap">E-mail</dt>
          <dd className="min-w-0 [overflow-wrap:anywhere]">
            <a href={`mailto:${facts.email}`}>{facts.email}</a>
          </dd>
          <dt className="mt-3 font-bold whitespace-nowrap sm:mt-0">Place</dt>
          <dd className="min-w-0 [overflow-wrap:anywhere]">{facts.place}</dd>
        </dl>
      )}

      {/* The map: OpenStreetMap's own embed, from openstreetmap.org (Share, then HTML). The title says
          what the frame shows; the link below opens the same map for people who cannot use the frame. */}
      <iframe
        title="Map: where to find us"
        src="https://www.openstreetmap.org/export/embed.html?bbox=3.6815%2C51.0428%2C3.7015%2C51.0508&layer=mapnik&marker=51.0468%2C3.6915"
        loading="lazy"
        className="h-80 w-full max-w-(--container-reading) rounded-frame border border-line"
      />
      <p>
        <a href="https://www.openstreetmap.org/?mlat=51.0468&mlon=3.6915#map=16/51.0468/3.6915">
          Open the map on its own page
        </a>
      </p>

            <section aria-labelledby="staff-heading" className="mt-4 grid gap-4">
        <h2 id="staff-heading" className="font-heading text-2xl font-extrabold">
          Our team
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STAFF.map((person) => (
            <li
              key={person.name}
              className="grid content-start gap-1.5 rounded-xl border-2 border-line bg-white/5 p-5 transition-colors hover:border-mint"
            >
              <span className="text-lg font-extrabold">{person.name}</span>
              <span className="text-sm font-bold text-mint">{person.role}</span>
              <span className="mt-1 text-sm text-ink-soft">Phone: {person.phone}</span>
            </li>
          ))}
        </ul>
      </section>

    </PlainPage>
  )
}
