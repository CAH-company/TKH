import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPlace, getPlaces } from '@/sanity/fetch'
import { siteUrl } from '@/sanity/env'
import { urlFor } from '@/sanity/image'
import { RichText } from '@/components/RichText'
import { SanityImg } from '@/components/SanityImg'
import { PlaceMiniMap } from '@/components/map/PlaceMiniMap'
import { atLeastOne, PLACEHOLDER } from '@/lib/news'
import { buildMetadata } from '@/lib/seo'
import { pinColor, schemaType } from '@/lib/places'
import { t } from '@/lib/dict'

export const dynamicParams = false

export async function generateStaticParams() {
  return atLeastOne(
    (await getPlaces()).map((p) => ({ slug: p.slug })),
    { slug: PLACEHOLDER },
  )
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const place = await getPlace((await params).slug)
  if (!place) return {}
  const meta = buildMetadata({
    title: place.name,
    description: place.teaser,
    path: `/miejsca/${place.slug}/`,
  })
  if (place.mainImage?.asset) {
    const og = urlFor(place.mainImage).width(1200).height(630).fit('crop').url()
    meta.openGraph = { ...meta.openGraph, images: [{ url: og, width: 1200, height: 630 }] }
  }
  return meta
}

export default async function PlacePage({ params }: Props) {
  const place = await getPlace((await params).slug)
  if (!place) notFound()
  const color = pinColor(place.category.color)
  const { lat, lng } = place.location
  const image = place.mainImage?.asset
    ? urlFor(place.mainImage).width(1200).height(630).fit('crop').url()
    : undefined

  const ld = {
    '@context': 'https://schema.org',
    '@type': schemaType(place.category.slug),
    name: place.name,
    description: place.teaser,
    url: `${siteUrl}/miejsca/${place.slug}/`,
    image,
    address: place.address ? { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Kraków', addressCountry: 'PL' } : undefined,
    geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng },
    openingHours: place.openingHours,
    telephone: place.phone,
    sameAs: place.website ? [place.website] : undefined,
  }
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.mapPage, item: `${siteUrl}/mapa/` },
      { '@type': 'ListItem', position: 2, name: place.name },
    ],
  }
  // JSON-LD is serialized by us (not editorial HTML); "<" escaped.
  const json = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c')

  return (
    <article className="container-page py-14">
      <nav aria-label="Ścieżka nawigacji" className="text-lg">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/mapa/">{t.mapPage}</Link>
          </li>
          <li aria-hidden className="text-stone">
            /
          </li>
          <li aria-current="page" className="text-stone">
            {place.name}
          </li>
        </ol>
      </nav>

      <div className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-wide" style={{ color }}>
          {place.category.title}
        </p>
        <h1 className="mt-2 text-4xl font-semibold leading-tight sm:text-5xl">{place.name}</h1>
        {place.teaser && <p className="mt-4 max-w-3xl text-xl text-stone">{place.teaser}</p>}
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          {place.mainImage?.asset && (
            <SanityImg
              image={place.mainImage}
              width={1200}
              sizes="(min-width: 1024px) 60rem, 100vw"
              className="h-auto w-full rounded-sm border border-line"
              priority
            />
          )}
          {place.body && place.body.length > 0 && (
            <div className="prose-page mt-8">
              <RichText value={place.body} />
            </div>
          )}
          {place.gallery && place.gallery.length > 0 && (
            <section aria-labelledby="galeria" className="mt-12">
              <h2 id="galeria" className="text-2xl font-semibold">
                {t.gallery}
              </h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {place.gallery.map((g, i) => (
                  <li key={g.asset?._id ?? i}>
                    <SanityImg
                      image={g}
                      width={640}
                      sizes="(min-width: 640px) 30rem, 100vw"
                      className="h-auto w-full rounded-sm border border-line"
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <dl className="space-y-4 text-lg">
            {place.address && (
              <div>
                <dt className="font-semibold">{t.address}</dt>
                <dd className="text-stone">{place.address}</dd>
              </div>
            )}
            {place.openingHours && (
              <div>
                <dt className="font-semibold">{t.openingHours}</dt>
                <dd className="whitespace-pre-line text-stone">{place.openingHours}</dd>
              </div>
            )}
            {place.phone && (
              <div>
                <dt className="font-semibold">{t.phone}</dt>
                <dd>
                  <a href={`tel:${place.phone.replace(/[^+\d]/g, '')}`}>{place.phone}</a>
                </dd>
              </div>
            )}
            {place.website && /^https?:\/\//.test(place.website) && (
              <div>
                <dt className="font-semibold">{t.website}</dt>
                <dd>
                  <a href={place.website} target="_blank" rel="noopener noreferrer">
                    {new URL(place.website).hostname.replace(/^www\./, '')}
                    <span className="sr-only"> {t.opensInNewTab}</span>
                  </a>
                </dd>
              </div>
            )}
          </dl>
          <div className="h-60 overflow-hidden rounded-sm border border-line">
            <PlaceMiniMap lat={lat} lng={lng} color={color} />
          </div>
          <Link href={`/mapa/?miejsce=${place.slug}`} className="btn">
            {t.showOnBigMap}
          </Link>
        </aside>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(crumbs) }} />
    </article>
  )
}
