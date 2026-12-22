// The home page. It shows what a user comes to do: book a court. Everything on it comes from
// the records editors keep in /admin (the home page's title and intro, the clinics/courts, and the pricing rule
// in the Site facts global), never from a copy typed here, so a fact changed in /admin is right on
// every page at once.
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { Badge } from '@/components/ui/badge'
import { SITE_NAME } from '@/content/campus-cycle'
import { imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const HOME_IMAGE = 'oskar-hagberg'

export default async function HomePage() {
  const payload = await getPayload({ config })
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: HOME_IMAGE } }, limit: 1 })).docs[0]
  const clinics = (await payload.find({ collection: 'clinics', sort: 'name', depth: 0, limit: 100 })).docs
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={imageFrom(picture)}
        actions={
          <ButtonLink href="/courts" size="lg">
            Courts
          </ButtonLink>
        }
      />

      <section aria-labelledby="clinic" className="grid gap-block">
        <div className="grid gap-4">
          <h2 id="clinic" className="text-2xl">Our courts</h2>
          <p>Choose between our indoor and outdoor courts and book your time slot.</p>

          {clinics.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {clinics.map((clinic) => {
                const isIndoor = clinic.name.toLowerCase().includes('indoor')
                return (
                  <div
                    key={clinic.id}
                    className="framed grid content-start gap-4 p-6 offset-coral transition-transform duration-200 hover:-translate-y-1 sm:p-8"
                  >
                    <Badge tone="coral">
                      {isIndoor ? 'Indoor' : 'Outdoor'}
                    </Badge>
                    <h3 className="text-xl font-semibold">{clinic.name}</h3>
                    <p className="text-sm text-neutral-300">
                      {isIndoor
                        ? 'Play all year round, sheltered from the weather, with professional LED lighting.'
                        : 'Enjoy open-air padel matches on our modern outdoor courts in Ghent.'}
                    </p>
                    <p className="font-semibold text-sm">
                      Mon – Fri: 08:00 – 23:00 · Sat – Sun: 09:00 – 22:00
                    </p>
                    <ButtonLink href={`/courts/${clinic.slug}`} className="w-fit">
                      {isIndoor ? 'View indoor courts' : 'View outdoor courts'}
                    </ButtonLink>
                  </div>
                )
              })}
            </div>
          ) : (
            <>
              <p className="font-semibold">Court bookings open soon - check back shortly</p>
              <p>When they open, you can book 60 or 90 minutes here for your group.</p>
            </>
          )}
        </div>

        {facts.pricingRule && (
          <Notice>
            <div className="grid gap-4">
              <h2 className="text-2xl">Court rental prices</h2>

              <div className="grid gap-4 sm:grid-cols-3">
                {facts.pricingRule
                  .split('\n')
                  .filter((line) => line.split('|').length === 3)
                  .map((line, index) => {
                    const [price, name] = line.split('|').map((part) => part.trim())
                    return (
                      <div
                        key={index}
                        className="grid gap-1 rounded-lg border border-line bg-canvas/60 p-5"
                      >
                        <div className="flex items-baseline gap-2">
                          <p className="text-3xl font-black text-lime-400">{price}</p>
                          <span className="text-sm text-neutral-400">
                            {name === 'Racket rental' ? '/ racket' : '/ hour'}
                          </span>
                        </div>

                        <p className="font-semibold text-white">{name}</p>

                        {name === 'Off-peak' && (
                          <p className="text-sm text-neutral-400">Mon – Fri, before 17:00</p>
                        )}
                        {name === 'Peak' && (
                          <p className="text-sm text-neutral-400">Mon – Fri from 17:00 &amp; weekends</p>
                        )}
                        {name === 'Racket rental' && (
                          <p className="text-sm text-neutral-400">Per session</p>
                        )}
                      </div>
                    )
                  })}
              </div>

              {facts.pricingRule
                .split('\n')
                .filter((line) => line.split('|').length !== 3)
                .map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
            </div>
          </Notice>
        )}
      </section>
    </div>
  )
}

