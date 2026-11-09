import type { Metadata } from 'next'
import { getPublications } from '@/sanity/fetch'
import { PageHeader } from '@/components/PageHeader'
import { PublicationCard } from '@/components/PublicationCard'
import { buildMetadata } from '@/lib/seo'
import { t } from '@/lib/dict'

export const metadata: Metadata = buildMetadata({ title: t.publications, path: '/publikacje/' })

export default async function PublicationsPage() {
  const pubs = await getPublications()
  const groups = Map.groupBy(pubs, (p) => p.series ?? 'Inne')
  return (
    <>
      <PageHeader title={t.publications} />
      <div className="container-page space-y-16 py-14">
        {pubs.length === 0 && <p className="text-stone">{t.noPublications}</p>}
        {[...groups].map(([series, items]) => (
          <section key={series} aria-labelledby={`s-${series}`}>
            <h2 id={`s-${series}`} className="text-3xl font-semibold">
              {series}
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4">
              {items.map((p) => (
                <PublicationCard key={p._id} pub={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
