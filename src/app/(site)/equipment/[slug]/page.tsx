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
function getRentalMeta(slug?: string | null, name?: string | null) {
  const key = `${slug ?? ''} ${name ?? ''}`.toLowerCase()

  if (key.includes('ball')) {
    return {
      pricePerHour: '€3',
      suitability: 'Indoor & Outdoor',
      note: 'Available at reception for both indoor and outdoor courts.',
    }
  }

  if (key.includes('shoe')) {
    return {
      pricePerHour: '€4',
      suitability: 'Indoor only',
      note: 'For indoor courts only; rentals and sizing are handled at reception.',
    }
  }

  return {
    pricePerHour: '€4',
    suitability: 'Indoor & Outdoor',
    note: 'Available at reception for both indoor and outdoor courts.',
  }
}
export default async function EquipmentPage({ params }: Props) {
  const equipment = await findEquipment((await params).slug)
  if (!equipment) notFound()
  const rentalMeta = getRentalMeta(equipment.slug, equipment.name)
  const rooms = (equipment.rooms?.docs ?? []).filter((room) => typeof room === 'object')

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title={equipment.name} intro={equipment.description} />
      <section className="mx-6 grid gap-3 rounded-xl border-2 border-line bg-white/5 p-6 sm:mx-10 sm:px-10 lg:mx-14">
          <h2 className="text-xl font-extrabold">Rental info</h2>
          <dl className="grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-ink-soft">Rental price (1 hour)</dt>
              <dd className="font-semibold text-mint">{rentalMeta.pricePerHour}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Suitable courts</dt>
              <dd className="font-semibold">{rentalMeta.suitability}</dd>
            </div>
          </dl>
          <p className="text-sm text-ink-soft">{rentalMeta.note}</p>
        </section>
      <section aria-labelledby="rooms" className="grid gap-3 px-6 sm:px-10 lg:px-14">
        <h2 id="rooms" className="text-2xl">{rooms.length === 0 ? 'No court has this yet' : `Courts with ${equipment.name}`}</h2>
        <ul className="grid gap-1">
          {rooms.map((room) => (
            <li key={room.id}>
              <Link href={`/courts/${room.slug}`}>{room.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
