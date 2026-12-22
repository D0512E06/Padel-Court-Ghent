
// The courts, /courts, with a filter in the address: /courts?equipment=rackets lists only the courts
// that have that equipment. The filter is a plain form that sends with GET, so it works without
// JavaScript, the Back button returns to it, and a filtered list can be bookmarked or shared.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { formatWhen, imageFrom } from '@/lib/format'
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
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: COURTS_IMAGE } }, limit: 1 })).docs[0]

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Courts" intro="Reserve a padel court for your next match. Book a time slot first, so your court is ready for you." image={imageFrom(picture)} />

      <form method="get" className="flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <Label htmlFor="equipment">Equipment</Label>
          <NativeSelect id="equipment" name="equipment" defaultValue={chosen?.slug ?? ''}>
            <NativeSelectOption value="">Any equipment</NativeSelectOption>
            {choices.map((item) => (
              <NativeSelectOption key={item.id} value={item.slug}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <Button type="submit">Show courts</Button>
      </form>

      {/* role="status": a screen reader reads out how many courts the filter left. */}
      <p role="status" className="font-semibold">
        {chosen ? `Courts with ${chosen.name}: ${courts.length}` : `All courts: ${courts.length}`}
      </p>

      {courts.length === 0 && !chosen ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">Court bookings open soon - check back shortly</p>
          <p>When they open, you can book a time slot on this page and reserve a padel court for your match.</p>
        </Notice>
      ) : courts.length === 0 ? (
        <Notice tone="warning" label="No court" className="max-w-3xl">
          <p>No court matches this filter.</p>
          <ButtonLink href="/courts" variant="secondary" className="mt-2 w-fit">Show all courts</ButtonLink>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {courts.map((court) => (
            <li key={court.id} className="grid">
              <FramedCard title={court.name} href={`/courts/${court.slug}`} accent="coral" headingLevel="h2">
                <p className="font-semibold">{formatWhen(court)}</p>
                <p>{court.summary}</p>
                <ButtonLink href={`/courts/${court.slug}`} className="w-fit">Book a time slot</ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
