import type { Metadata } from 'next'
import type { Seo } from './types'
import { urlFor } from '@/sanity/image'

export function buildMetadata({
  title,
  description,
  seo,
  path,
}: {
  title: string
  description?: string
  seo?: Seo
  path: string
}): Metadata {
  const metaTitle = seo?.metaTitle || title
  const metaDescription = seo?.metaDescription || description
  const og = seo?.ogImage?.asset
    ? urlFor(seo.ogImage).width(1200).height(630).fit('crop').url()
    : undefined
  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: path,
      images: og ? [{ url: og, width: 1200, height: 630 }] : undefined,
    },
  }
}
