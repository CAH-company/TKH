import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPublication, getPublications } from '@/sanity/fetch'
import { RichText } from '@/components/RichText'
import { SanityImg } from '@/components/SanityImg'
import { atLeastOne, PLACEHOLDER } from '@/lib/news'
import { buildMetadata } from '@/lib/seo'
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
  return buildMetadata({ title, seo: pub.seo, path: `/wydawnictwo/${pub.slug}/` })
}

export default async function PublicationPage({ params }: Props) {
  const pub = await getPublication((await params).slug)
  if (!pub) notFound()
  return (
    <article className="container-page py-14">
      <Link href="/wydawnictwo/" className="font-semibold">
        {t.backToWydawnictwo}
      </Link>
      <div className="mt-10 grid gap-12 md:grid-cols-[minmax(0,20rem)_1fr]">
        <div>
          {pub.cover?.asset ? (
            <SanityImg
              image={pub.cover}
              width={640}
              sizes="20rem"
              className="h-auto w-full rounded-sm border border-line"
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
          <h1 className="mt-3 text-4xl font-semibold leading-tight">{pub.title}</h1>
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
                {t.externalLink} <span className="sr-only">{t.opensInNewTab}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
