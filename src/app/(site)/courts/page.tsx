// The courts, /courts, with a filter in the address: /courts?equipment=rackets lists only the courts
// that have that equipment. The filter is a plain form that sends with GET, so it works without
// JavaScript, the Back button returns to it, and a filtered list can be bookmarked or shared.
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// The page's picture, from the media library. To use another one, upload it in /admin and put its
// file name here.
const COURTS_IMAGE = 'padel-court-aerial'

export const metadata: Metadata = {
  title: 'Courts',
  description: 'Book a time slot at Padel Court Ghent and reserve a padel court for your match.',
}

// The address's ?equipment=... (Next.js passes it; a test may call the page without it).
type Props = { searchParams?: Promise<{ equipment?: string }> }

export default async function CourtsPage({ searchParams }: Props = {}) {
  const { equipment = '' } = (await searchParams) ?? {}
  const payload = await getPayload({ config })
  // The choices for the filter, and the one chosen (none when the address names no known equipment).
  const choices = (await payload.find({ collection: 'equipment', sort: 'name', depth: 0, limit: 100 })).docs
  const chosen = choices.find((item) => item.slug === equipment)
  const courts = (
    await payload.find({
      collection: 'clinics',
      where: chosen ? { equipment: { in: [chosen.id] } } : {},
      sort: 'name',
      depth: 0,
      limit: 100,
    })
  ).docs
  const picture = (
    await payload.find({ collection: 'media', where: { filename: { contains: COURTS_IMAGE } }, limit: 1 })
  ).docs[0]

  return (
    <div className="grid gap-block pb-10">
      <PageTitle
        title="Courts"
        intro="Reserve a padel court for your next match. Book a time slot first, so your court is ready for you."
        image={imageFrom(picture)}
      />
      {/* role="status": a screen reader reads out how many courts the filter left. */}
      <p role="status" className="text-lg font-semibold">
        {chosen ? `Courts with ${chosen.name}: ` : 'All courts: '}
        <span className="text-mint">{courts.length}</span>
      </p>


      

      
      {courts.length === 0 && !chosen ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">Court bookings open soon - check back shortly</p>
          <p>When they open, you can book a time slot on this page and reserve a padel court for your match.</p>
        </Notice>
      ) : courts.length === 0 ? (
        <Notice tone="warning" label="No court" className="max-w-3xl">
          <p>No court matches this filter.</p>
          <ButtonLink href="/courts" variant="secondary" className="mt-2 w-fit">
            Show all courts
          </ButtonLink>
        </Notice>
      ) : (
        <ul className="grid gap-6 md:grid-cols-2">
          {courts.map((court) => {
            const isIndoor = court.name.toLowerCase().includes('indoor')
            const isOutdoor = court.name.toLowerCase().includes('outdoor')
            const badge = isIndoor ? 'Indoor' : isOutdoor ? 'Outdoor' : null
            const defaultDescription = isIndoor
              ? 'Play year-round in any weather on our panoramic indoor courts.'
              : isOutdoor
                ? 'Enjoy fresh air and natural light on our modern outdoor courts.'
                : null
            const description =
              court.summary && court.summary !== 'T04-2YLQ' ? court.summary : defaultDescription

            return (
              <li key={court.id} className="grid">
                <FramedCard title={court.name} href={`/courts/${court.slug}`} accent="coral" headingLevel="h2">
                  {badge && (
                    <span className="w-fit rounded-full border border-mint/60 bg-mint/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-mint">
                      {badge}
                    </span>
                  )}
                  {description && <p className="text-ink-soft">{description}</p>}
                  <ButtonLink href={`/courts/${court.slug}`} className="mt-auto w-fit">
                    Book a time slot
                  </ButtonLink>
                </FramedCard>
              </li>
            )
          })}
        </ul>
      )}
    {/* Styled Equipment filter bar: keeps GET behavior for no-JS, bookmarks, and tests */}
      <form
  method="get"
  className="mt-2 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 border-l-4 border-l-mint bg-white/[0.03] px-5 py-4"
      >
        <div className="grid gap-1">
          <Label htmlFor="equipment" className="text-base font-bold text-mint">
            Gear availability by court type
          </Label>
          <p className="text-sm text-ink-soft">
            Choose equipment to see which indoor or outdoor courts offer it for rent.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <NativeSelect id="equipment" name="equipment" defaultValue={chosen?.slug ?? ''}>
            <NativeSelectOption value="">All equipment</NativeSelectOption>
            {choices.map((item) => (
              <NativeSelectOption key={item.id} value={item.slug}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <Button type="submit">Show courts</Button>
          {chosen && (
            <Link
              href="/courts"
              className="pb-2 text-sm font-semibold underline underline-offset-4 hover:text-mint"
            >
              Reset
            </Link>
          )}
        </div>
      </form>
      </div>
  )
}
