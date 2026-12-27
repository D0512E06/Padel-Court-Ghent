// One piece of equipment, /equipment/<slug>: the other side of the many-to-many. It lists every court
// that has it, read through the join on equipment (src/collections/Equipment.ts).
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findEquipment = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'equipment', where: { slug: { equals: slug } }, depth: 1, limit: 1, joins: { rooms: { limit: 100 } } })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const equipment = await findEquipment((await params).slug)
  return equipment ? { title: equipment.name } : {}
}
type RentalSuitability = {
  indoor: boolean
  outdoor: boolean
}

type RentalMeta = {
  pricePerHour: string
  suitability: RentalSuitability
  note: string
}

function getRentalMeta(slug?: string | null, name?: string | null): RentalMeta {
  const key = `${slug ?? ''} ${name ?? ''}`.toLowerCase()

  if (key.includes('shoe')) {
    return {
      pricePerHour: '€4',
      suitability: { indoor: true, outdoor: false },
      note: 'For indoor courts only; rentals and sizing are handled at reception.',
    }
  }

  if (key.includes('ball')) {
    return {
      pricePerHour: '€3',
      suitability: { indoor: true, outdoor: true },
      note: 'Available at reception for both indoor and outdoor courts.',
    }
  }

  return {
    pricePerHour: '€4',
    suitability: { indoor: true, outdoor: true },
    note: 'Available at reception for both indoor and outdoor courts.',
  }
}
export default async function EquipmentPage({ params }: Props) {
  const equipment = await findEquipment((await params).slug)
  if (!equipment) notFound()
  const rentalMeta = getRentalMeta(equipment.slug, equipment.name)

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 pb-12 sm:px-10 lg:px-14">
      <PageTitle title={equipment.name} intro={equipment.description} />

      <section
        aria-labelledby="rental-info"
        className="grid gap-5 rounded-2xl border border-line bg-white/5 p-8 sm:p-10"
      >
        <h2 id="rental-info" className="text-2xl font-extrabold">
          Rental info
        </h2>

        <dl className="grid gap-6 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <dt className="text-sm text-ink-soft">Rental price (1 hour)</dt>
            <dd className="text-xl font-bold text-mint">{rentalMeta.pricePerHour}</dd>
          </div>

          <div className="grid gap-1.5">
            <dt className="text-sm text-ink-soft">Suitable courts</dt>
            <dd className="flex flex-wrap items-center gap-2 text-base font-semibold">
              {rentalMeta.suitability.indoor && (
                <Link
                  href="/courts/indoor-padel-courts"
                  className="underline decoration-mint underline-offset-4 hover:text-mint"
                >
                  Indoor Padel Courts
                </Link>
              )}
              {rentalMeta.suitability.indoor && rentalMeta.suitability.outdoor && (
                <span className="text-ink-soft" aria-hidden="true">
                  •
                </span>
              )}
              {rentalMeta.suitability.outdoor && (
                <Link
                  href="/courts/outdoor-padel-courts"
                  className="underline decoration-mint underline-offset-4 hover:text-mint"
                >
                  Outdoor Padel Courts
                </Link>
              )}
            </dd>
          </div>
        </dl>

        <p className="text-sm text-ink-soft sm:text-base">{rentalMeta.note}</p>
      </section>
    </div>
  )
}
