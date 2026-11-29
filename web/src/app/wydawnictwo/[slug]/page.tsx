import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPublication, getPublications } from '@/sanity/fetch'
import { BackLink } from '@/components/BackLink'
import { JsonLd } from '@/components/JsonLd'
import { RichText } from '@/components/RichText'
import { SanityImg } from '@/components/SanityImg'
import { atLeastOne, PLACEHOLDER } from '@/lib/news'
import { LuDownload, LuExternalLink } from 'react-icons/lu'
import { breadcrumbLd, buildMetadata } from '@/lib/seo'
import { siteUrl } from '@/sanity/env'
import { urlFor } from '@/sanity/image'
import { t } from '@/lib/dict'

export const dynamicParams = false

export async function generateStaticParams() {
  return atLeastOne(
    (await getPublications()).map((p) => ({ slug: p.slug })),
    { slug: PLACEHOLDER },
  )
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pub = await getPublication((await params).slug)
  if (!pub) return {}
  const title = [pub.title, pub.volume && `${t.volume} ${pub.volume}`].filter(Boolean).join(', ')
  return buildMetadata({ title, seo: pub.seo, image: pub.cover, path: `/wydawnictwo/${pub.slug}/` })
}

export default async function PublicationPage({ params }: Props) {
  const pub = await getPublication((await params).slug)
  if (!pub) notFound()
  return (
    <article className="container-page py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: t.home, path: '/' },
          { name: t.publications, path: '/wydawnictwo/' },
          { name: pub.title, path: `/wydawnictwo/${pub.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Book',
          name: pub.title,
          url: `${siteUrl}/wydawnictwo/${pub.slug}/`,
          datePublished: pub.year ? String(pub.year) : undefined,
          volumeNumber: pub.volume,
          image: pub.cover?.asset ? urlFor(pub.cover).width(800).url() : undefined,
          publisher: { '@type': 'Organization', name: 'Towarzystwo Miłośników Historii i Zabytków Krakowa' },
        }}
      />
      <BackLink href="/wydawnictwo/">{t.backToWydawnictwo}</BackLink>
      <div className="mt-10 grid gap-12 md:grid-cols-[minmax(0,20rem)_1fr]">
        <div>
          {pub.cover?.asset ? (
            <SanityImg
              image={pub.cover}
              width={640}
              sizes="20rem"
              className="h-auto w-full rounded-sm shadow-[0_0_0_1px_var(--color-line)]"
              priority
            />
          ) : (
            <div
              aria-hidden
              className="grid aspect-[3/4] place-items-center rounded-sm border border-line bg-paper-2 px-6 text-center font-serif text-2xl text-stone"
            >
              {pub.series ?? pub.title}
            </div>
          )}
        </div>
        <div>
          {pub.series && <p className="eyebrow">{pub.series}</p>}
          <h1 className="mt-3 text-4xl font-bold leading-tight">{pub.title}</h1>
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-lg">
            {pub.volume && (
              <div>
                <dt className="inline text-stone">{t.volume}: </dt>
                <dd className="inline font-semibold">{pub.volume}</dd>
              </div>
            )}
            {pub.year && (
              <div>
                <dt className="inline text-stone">{t.year}: </dt>
                <dd className="inline font-semibold">{pub.year}</dd>
              </div>
            )}
          </dl>
          <div className="mt-8">
            <RichText value={pub.description} />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {pub.pdfUrl && (
              <a href={pub.pdfUrl} className="btn" download>
                <LuDownload aria-hidden className="h-5 w-5" />
                {t.downloadPdf}
              </a>
            )}
            {pub.externalUrl && (
              <a
                href={pub.externalUrl}
                className="btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.externalLink} <LuExternalLink aria-hidden className="h-5 w-5" />
                <span className="sr-only">{t.opensInNewTab}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
