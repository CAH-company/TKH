import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPage, getPageSlugs } from '@/sanity/fetch'
import { PageHeader } from '@/components/PageHeader'
import { RichText } from '@/components/RichText'
import { atLeastOne, PLACEHOLDER } from '@/lib/news'
import { buildMetadata } from '@/lib/seo'

export const dynamicParams = false

export async function generateStaticParams() {
  return atLeastOne(
    (await getPageSlugs()).map((p) => ({ slug: p.slug })),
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
      <PageHeader title={page.title} />
      <div className="container-page py-14">
        <RichText value={page.body} />
      </div>
    </>
  )
}
