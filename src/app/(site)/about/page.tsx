// The About page. This folder wins over [slug] for /about, so this file shows it.
// It is the About record from the Pages collection, shown like every plain page.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PlainPage } from '@/components/site/PlainPage'
import { findPage, pageMetadata } from '@/lib/pages'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await findPage('about'))
}

export default async function AboutPage() {
  const page = await findPage('about')
  if (!page) notFound()

  return <PlainPage page={page} />
}
