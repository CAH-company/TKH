import type { Metadata } from 'next'
import type { SanityImage, Seo } from './types'
import { urlFor } from '@/sanity/image'
import { siteUrl } from '@/sanity/env'

/** Used when a page has no image of its own; file lives in web/public. */
export const DEFAULT_OG = { url: '/og-default.png', width: 1200, height: 630 }

export function buildMetadata({
  title,
  description,
  seo,
  image,
  path,
  type = 'website',
  publishedTime,
}: {
  title: string
  description?: string
  seo?: Seo
  /** Fallback share image (e.g. the news photo) used when the SEO block has none. */
  image?: SanityImage
  path: string
  type?: 'website' | 'article'
  publishedTime?: string
}): Metadata {
  const metaTitle = seo?.metaTitle || title
  const metaDescription = seo?.metaDescription || description
  const source = seo?.ogImage?.asset ? seo.ogImage : image?.asset ? image : undefined
  const og = source
    ? { url: urlFor(source).width(1200).height(630).fit('crop').url(), width: 1200, height: 630 }
    : DEFAULT_OG
  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type,
      title: metaTitle,
      description: metaDescription,
      url: path,
      images: [og],
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: metaTitle, description: metaDescription, images: [og.url] },
  }
}

/** schema.org BreadcrumbList – `path` values are site-relative. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path}`,
    })),
  }
}
