import type { Metadata } from 'next'
import { getPlaceCategories, getPlaces } from '@/sanity/fetch'
import { PageHeader } from '@/components/PageHeader'
import { MapExplorer } from '@/components/map/MapExplorer'
import { buildMetadata } from '@/lib/seo'
import { pinColor, toMapPlace } from '@/lib/places'
import { t } from '@/lib/dict'
import { LuConstruction } from 'react-icons/lu'

export const metadata: Metadata = buildMetadata({
  title: t.mapPage,
  description: t.mapLead,
  path: '/mapa/',
})

export default async function MapPage() {
  const [places, categories] = await Promise.all([getPlaces(), getPlaceCategories()])
  const mapPlaces = places.map(toMapPlace)
  // Only categories that actually have places.
  const used = categories
    .filter((c) => mapPlaces.some((p) => p.categorySlug === c.slug))
    .map((c) => ({ slug: c.slug, title: c.title, color: pinColor(c.color) }))
  return (
    <>
      <PageHeader title={t.mapPage} lead={t.mapLead} />
      <div className="container-page pt-10">
        <p
          role="note"
          className="inline-flex items-center gap-3 rounded-sm border border-line bg-paper-2 px-5 py-3 text-lg text-stone"
        >
          <LuConstruction aria-hidden className="h-5 w-5 shrink-0 text-accent" />
          {t.mapInPrep}
        </p>
      </div>
      <MapExplorer places={mapPlaces} categories={used} />
    </>
  )
}
