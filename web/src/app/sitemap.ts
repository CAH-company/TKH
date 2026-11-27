import type { MetadataRoute } from 'next'
import { getPageSlugs, getPlaces, getPosts, getPublications } from '@/sanity/fetch'
import { siteUrl } from '@/sanity/env'
import { pageCount } from '@/lib/news'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, pubs, pages, places] = await Promise.all([
    getPosts(),
    getPublications(),
    getPageSlugs(),
    getPlaces(),
  ])
  const u = (p: string) => `${siteUrl}${p}`
  return [
    { url: u('/'), changeFrequency: 'weekly', priority: 1 },
    ...['/aktualnosci/', '/publikacje/', '/sponsorzy/', '/mapa/', '/kontakt/'].map((p) => ({ url: u(p) })),
    ...Array.from({ length: pageCount(posts.length) - 1 }, (_, i) => ({
      url: u(`/aktualnosci/strona/${i + 2}/`),
    })),
    ...posts.map((p) => ({ url: u(`/aktualnosci/${p.slug}/`), lastModified: p.publishedAt })),
    ...pubs.map((p) => ({ url: u(`/publikacje/${p.slug}/`) })),
    ...places.map((p) => ({ url: u(`/miejsca/${p.slug}/`) })),
    ...pages.map((p) => ({ url: u(`/${p.slug}/`) })),
  ]
}
