import type { Metadata } from 'next'
import Link from 'next/link'
import { getPage, getPublications } from '@/sanity/fetch'
import { PageHeader } from '@/components/PageHeader'
import { PublicationCard } from '@/components/PublicationCard'
import { RichText } from '@/components/RichText'
import { buildMetadata } from '@/lib/seo'
import { t } from '@/lib/dict'
import type { Body } from '@/lib/types'

export const metadata: Metadata = buildMetadata({ title: t.publications, path: '/wydawnictwo/' })

/** The migrated intro contains links to old Joomla articles – keep only blocks without them. */
const withoutOldLinks = (body?: Body): Body | undefined =>
  body?.filter(
    (b) =>
      !((b as { markDefs?: { href?: string }[] }).markDefs ?? []).some((m) =>
        m.href?.startsWith('/index.php/'),
      ),
  )

export default async function PublicationsPage() {
  const [pubs, intro] = await Promise.all([getPublications(), getPage('wydawnictwo')])
  return (
    <>
      <PageHeader title={t.publications} />
      <div className="container-page space-y-14 py-14">
        <RichText value={withoutOldLinks(intro?.body)} />
        {pubs.length === 0 && <p className="text-stone">{t.noPublications}</p>}
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
          {pubs.map((p) => (
            <PublicationCard key={p._id} pub={p} />
          ))}
        </div>
        <div className="border-t border-line pt-10">
          <h2 className="text-2xl font-bold">{t.shop}</h2>
          <p className="mt-3 max-w-2xl text-stone">
            Aktualna oferta, ceny regularne i ceny dla członków Towarzystwa.
          </p>
          <p className="mt-5">
            <Link href="/sprzedaz-wydawnictw/" className="btn">
              {t.shop}
            </Link>
          </p>
        </div>
      </div>
    </>
  )
}
