import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPage, getPageSlugs } from '@/sanity/fetch'
import { JsonLd } from '@/components/JsonLd'
import { PageHeader } from '@/components/PageHeader'
import { RichText } from '@/components/RichText'
import { SanityImg } from '@/components/SanityImg'
import { CHILD_PAGES, RESERVED_SLUGS } from '@/lib/nav'
import { t } from '@/lib/dict'
import { atLeastOne, PLACEHOLDER } from '@/lib/news'
import { LuArrowRight } from 'react-icons/lu'
import { breadcrumbLd, buildMetadata } from '@/lib/seo'

export const dynamicParams = false

export async function generateStaticParams() {
  return atLeastOne(
    (await getPageSlugs())
      .filter((p) => !RESERVED_SLUGS.has(p.slug)) // dedicated routes exist for these
      .map((p) => ({ slug: p.slug })),
    { slug: PLACEHOLDER },
  )
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage((await params).slug)
  if (!page) return {}
  return buildMetadata({ title: page.title, seo: page.seo, path: `/${page.slug}/` })
}

export default async function CmsPage({ params }: Props) {
  const page = await getPage((await params).slug)
  if (!page) notFound()
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: t.home, path: '/' },
          { name: page.title, path: `/${page.slug}/` },
        ])}
      />
      <PageHeader title={page.title} />
      <div className="container-page py-14">
        {page.heroImage?.asset && (
          <a
            href={page.heroImage.asset.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-12 block w-fit"
          >
            <SanityImg
              image={page.heroImage}
              width={800}
              sizes="(min-width: 640px) 26rem, 90vw"
              className="h-auto max-h-[30rem] w-auto max-w-full rounded-sm shadow-[0_0_0_1px_var(--color-line)]"
              priority
            />
            <span className="sr-only">
              {page.heroImage.alt} {t.opensInNewTab}
            </span>
          </a>
        )}
        <RichText value={page.body} />
        {CHILD_PAGES[page.slug]?.length ? (
          <ul className="mt-10 space-y-3 text-lg font-bold">
            {CHILD_PAGES[page.slug].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-more">
                  {l.label}
                  <LuArrowRight aria-hidden className="h-5 w-5" />
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  )
}
